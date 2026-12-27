#!/usr/bin/env node

import puppeteer from 'puppeteer';
import * as fs from 'fs/promises';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const CHROME_USER_DATA_DIR = 'C:\\Users\\Rizal\\AppData\\Local\\Google\\Chrome\\User Data';
const CHROME_PROFILE_NAME = 'Profile 3';

const colors = { 
  reset: '\x1b[0m', 
  green: '\x1b[32m', 
  red: '\x1b[31m', 
  yellow: '\x1b[33m', 
  blue: '\x1b[34m', 
  cyan: '\x1b[36m' 
};

console.log(`\n${colors.cyan}╔══════════════════════════════════════════════════════════╗${colors.reset}`);
console.log(`${colors.cyan}║   Affiliate Scraper║${colors.reset}`);
console.log(`${colors.cyan}╚══════════════════════════════════════════════════════════╝${colors.reset}\n`);
console.log(`${colors.yellow}⚠ PASTIKAN SEMUA JENDELA GOOGLE CHROME SUDAH DITUTUP SEBELUM MENJALANKAN!${colors.reset}\n`);

async function resolveShortLink(shortUrl) {
  try {
    const response = await fetch(shortUrl, { 
      redirect: 'manual', 
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } 
    });
    return response.headers.get('location') || shortUrl;
  } catch { 
    return shortUrl; 
  }
}

function generateFallbackImage(productName, category) {
  const cleanName = productName.split(/[-|]/)[0].trim().replace(/[^a-zA-Z0-9\s]/g, '').substring(0, 40);
  const prompt = encodeURIComponent(`professional product photography of ${cleanName} ${category}, clean white background, high quality, 4k`);
  return `https://image.pollinations.ai/prompt/${prompt}?width=400&height=400&nologo=true&seed=${Date.now()}`;
}

async function loadProducts() {
  const productsPath = path.join(ROOT, 'data', 'tiktok-products.ts');
  const content = await fs.readFile(productsPath, 'utf8');
  const match = content.match(/export const TIKTOK_PRODUCTS:\s*TikTokProduct\[\]\s*=\s*(\[[\s\S]*?\]);/);
  if (!match) throw new Error('Gagal mem-parse array TIKTOK_PRODUCTS');
  
  const products = [];
  const productBlocks = match[1].match(/\{\s*id:[^}]+\}/g) || [];
  for (const block of productBlocks) {
    const idMatch = block.match(/id:\s*['"]([^'"]+)['"]/);
    const affiliateMatch = block.match(/affiliateLink:\s*['"]([^'"]+)['"]/);
    const nameMatch = block.match(/name:\s*['"]([^'"]+)['"]/);
    const categoryMatch = block.match(/category:\s*['"]([^'"]+)['"]/);
    const imageMatch = block.match(/image:\s*['"]([^'"]+)['"]/);
    
    if (idMatch && affiliateMatch) {
      products.push({
        id: idMatch[1], 
        name: nameMatch ? nameMatch[1] : idMatch[1],
        category: categoryMatch ? categoryMatch[1] : 'product',
        affiliateLink: affiliateMatch[1], 
        currentImage: imageMatch ? imageMatch[1] : null,
      });
    }
  }
  return products;
}

async function updateProductsFile(extractedData) {
  const productsPath = path.join(ROOT, 'data', 'tiktok-products.ts');
  let content = await fs.readFile(productsPath, 'utf8');
  let updatedCount = 0;
  
  for (const data of extractedData) {
    if (data.currentImage && data.currentImage.includes('tokopedia.net/img/cache/500-square')) continue;
    
    const regex = new RegExp(`(id:\\s*['"]${data.id}['"][\\s\\S]{0,600}?)image:\\s*['"][^'"]+['"]`, 'm');
    if (regex.test(content)) {
      content = content.replace(regex, `$1image: '${data.imageUrl}'`);
      updatedCount++;
    }
  }
  
  const backupPath = productsPath + `.backup-${Date.now()}`;
  await fs.writeFile(backupPath, content);
  await fs.writeFile(productsPath, content);
  return { updatedCount, backupPath };
}

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const randomDelay = (min, max) => delay(Math.floor(Math.random() * (max - min + 1)) + min);

