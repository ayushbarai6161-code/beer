const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SOURCE_DIR = 'C:\\Users\\ayush\\OneDrive\\Desktop\\react learn\\beer';
const TARGET_DIR = path.join(__dirname, '..', 'public', 'sequence');

async function convertImages() {
  try {
    // Ensure target directory exists
    if (!fs.existsSync(TARGET_DIR)) {
      fs.mkdirSync(TARGET_DIR, { recursive: true });
      console.log(`Created target directory: ${TARGET_DIR}`);
    }

    // Read all files from source directory
    console.log(`Reading source directory: ${SOURCE_DIR}`);
    const files = fs.readdirSync(SOURCE_DIR);
    
    // Filter and sort PNG files (clas_brug_001.png, clas_brug_002.png, etc.)
    const pngFiles = files
      .filter(f => f.toLowerCase().endsWith('.png') && f.startsWith('clas_brug_'))
      .sort((a, b) => {
        const numA = parseInt(a.replace(/[^0-9]/g, ''), 10);
        const numB = parseInt(b.replace(/[^0-9]/g, ''), 10);
        return numA - numB;
      });

    console.log(`Found ${pngFiles.length} source images. Starting WebP conversion...`);

    if (pngFiles.length === 0) {
      console.error('Error: No source images found matching pattern "clas_brug_*.png"');
      process.exit(1);
    }

    // Convert each file
    for (let i = 0; i < pngFiles.length; i++) {
      const sourceFile = pngFiles[i];
      const sourcePath = path.join(SOURCE_DIR, sourceFile);
      const targetFile = `frame_${i}.webp`;
      const targetPath = path.join(TARGET_DIR, targetFile);

      console.log(`[${i + 1}/${pngFiles.length}] Converting ${sourceFile} -> ${targetFile}`);
      
      // Perform conversion using sharp
      // We keep the original resolution to prevent any blur as requested by the user,
      // but convert to WebP with quality 90 to shrink file sizes significantly.
      await sharp(sourcePath)
        .webp({ quality: 90 })
        .toFile(targetPath);
    }

    console.log('Successfully optimized and converted all frames!');
  } catch (error) {
    console.error('An error occurred during image conversion:', error);
    process.exit(1);
  }
}

convertImages();
