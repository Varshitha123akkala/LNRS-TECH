/**
 * LNRS Technologies - Asset Compression Helper
 * This script guides and automates the optimization of images and background videos to improve page load speed.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const IMAGES_DIR = path.join(__dirname, 'public', 'images');
const VIDEOS_DIR = path.join(__dirname, 'public', 'videos');

console.log('\x1b[36m%s\x1b[0m', '=========================================================');
console.log('\x1b[36m%s\x1b[0m', '   LNRS Technologies - Asset Compression & Optimization  ');
console.log('\x1b[36m%s\x1b[0m', '=========================================================');

// 1. Check & Compress Images
function compressImages() {
  console.log('\n\x1b[33m%s\x1b[0m', '--- [1/2] Image Optimization ---');
  
  try {
    require.resolve('sharp');
  } catch (e) {
    console.log('❌ "sharp" library is not installed.');
    console.log('To automatically compress all PNG and JPEG images to WebP/optimized formats, run:');
    console.log('\x1b[32m%s\x1b[0m', '   npm install sharp --save-dev');
    console.log('Then run this script again:');
    console.log('\x1b[32m%s\x1b[0m', '   node compress-assets.js');
    return;
  }

  const sharp = require('sharp');
  if (!fs.existsSync(IMAGES_DIR)) {
    console.log(`Directory not found: ${IMAGES_DIR}`);
    return;
  }

  const files = fs.readdirSync(IMAGES_DIR);
  files.forEach(file => {
    const filePath = path.join(IMAGES_DIR, file);
    const ext = path.extname(file).toLowerCase();
    const stats = fs.statSync(filePath);
    
    // Skip already optimized or backup files
    if (file.includes('_optimized') || file.includes('_original')) return;

    if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
      const originalSizeKB = (stats.size / 1024).toFixed(1);
      console.log(`Compressing: ${file} (${originalSizeKB} KB)...`);
      
      const backupPath = path.join(IMAGES_DIR, `${path.basename(file, ext)}_original${ext}`);
      // Backup original
      if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(filePath, backupPath);
      }

      if (ext === '.png') {
        sharp(backupPath)
          .png({ quality: 75, compressionLevel: 9, palette: true })
          .toFile(filePath)
          .then(info => {
            const newSizeKB = (info.size / 1024).toFixed(1);
            const savings = ((1 - info.size / stats.size) * 100).toFixed(0);
            console.log(`  ✓ Done! ${file} -> ${newSizeKB} KB (-${savings}%)`);
          })
          .catch(err => console.error(`  Error compressing ${file}:`, err));
      } else {
        sharp(backupPath)
          .jpeg({ quality: 80, progressive: true })
          .toFile(filePath)
          .then(info => {
            const newSizeKB = (info.size / 1024).toFixed(1);
            const savings = ((1 - info.size / stats.size) * 100).toFixed(0);
            console.log(`  ✓ Done! ${file} -> ${newSizeKB} KB (-${savings}%)`);
          })
          .catch(err => console.error(`  Error compressing ${file}:`, err));
      }
    }
  });
}

// 2. Guide Video Optimization via ffmpeg
function guideVideoCompression() {
  console.log('\n\x1b[33m%s\x1b[0m', '--- [2/2] Video Optimization (FFmpeg) ---');
  console.log('Background videos are currently very large (~5MB each).');
  console.log('Since background loops do not require audio and only need a clean 720p resolution,');
  console.log('you can compress them down to < 500KB each using FFmpeg.');
  console.log('\nIf you have "ffmpeg" installed, copy & paste these commands in your terminal:');
  
  if (!fs.existsSync(VIDEOS_DIR)) {
    console.log(`Directory not found: ${VIDEOS_DIR}`);
    return;
  }

  const videos = fs.readdirSync(VIDEOS_DIR).filter(file => file.endsWith('.mp4'));
  
  console.log('\n\x1b[32m%s\x1b[0m', '# Run these commands in your project root folder:');
  
  videos.forEach(video => {
    if (video.includes('_original')) return;
    
    const originalPath = `public/videos/${video}`;
    const tempPath = `public/videos/temp_${video}`;
    
    // Command explanation:
    // -an: Remove audio completely
    // -vcodec libx264: Compress to H.264
    // -crf 28: Higher compression factor (perfect for backgrounds)
    // -vf scale=1280:-2: Downscale to 720p width maintaining ratio
    // -movflags +faststart: Relocates index to allow instant play
    console.log(`\n# Optimize ${video}:`);
    console.log(`ffmpeg -i "${originalPath}" -an -vcodec libx264 -crf 28 -preset slow -vf scale=1280:-2 -movflags +faststart "${tempPath}"`);
    console.log(`mv "${tempPath}" "${originalPath}"`);
  });
  
  console.log('\n\x1b[36m%s\x1b[0m', '=========================================================');
  console.log('Why these commands are effective:');
  console.log('1. "-an" removes the audio track entirely, reducing size by ~15-20%.');
  console.log('2. "-vf scale=1280:-2" resizes 1080p/4K down to 720p, reducing pixel weight.');
  console.log('3. "-movflags +faststart" lets the video start playing before downloading the entire file.');
  console.log('\x1b[36m%s\x1b[0m', '=========================================================');
}

compressImages();
guideVideoCompression();
