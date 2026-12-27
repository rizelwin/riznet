// scripts/compress-images.js
import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

const publicDir = path.join(process.cwd(), 'public');
const compressibleExtensions = ['.jpg', '.jpeg', '.png'];

async function compressImage(filePath) {
  try {
    const originalBuffer = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    let image = sharp(originalBuffer);

    let compressedBuffer;
    if (ext === '.png') {
      compressedBuffer = await image.png({ compressionLevel: 9, adaptiveFiltering: true }).toBuffer();
    } else if (ext === '.jpg' || ext === '.jpeg') {
      compressedBuffer = await image.jpeg({ quality: 72, progressive: true, mozjpeg: true }).toBuffer();
    } else {
      return;
    }

    const originalSize = originalBuffer.length;
    const newSize = compressedBuffer.length;

    if (newSize < originalSize) {
      await fs.writeFile(filePath, compressedBuffer);
      const savedKB = ((originalSize - newSize) / 1024).toFixed(2);
      console.log(`✅ ${path.basename(filePath)} → Hemat: ${savedKB} KB`);
    } else {
      console.log(`⚠️  ${path.basename(filePath)} → Tidak ada penghematan`);
    }
  } catch (err) {
    console.error(`❌ Gagal kompres: ${filePath} — ${err.message}`);
  }
}

async function findAndCompressImages(dir) {
  const files = await fs.readdir(dir, { withFileTypes: true });

  for (const file of files) {
    const fullPath = path.join(dir, file.name);

    if (file.isDirectory()) {
      await findAndCompressImages(fullPath);
    } else if (compressibleExtensions.some(ext => file.name.toLowerCase().endsWith(ext))) {
      await compressImage(fullPath);
    }
  }
}

console.log('🔍 Memulai kompresi .jpg, .jpeg, dan .png di folder public...');
await findAndCompressImages(publicDir);
console.log('🎉 Selesai! Nama file tetap utuh, hanya isi yang dikompres.');