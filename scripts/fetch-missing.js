const fs = require('fs');
const https = require('https');
const path = require('path');
const sharp = require('sharp');

// Nowe linki zastępujące te z błędem 404
const images = [
  { id: 'treat-zachowawcza', url: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?w=800&q=100' }, // Nowe zdjęcie dla stomatologii zachowawczej
  { id: 'doc-2', url: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=100' }, // Nowy portret lekarza 2
];

const outDir = path.join(__dirname, '../public/images');

async function downloadAndConvert() {
  for (const img of images) {
    const destPath = path.join(outDir, `${img.id}.webp`);
    try {
      await new Promise((resolve, reject) => {
        https.get(img.url, (res) => {
          if (res.statusCode !== 200) { reject(new Error(`Failed ${res.statusCode}`)); return; }
          res.pipe(sharp().webp({ quality: 85 })).pipe(fs.createWriteStream(destPath)).on('finish', resolve);
        });
      });
      console.log(`✅ Zapisano brakujące: ${img.id}.webp`);
    } catch (e) {
      console.error(`❌ Błąd dla ${img.id}:`, e.message);
    }
  }
}
downloadAndConvert();
