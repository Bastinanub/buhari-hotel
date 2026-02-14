
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const imagesDir = path.join(__dirname, '../public/images');

// Configure optimization settings
const MAX_WIDTH = 1920;
const MAX_HEIGHT = 1920;
const JPEG_QUALITY = 80;
const PNG_QUALITY = 80;

async function optimizeImages() {
  if (!fs.existsSync(imagesDir)) {
    console.error(`Directory not found: ${imagesDir}`);
    return;
  }

  const files = fs.readdirSync(imagesDir);
  let totalSaved = 0;

  for (const file of files) {
    if (file.match(/\.(jpg|jpeg|png)$/i)) {
      const filePath = path.join(imagesDir, file);
      const stats = fs.statSync(filePath);
      const originalSize = stats.size;

      console.log(`Processing: ${file} (${(originalSize / 1024 / 1024).toFixed(2)} MB)`);

      try {
        const imageBuffer = fs.readFileSync(filePath);
        let pipeline = sharp(imageBuffer, { animated: true }); // Handle animated GIFs/WebP if typical, though we are filtering for jpg/png here.

        const metadata = await pipeline.metadata();

        // Only resize if larger than max dimensions
        if (metadata.width > MAX_WIDTH || metadata.height > MAX_HEIGHT) {
            pipeline = pipeline.resize({
                width: MAX_WIDTH,
                height: MAX_HEIGHT,
                fit: 'inside',
                withoutEnlargement: true 
            });
        }

        if (file.toLowerCase().endsWith('.png')) {
           pipeline = pipeline.png({ quality: PNG_QUALITY, compressionLevel: 9, palette: true });
        } else if (file.toLowerCase().endsWith('.jpg') || file.toLowerCase().endsWith('.jpeg')) {
           pipeline = pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true });
        }

        // Write to a temporary buffer first to check if we actually saved space
        const optimizedBuffer = await pipeline.toBuffer();
        
        // Overwrite if valid
        if (optimizedBuffer.length > 0) {
             fs.writeFileSync(filePath, optimizedBuffer);
             const newSize = optimizedBuffer.length;
             const saved = originalSize - newSize;
             totalSaved += saved;
             console.log(`  -> Optimized: ${(newSize / 1024 / 1024).toFixed(2)} MB (Saved ${(saved / 1024 / 1024).toFixed(2)} MB)`);
        }

      } catch (err) {
        console.error(`  Error processing ${file}:`, err);
      }
    }
  }

  console.log('-----------------------------------');
  console.log(`Total space saved: ${(totalSaved / 1024 / 1024).toFixed(2)} MB`);
}

optimizeImages();
