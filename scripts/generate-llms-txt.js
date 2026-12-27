import { readdir, stat, writeFile, readFile } from 'node:fs/promises';
import { join, basename, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');
const OUTPUT_FILE = join(ROOT_DIR, 'public', 'llms.txt');

const EXCLUDE_LIST = new Set([
  'node_modules', '.git', '.next', 'dist', 'build', 'coverage',
  '.turbo', '.vercel', '.idea', '.vscode', '.DS_Store', 'Thumbs.db',
  'npm-debug.log', 'yarn-debug.log', 'yarn-error.log', 'pnpm-debug.log',
  '.eslintcache', '.cache', 'out', 'tsc-out', 'android', 'ios',
  'supabase/.temp', 'backups', 'logs'
]);

const SENSITIVE_PATTERNS = [
  /\.env/i,
  /key$/i,
  /secret/i,
  /password/i,
  /token/i,
  /migrations/i,
  /_shared/i,
  /service-account/i,
  /google.*\.json/i,
  /firebase.*\.json/i
];

const TIMESTAMP = new Date().toLocaleString('id-ID', {
  timeZone: 'Asia/Jakarta',
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', second: '2-digit',
});

async function getTree(dir, prefix = '', isRoot = true) {
  try {
    const files = await readdir(dir, { withFileTypes: true });
    const sorted = files
      .filter((item) => !EXCLUDE_LIST.has(item.name))
      .sort((a, b) =>
        a.isDirectory() === b.isDirectory()
          ? a.name.localeCompare(b.name)
          : a.isDirectory() ? -1 : 1
      );

    let treeLines = [];
    for (let i = 0; i < sorted.length; i++) {
      const item = sorted[i];
      
      if (SENSITIVE_PATTERNS.some(p => p.test(item.name))) continue;
      
      const isLast = i === sorted.length - 1;
      const currentPrefix = isRoot ? '' : prefix + (isLast ? '└── ' : '├── ');
      const nextPrefix = prefix + (isLast ? '    ' : '│   ');

      if (item.isDirectory()) {
        treeLines.push(`${currentPrefix}${item.name}/`);
        const subTree = await getTree(join(dir, item.name), nextPrefix, false);
        treeLines = treeLines.concat(subTree);
      } else {
        treeLines.push(`${currentPrefix}${item.name}`);
      }
    }
    return treeLines;
  } catch (err) {
    if (err.code === 'EACCES' || err.code === 'EPERM') return [];
    throw err;
  }
}

async function getPackageInfo() {
  try {
    const pkg = JSON.parse(await readFile(join(ROOT_DIR, 'package.json'), 'utf8'));
    return {
      name: pkg.name || 'Riz.Net Official',
      version: pkg.version || '—',
      description: pkg.description || '',
    };
  } catch {
    return { name: 'Riz.Net Official', version: '—', description: '' };
  }
}

async function extractRoutes(appDir) {
  const routes = [];
  
  async function walkDir(dir, pathSegments = []) {
    try {
      const items = await readdir(dir, { withFileTypes: true });
      
      for (const item of items) {
        if (EXCLUDE_LIST.has(item.name) || SENSITIVE_PATTERNS.some(p => p.test(item.name))) continue;
        
        const fullPath = join(dir, item.name);
        
        if (item.isDirectory()) {
          const isRouteGroup = item.name.startsWith('(') && item.name.endsWith(')');
          const isDynamic = item.name.startsWith('[') && item.name.endsWith(']');
          
          const segmentName = isRouteGroup ? null : (isDynamic ? `[${item.name.slice(1, -1)}]` : item.name);
          const newSegments = segmentName ? [...pathSegments, segmentName] : pathSegments;
          
          await walkDir(fullPath, newSegments);
        } else if (item.isFile() && (item.name.endsWith('.tsx') || item.name.endsWith('.ts'))) {
          const routeType = item.name.replace(/\.(tsx|ts)$/, '');
          
          if (['page', 'layout', 'loading', 'error', 'not-found', 'route'].includes(routeType)) {
            let urlPath = '/' + pathSegments.join('/');
            if (routeType !== 'page' && routeType !== 'layout') {
              urlPath += `/${routeType}`;
            }
            urlPath = urlPath.replace(/\/+/g, '/').replace(/\/$/, '') || '/';
            
            routes.push({ 
              urlPath, 
              file: relative(ROOT_DIR, fullPath), 
              type: routeType,
              isApi: urlPath.startsWith('/api/')
            });
          }
        }
      }
    } catch (err) {
    }
  }
  
  await walkDir(appDir);
  return routes.sort((a, b) => a.urlPath.localeCompare(b.urlPath));
}

async function parseSQLMigrations(migrationsDir) {
  const tables = [];
  
  async function readDirectory(dir, extensions = ['.sql'], maxDepth = 3, currentDepth = 0) {
    if (currentDepth > maxDepth) return [];
    const results = [];
    try {
      const items = await readdir(dir, { withFileTypes: true });
      for (const item of items) {
        if (EXCLUDE_LIST.has(item.name) || SENSITIVE_PATTERNS.some(p => p.test(item.name))) continue;
        const fullPath = join(dir, item.name);
        if (item.isDirectory()) {
          results.push(...await readDirectory(fullPath, extensions, maxDepth, currentDepth + 1));
        } else if (item.isFile() && extensions.some(ext => item.name.endsWith(ext))) {
          results.push(fullPath);
        }
      }
    } catch (err) {}
    return results;
  }

  const files = await readDirectory(migrationsDir);
  for (const file of files) {
    try {
      const content = await readFile(file, 'utf-8');
      const createTableRegex = /CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(\w+)\s*\(([\s\S]*?)\);/gi;
      let match;
      while ((match = createTableRegex.exec(content)) !== null) {
        const tableName = match[1];
        const columnsText = match[2];
        const columns = columnsText
          .split(',')
          .map(col => col.trim())
          .filter(col => col && !col.startsWith('--'))
          .map(col => {
            const parts = col.split(/\s+/);
            return { name: parts[0], type: parts[1] || 'unknown' };
          });
        tables.push({ name: tableName, columns, source: basename(file) });
      }
    } catch (err) {}
  }
  return tables;
}

async function extractEdgeFunctions(functionsDir) {
  const functions = [];
  try {
    const items = await readdir(functionsDir, { withFileTypes: true });
    for (const item of items) {
      if (item.isDirectory() && !EXCLUDE_LIST.has(item.name) && !item.name.startsWith('_')) {
        const indexFile = join(functionsDir, item.name, 'index.ts');
        try {
          await stat(indexFile);
          functions.push({ name: item.name, file: relative(ROOT_DIR, indexFile) });
        } catch {}
      }
    }
  } catch (err) {}
  return functions;
}

async function extractComponents(componentsDir, maxDepth = 2) {
  const components = [];
  async function walkDir(dir, prefix = '', depth = 0) {
    if (depth > maxDepth) return;
    try {
      const items = await readdir(dir, { withFileTypes: true });
      for (const item of items) {
        if (EXCLUDE_LIST.has(item.name) || SENSITIVE_PATTERNS.some(p => p.test(item.name))) continue;
        const fullPath = join(dir, item.name);
        if (item.isDirectory()) {
          await walkDir(fullPath, `${prefix}/${item.name}`, depth + 1);
        } else if (item.isFile() && (item.name.endsWith('.tsx') || item.name.endsWith('.ts'))) {
          components.push({
            name: item.name.replace(/\.(tsx|ts)$/, ''),
            path: `${prefix}/${item.name}`,
            file: relative(ROOT_DIR, fullPath),
          });
        }
      }
    } catch (err) {}
  }
  await walkDir(componentsDir);
  return components;
}

function generateSafeEnvTemplate() {
  return `# ============================================
# ENVIRONMENT VARIABLES TEMPLATE
# ⚠️ NEVER commit actual values to version control
# ============================================

# ADMIN & CONFIGURATION
ADMIN_EMAIL="your-admin@email.com"

# SUPABASE (Backend & Database)
NEXT_PUBLIC_SUPABASE_ANON_KEY="sb-anon-key-here"
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="sb-service-role-key-here"

# FIREBASE (Web App)
NEXT_PUBLIC_FIREBASE_API_KEY="firebase-api-key"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your-app.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="your-project-id"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your-app.appspot.com"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="123456789"
NEXT_PUBLIC_FIREBASE_APP_ID="1:123456789:web:abcdef"
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="G-XXXXXXXXXX"
NEXT_PUBLIC_FIREBASE_VAPID_KEY="vapid-key-here"

# AI & API KEYS
GROQ_API_KEY="groq-key-here"
GEMINI_API_KEY="gemini-key-here"

# VERCEL SERVICES
BLOB_READ_WRITE_TOKEN="vercel-blob-token"
EDGE_CONFIG="https://edge-config.vercel.com/xxxxxxxx"

# COMMUNICATION
NEXT_PUBLIC_WHATSAPP_LINK="https://wa.me/628xxxxxxxxxx"
TWILIO_ACCOUNT_SID="ACxxxxxxxxxxxx"
TWILIO_AUTH_TOKEN="twilio-auth-token"
TWILIO_PHONE_NUMBER="+628xxxxxxxxxx"

# SITE CONFIGURATION
NEXT_PUBLIC_SITE_URL="https://riznetofficial.com"

# GOOGLE SERVICES
GOOGLE_CLIENT_ID="google-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="google-client-secret"
GOOGLE_SHEETS_SUBSCRIBE_ID="sheet-id-here"
GOOGLE_SHEETS_FEEDBACK_ID="sheet-id-here"

# ANALYTICS
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"
NEXT_PUBLIC_VERCEL_ANALYTICS_ID="vercel-analytics-id"

# SECURITY & AUTH
NEXTAUTH_URL="https://riznetofficial.com"
JWT_SECRET="generate-with-openssl-rand-base64-32"
IP_HASH_SALT="random-salt-string"
NEXT_PUBLIC_JWT_SECRET="public-jwt-secret"
VAPID_PRIVATE_KEY="vapid-private-key"
VAPID_SUBJECT="mailto:admin@riznetofficial.com"

# PAYMENT (If applicable)
STRIPE_SECRET_KEY="sk_live_xxxxxxxxxxxx"
STRIPE_PUBLISHABLE_KEY="pk_live_xxxxxxxxxxxx"
STRIPE_WEBHOOK_SECRET="whsec_xxxxxxxxxxxx"

# EMAIL SERVICE
RESEND_API_KEY="re_xxxxxxxxxxxx"
SMTP_HOST="smtp.provider.com"
SMTP_PORT="587"
SMTP_USER="noreply@riznetofficial.com"
SMTP_PASSWORD="smtp-password"

# STORAGE
UPLOADTHING_SECRET="ut_secret_xxxxxxxxxxxx"
UPLOADTHING_APP_ID="ut_app_xxxxxxxxxxxx"

# FEATURE FLAGS
NODE_ENV="production"
NEXT_PUBLIC_APP_NAME="Riz.Net Official"
NEXT_PUBLIC_APP_VERSION="0.6.4"`;
}

const renderLLMsTxt = async (treeLines, pkg, routes, tables, edgeFunctions, components) => {
  const pageRoutes = routes.filter(r => r.type === 'page' && !r.isApi);
  const apiRoutes = routes.filter(r => r.isApi);
  
  const importantComponents = components.filter(c => 
    c.name.toLowerCase().includes('comment') ||
    c.name.toLowerCase().includes('auth') ||
    c.name.toLowerCase().includes('admin') ||
    c.name.toLowerCase().includes('dashboard') ||
    c.name.toLowerCase().includes('navbar') ||
    c.name.toLowerCase().includes('footer')
  ).slice(0, 30);

  return `# ${pkg.name} - Enterprise LLM Context File

> Auto-generated on ${TIMESTAMP}
> Version: ${pkg.version}
> ⚠️ This file contains ARCHITECTURAL CONTEXT only. NO secrets or credentials are included.

## Project Overview
${pkg.description || 'Full-stack Next.js enterprise application with Supabase backend, serving as a technology resource platform and e-commerce site.'}

## Tech Stack
- **Framework**: Next.js 16+ (App Router) + TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4 + shadcn/ui + CSS Modules
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Realtime, Edge Functions)
- **Deployment**: Vercel (Edge Runtime + Serverless)
- **Mobile**: Capacitor (Android/iOS PWA Hybrid)
- **AI Integration**: Groq, Google Gemini
- **Payments**: Stripe
- **Analytics**: Google Analytics 4, Vercel Analytics
- **Email**: Resend + Twilio SMS

## Architecture Principles
1. **Server Components First**: All pages default to RSC. Client components explicitly marked with 'use client'.
2. **Colocation**: Related components, hooks, types, and utilities live near their usage.
3. **Type Safety**: Strict TypeScript everywhere. No \`any\` types allowed.
4. **Security by Default**: All API routes protected via middleware + RLS. Never trust client input.
5. **Performance**: Images optimized via Next.js Image component. Fonts self-hosted (Geist). Code-splitting automatic.
6. **Accessibility**: WCAG 2.1 AA compliant. Semantic HTML. ARIA labels mandatory.

## Project Structure
\`\`\`
${treeLines.join('\n')}
\`\`\`

## Database Schema (Supabase PostgreSQL)
${tables.length > 0 ? tables.map(table => `
### \`${table.name}\`
Source: \`${table.source}\`

| Column | Type | Description |
|--------|------|-------------|
${table.columns.map(col => `| \`${col.name}\` | ${col.type} | _Auto-detected from migration_ |`).join('\n')}
`).join('\n') : '_No migrations detected. Check supabase/migrations/ folder._'}

## Edge Functions (Supabase)
Base URL: \`https://<project-ref>.supabase.co/functions/v1/\`

${edgeFunctions.length > 0 ? edgeFunctions.map(fn => `### \`${fn.name}\`
- File: \`${fn.file}\`
- Endpoint: \`/functions/v1/${fn.name}\`
- Auth: Requires valid JWT (except public endpoints)
- Rate Limit: Applied per IP/user`).join('\n\n') : '_No edge functions detected._'}

