import { google } from 'googleapis';
import { getAllArticles } from '../lib/articles';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';

const keyPath = resolve(process.cwd(), 'keys', 'google-service-account.json');
console.log('Mencari file key di:', keyPath);

if (!existsSync(keyPath)) {
  console.error('❌ File key tidak ditemukan di:', keyPath);
  process.exit(1);
}

let serviceAccount;
try {
  const jsonContent = readFileSync(keyPath, 'utf8');
  serviceAccount = JSON.parse(jsonContent);
} catch (error) {
  console.error('❌ Gagal membaca file JSON:', error);
  process.exit(1);
}

const articles = getAllArticles();
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com';

const auth = new google.auth.GoogleAuth({
  credentials: {
    type: serviceAccount.type,
    project_id: serviceAccount.project_id,
    private_key_id: serviceAccount.private_key_id,
    private_key: serviceAccount.private_key,
    client_email: serviceAccount.client_email,
    client_id: serviceAccount.client_id,
  },
  scopes: [
    'https://www.googleapis.com/auth/indexing',
    'https://www.googleapis.com/auth/webmasters.readonly'
  ],
});

async function isUrlIndexed(url: string): Promise<boolean> {
  try {
    const accessToken = await auth.getAccessToken();
    
    const response = await fetch('https://searchconsole.googleapis.com/v1/urlInspection:index', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inspectionUrl: url,
        siteUrl: baseUrl,
      }),
    });

    if (!response.ok) {
      return false;
    }

    const data = await response.json();
    const verdict = data.inspectionResult?.indexStatusResult?.verdict;
    
    return verdict === 'PASS';
  } catch (error) {
    return false;
  }
}

async function indexUrl(url: string): Promise<boolean> {
  try {
    const indexing = google.indexing({ version: 'v3', auth });
    const response = await indexing.urlNotifications.publish({
      requestBody: { url, type: 'URL_UPDATED' },
    });
    
    console.log(`✅ Indexed: ${url} - Status: ${response.status}`);
    return true;
  } catch (error: any) {
    console.error(`❌ Failed: ${url} - ${error.message || error}`);
    return false;
  }
}

async function batchIndex() {
  console.log(`\n📊 Total articles found: ${articles.length}`);
  console.log(`🌐 Base URL: ${baseUrl}`);
  console.log(`⚠️  Note: Google Indexing API memiliki batas harian (~200 URL/hari).\n`);
  
  let success = 0;
  let failed = 0;
  let skippedAlreadyIndexed = 0;
  let quotaUsed = 0;
  
  const limit = Math.min(articles.length, 200);
  
  for (let i = 0; i < limit; i++) {
    const article = articles[i];
    const url = `${baseUrl}/${article.slug}`;
    
    const alreadyIndexed = await isUrlIndexed(url);
    
    if (alreadyIndexed) {
      console.log(`⏭️  Skipped (Sudah Terindex): ${url}`);
      skippedAlreadyIndexed++;
      continue;
    }
    
    const result = await indexUrl(url);
    if (result) success++;
    else failed++;
    
    quotaUsed++;
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if ((i + 1) % 10 === 0) {
      console.log(`⏳ Progress: ${i + 1}/${limit} processed | Quota Used: ${quotaUsed}`);
    }
  }
  
  console.log(`\n Indexing Completed!`);
  console.log(`✅ Success: ${success}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`⏭️  Skipped (Already Indexed): ${skippedAlreadyIndexed}`);
  console.log(`🔥 Quota Used Today: ${quotaUsed}/200`);
}

batchIndex();