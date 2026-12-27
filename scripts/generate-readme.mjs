// scripts/generate-readme.mjs
import { readdir, stat, writeFile, readFile } from 'node:fs/promises';
import { join, basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');
const README_PATH = join(ROOT_DIR, 'README.md');

const EXCLUDE_LIST = new Set([
  'node_modules',
  '.git',
  '.next',
  'dist',
  'build',
  'coverage',
  '.turbo',
  '.vercel',
  '.idea',
  '.vscode',
  '.DS_Store',
  'Thumbs.db',
  'npm-debug.log',
  'yarn-debug.log',
  'yarn-error.log',
  'pnpm-debug.log',
  '.eslintcache',
  '.cache',
  'out',
  'tsc-out',
]);

const TIMESTAMP = new Date().toLocaleString('id-ID', {
  timeZone: 'Asia/Jakarta',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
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
    if (err.code === 'EACCES' || err.code === 'EPERM') {
      return [];
    }
    throw err;
  }
}

async function getPackageInfo() {
  try {
    const pkg = JSON.parse(await readFile(join(ROOT_DIR, 'package.json'), 'utf8'));
    return {
      name: pkg.name || 'Riz.Net Official',
      version: pkg.version || '—',
    };
  } catch {
    return {
      name: 'Riz.Net Official',
      version: '—',
    };
  }
}

const renderReadme = async (treeLines, pkg) => `

![Riz.Net Logo](https://riznetofficial.com//assets/logo.webp)

> **Built by Rizelwinhaner** 

---

## Project Structure
\`\`\`
${treeLines.join('\n')}
\`\`\`

### Key Files

- **\`README.md\`**  
  - This auto-generated documentation file
- **\`package.json\`**  
  - Name: \`${pkg.name}\` | Version: \`${pkg.version}\`
- **\`app/\`**, **\`components/\`**, **\`lib/\`**  
  - Core Next.js App Router architecture
- **\`public/\`**  
  - Static assets: logos, favicons, Open Graph images
- **\`scripts/\`**  
  - Automation tooling (including this generator)

---


## Tech Stack

- **Framework**: Next.js 16.1.2 (App Router) stale Turbopack + TypeScript 
- **Styling**: Tailwind CSS + shadcn/ui  
- **Backend**: Supabase (PostgreSQL, Auth, Storage)  
- **Deployment**: Vercel  
- **Tooling**: ESLint, Prettier, strict TypeScript  
- **PWA & SEO Optimizations**:  
  - \`<meta name="theme-color">\`  
  - \`apple-touch-icon\`, \`manifest.webmanifest\`  
  - Schema.org structured data (\`LocalBusiness\`, \`Service\`)

---

## Capasitor & Android Studio Build

This website is fully configured as a **Progressive Capasitor(Out)** with:
- Valid \`manifest.json\`
- Auto-generated Service Worker (\`sw.js\`) on build
- Proper icons and theme color for installable experience


### Regenerate this README:
\`\`\`bash
node scripts/importArticles.js
pnpm build  
pnpm run kb:generate
node scripts/compress-images.js
pnpm run seo:generate
pnpm run updater
pnpm exec tsx scripts/simple-updater.mjs
node scripts/generate-sw.mjs
node scripts/generate-readme.mjs
node scripts/generate-llms-txt.js
pnpm seed:articles
pnpm exec tsx scripts/auto-index-articles.ts
supabase functions deploy admin-analytics --no-verify-jwt
supabase functions deploy admin-comments --no-verify-jwt
supabase functions deploy admin-reviews --no-verify-jwt
supabase functions deploy interactions --no-verify-jwt

git restore android/

vercel --archive=tgz

Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force out -ErrorAction SilentlyContinue

vercel link
vercel --prod --archive=tgz
vercel --prod --archive=tgz --yes

Remove-Item -Recurse -Force android
vercel --prod --archive=tgz --yes

npx cap sync android
npx cap open android

.\gradlew.bat clean
.\gradlew.bat assembleRelease
.\gradlew.bat assembleDebug
\`\`\`

---

## Contact

- **24/7 WhatsApp**: [+62 822-5766-0240](https://wa.me/6282257660240)  
- **Workshop Address**: Jl. Melati No.10, Central Jakarta  
- **Website**: [https://riznetofficial.com/](https://riznetofficial.com/)

---

_ This README was auto-generated by \`scripts/generate-readme.mjs\` on ${TIMESTAMP}._  
© 2021–2026 Riz.Net Official. All rights reserved.
`;

async function main() {
  try {
    console.log(` Scanning: ${ROOT_DIR}`);
    await stat(ROOT_DIR);

    const pkg = await getPackageInfo();
    console.log(` package: ${pkg.name}@${pkg.version}`);

    const tree = await getTree(ROOT_DIR);
    console.log(` Tree lines: ${tree.length}`);

    const readmeContent = await renderReadme(tree, pkg);
    await writeFile(README_PATH, readmeContent.trim() + '\n', 'utf8');
    console.log(` README.md berhasil di-generate di:\n   ${README_PATH}`);
  } catch (err) {
    console.error(' Gagal generate README:', err.message || err);
    process.exit(1);
  }
}

main();