## Page Routes (Next.js App Router)
${pageRoutes.length > 0 ? pageRoutes.map(r => `- \`${r.urlPath}\` → \`${r.file}\``).join('\n') : '_No page routes detected._'}

## API Routes
${apiRoutes.length > 0 ? apiRoutes.map(r => `- \`${r.urlPath}\` → \`${r.file}\``).join('\n') : '_No API routes detected._'}

## Key UI Components
${importantComponents.length > 0 ? importantComponents.map(c => `- \`${c.name}\` → \`${c.file}\``).join('\n') : '_No key components detected._'}

## Core System Architecture

### Comment System
- **Architecture**: Nested replies (unlimited depth), optimistic updates, real-time via Supabase Realtime
- **Tables**: \`article_comments\`, \`comment_likes\`, \`comment_reports\`, \`admin_comment_actions\`
- **Edge Function**: \`comments\` (GET, POST, PATCH, DELETE) with rate limiting
- **Features**: Toxic content detection, admin moderation (pin/highlight/delete), anonymous commenting option
- **Hooks**: \`useComments\`, \`useCommentActions\`, \`useToast\`

### Authentication & Authorization
- **Providers**: Email/Password, Google, Facebook, GitHub, Apple OAuth
- **Flow**: OAuth init → Redirect → \`/auth/callback\` → Profile sync (preserves RBAC role) → Session established
- **RBAC Roles**: \`user\`, \`admin\`, \`super_admin\`
- **Primary Admin**: \`rizelwinhaner@gmail.com\`
- **Hooks**: \`useAuth\`, \`useUser\`, \`useSocialAuth\`, \`useDeepLinkAuth\`
- **Security**: JWT rotation, session invalidation on password change, IP-based rate limiting

### Admin Dashboard
- **Route**: \`/dashboard\` (protected by middleware + server-side role check)
- **Features**: Analytics charts, user management, content moderation, system health monitoring, audit logs
- **Components**: \`DashboardLayout\`, \`Sidebar\`, \`StatBox\`, \`DataTable\`, \`GlassCard\`

### E-Commerce Flow
- **Cart**: Persistent via localStorage + Supabase sync for logged-in users
- **Checkout**: Multi-step (Address → Payment → Review → Success)
- **Payment**: Stripe integration with webhook verification
- **Orders**: Protected route, visible only to order owner or admin

## Environment Variables Reference
⚠️ **NEVER expose actual values. Use this template for reference only.**

\`\`\`env
${generateSafeEnvTemplate()}
\`\`\`

## Development Conventions
1. **Naming**: Components PascalCase, hooks useCamelCase, files kebab-case
2. **Imports**: Absolute imports via \`@\/*\` alias. Group: React → Next → Lib → Components → UI → Styles
3. **Error Handling**: Try-catch in server actions. User-friendly error messages. Logging to Supabase audit table.
4. **Testing**: Unit tests for utils/hooks. Integration tests for API routes. E2E for critical flows.
5. **Git Commits**: Conventional commits format (\`feat:\`, \`fix:\`, \`chore:\`, etc.)

## Deployment Pipeline
1. Push to main → Vercel auto-deploy preview
2. Manual approval → Production deploy
3. Post-deploy: Run SEO generation script, verify sitemap, check GSC
4. Rollback: Vercel instant rollback available

---
_Generated by \`scripts/generate-llms-txt.js\` on ${TIMESTAMP}_
© 2021–2026 Riz.Net Official. All rights reserved.
⚠️ CONFIDENTIAL: Do not share outside authorized development team._`;
};

