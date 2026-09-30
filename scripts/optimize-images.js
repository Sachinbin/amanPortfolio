import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, '..', 'public');

async function processDirectory(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      await processDirectory(fullPath);
    } else if (entry.isFile() && /\.(jpg|jpeg|png)$/i.test(entry.name)) {
      const ext = path.extname(entry.name);
      const baseName = path.basename(entry.name, ext);
      const webpPath = path.join(dirPath, `${baseName}.webp`);

      const stats = fs.statSync(fullPath);
      console.log(`Processing: ${path.relative(publicDir, fullPath)} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);

      try {
        // Read file into memory buffer to avoid file locking on Windows
        const inputBuffer = fs.readFileSync(fullPath);
        const metadata = await sharp(inputBuffer).metadata();

        const isLandscape = metadata.width >= metadata.height;
        const resizeOpts = (metadata.width > 1920 || metadata.height > 1920) ? {
          width: isLandscape ? 1920 : undefined,
          height: !isLandscape ? 1920 : undefined,
          fit: 'inside',
          withoutEnlargement: true
        } : null;

        // Generate WebP
        let webpPipeline = sharp(inputBuffer);
        if (resizeOpts) webpPipeline = webpPipeline.resize(resizeOpts);
        const webpBuffer = await webpPipeline.webp({ quality: 82, effort: 6 }).toBuffer();
        fs.writeFileSync(webpPath, webpBuffer);

        const newStats = fs.statSync(webpPath);
        console.log(`  -> WebP: ${path.relative(publicDir, webpPath)} (${(newStats.size / 1024).toFixed(1)} KB) - ${(100 - (newStats.size / stats.size * 100)).toFixed(1)}% saved`);

        // Compress original JPG/PNG in place
        let imgPipeline = sharp(inputBuffer);
        if (resizeOpts) imgPipeline = imgPipeline.resize(resizeOpts);
        const compressedBuffer = ext.toLowerCase() === '.png' 
          ? await imgPipeline.png({ quality: 80, compressionLevel: 8 }).toBuffer()
          : await imgPipeline.jpeg({ quality: 80, mozjpeg: true }).toBuffer();

        fs.writeFileSync(fullPath, compressedBuffer);
        const optStats = fs.statSync(fullPath);
        console.log(`  -> Compressed JPG: ${path.relative(publicDir, fullPath)} (${(optStats.size / 1024).toFixed(1)} KB)`);

      } catch (err) {
        console.error(`Error processing ${fullPath}:`, err.message);
      }
    }
  }
}

console.log('Starting image optimization...');
processDirectory(publicDir).then(() => {
  console.log('Finished optimizing all images successfully!');
}).catch(err => {
  console.error('Optimization error:', err);
});