async function main() {
  let browser;
  try {
    const products = await loadProducts();
    console.log(`${colors.blue}ℹ${colors.reset} Ditemukan ${products.length} produk\n`);
    
    console.log(`${colors.cyan}🚀${colors.reset} Meluncurkan Chrome Browser dengan Profil Asli...`);
    browser = await puppeteer.launch({
  headless: false,
  userDataDir: CHROME_USER_DATA_DIR,
  args: [
    `--profile-directory=${CHROME_PROFILE_NAME}`,
    '--no-sandbox', 
    '--disable-setuid-sandbox', 
    '--disable-dev-shm-usage',
    '--start-maximized',
    '--window-size=1920,1080'
  ]
});

const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });
    
    const extractedData = [];
    let successCount = 0;
    let fallbackCount = 0;
    
   for (let i = 0; i < products.length; i++) {
  const product = products[i];
  console.log(`\n${colors.cyan}[${i + 1}/${products.length}]${colors.reset} ${product.name}`);
  
  if (product.currentImage && product.currentImage.includes('tokopedia.net/img/cache/500-square')) {
    console.log(`  ${colors.green}✓${colors.reset} Sudah HD, dilewati.`);
    extractedData.push({ id: product.id, imageUrl: product.currentImage });
    continue;
  }
  
  const fullUrl = await resolveShortLink(product.affiliateLink);
  if (!fullUrl || fullUrl === product.affiliateLink) {
    console.log(`  ${colors.red}✗${colors.reset} Link tidak bisa di-resolve`);
    continue;
  }
  
  let page;
  let maxRetries = 3;
  let retryCount = 0;
  let success = false;
  
  while (retryCount < maxRetries && !success) {
    try {
      retryCount++;
      console.log(`  ${colors.blue}${colors.reset} Attempt ${retryCount}/${maxRetries}...`);
      
      page = await browser.newPage();
      await page.setViewport({ width: 1920, height: 1080 });
      
      console.log(`  ${colors.blue}↻${colors.reset} Memuat halaman...`);
      await page.goto(fullUrl, { waitUntil: 'networkidle2', timeout: 90000 });
      
      await delay(5000);
      
      const isBlocked = await page.evaluate(() => {
        const text = document.body.innerText.toLowerCase();
        const hasCaptcha = text.includes('captcha') || text.includes('verify') || 
                          text.includes('robot') || text.includes('diblokir') ||
                          document.querySelector('iframe[src*="captcha"]') !== null;
        return hasCaptcha;
      });

      if (isBlocked) {
        console.log(`\n  ${colors.yellow}⚠ CAPTCHA TERDETEKSI!${colors.reset}`);
        console.log(`  ${colors.yellow}⚠ Silakan selesaikan CAPTCHA di browser...${colors.reset}`);
        console.log(`  ${colors.yellow}⚠ Setelah selesai, tekan ENTER di terminal ini untuk lanjut${colors.reset}\n`);
        
        await new Promise(resolve => {
          const rl = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
          });
          rl.question('  [Press ENTER setelah CAPTCHA selesai] ', () => {
            rl.close();
            resolve();
          });
        });
        
        await delay(3000);
        
        await page.reload({ waitUntil: 'networkidle2', timeout: 60000 });
        await delay(3000);
      }

      const imageUrl = await page.evaluate(() => {
        let meta = document.querySelector('meta[property="og:image"]');
        if (meta?.getAttribute('content')) return meta.getAttribute('content');
        
        meta = document.querySelector('meta[name="twitter:image"]');
        if (meta?.getAttribute('content')) return meta.getAttribute('content');
        
        const imgs = Array.from(document.querySelectorAll('img'));
        const largeImg = imgs.find(img => {
          const src = img.src || '';
          return src.includes('tokopedia.net/img/') && (img.naturalWidth > 300 || img.width > 300);
        });
        return largeImg ? (largeImg.src || largeImg.dataset.src) : null;
      });

      if (imageUrl && imageUrl.includes('tokopedia.net/img/')) {
        const hdImageUrl = imageUrl.replace(/\/\d+x\d+\//, '/500-square/');
        extractedData.push({ id: product.id, imageUrl: hdImageUrl, currentImage: product.currentImage });
        console.log(`  ${colors.green}✓${colors.reset} Berhasil ambil gambar HD`);
        success = true;
      } else {
        throw new Error('Gambar tidak ditemukan');
      }
    } catch (error) {
      console.log(`  ${colors.yellow}⚠${colors.reset} Attempt ${retryCount} gagal: ${error.message}`);
      if (retryCount >= maxRetries) {
        console.log(`  ${colors.yellow}⚠${colors.reset} Max retries reached, menggunakan fallback`);
        const fallbackUrl = generateFallbackImage(product.name, product.category);
        extractedData.push({ id: product.id, imageUrl: fallbackUrl, currentImage: product.currentImage });
      }
    } finally {
      if (page) {
        await page.close();
        page = null;
      }
    }
  }
  
  console.log(`  ${colors.blue}⏱${colors.reset} Waiting 15 seconds before next product...`);
  await delay(15000);
}
    
    console.log(`\n${colors.blue}ℹ${colors.reset} Menyimpan perubahan ke file...`);
    const { updatedCount, backupPath } = await updateProductsFile(extractedData);
    
    console.log(`\n${colors.cyan}╔══════════════════════════════════════════════════════════╗${colors.reset}`);
    console.log(`${colors.cyan}║                      HASIL EKSTRAKSI                       ║${colors.reset}`);
    console.log(`${colors.cyan}╚══════════════════════════════════════════════════════════╝${colors.reset}`);
    console.log(`${colors.green}✓${colors.reset} Berhasil (HD Tokopedia): ${successCount}`);
    console.log(`${colors.yellow}⚠${colors.reset} Fallback AI: ${fallbackCount}`);
    console.log(`${colors.green}✓${colors.reset} File diupdate: ${updatedCount}`);
    console.log(`${colors.blue}ℹ${colors.reset} Backup: ${path.relative(ROOT, backupPath)}\n`);
    console.log(`${colors.green} SELESAI.${colors.reset}\n`);
    
  } catch (error) {
    console.error(`\n${colors.red} Fatal error:${colors.reset}`, error);
    process.exit(1);
  } finally {
    if (browser) {
      console.log(`${colors.cyan}${colors.reset} Menutup browser...`);
      await browser.close();
    }
  }
}

main();