async function main() {
  try {
    console.log(` Scanning: ${ROOT_DIR}`);
    await stat(ROOT_DIR);

    const pkg = await getPackageInfo();
    console.log(` Package: ${pkg.name}@${pkg.version}`);

    const appDir = join(ROOT_DIR, 'app');
    const migrationsDir = join(ROOT_DIR, 'supabase', 'migrations');
    const functionsDir = join(ROOT_DIR, 'supabase', 'functions');
    const componentsDir = join(ROOT_DIR, 'components');

    const [tree, routes, tables, edgeFunctions, components] = await Promise.all([
      getTree(ROOT_DIR),
      stat(appDir).then(() => extractRoutes(appDir)).catch(() => []),
      stat(migrationsDir).then(() => parseSQLMigrations(migrationsDir)).catch(() => []),
      stat(functionsDir).then(() => extractEdgeFunctions(functionsDir)).catch(() => []),
      stat(componentsDir).then(() => extractComponents(componentsDir)).catch(() => []),
    ]);

    console.log(` Tree lines: ${tree.length}`);
    console.log(`  Routes: ${routes.length}`);
    console.log(`  Tables: ${tables.length}`);
    console.log(` Edge Functions: ${edgeFunctions.length}`);
    console.log(` Components: ${components.length}`);

    const llmsContent = await renderLLMsTxt(tree, pkg, routes, tables, edgeFunctions, components);
    await writeFile(OUTPUT_FILE, llmsContent.trim() + '\n', 'utf8');
    
    console.log(` llms.txt berhasil di-generate di:\n   ${OUTPUT_FILE}`);
    console.log(` Size: ${(Buffer.byteLength(llmsContent, 'utf8') / 1024).toFixed(1)} KB`);
  } catch (err) {
    console.error(' Gagal generate llms.txt:', err.message || err);
    process.exit(1);
  }
}

main();