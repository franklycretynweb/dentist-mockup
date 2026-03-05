const fs = require('fs');
const https = require('https');
const path = require('path');
const sharp = require('sharp');

// Piękne, jasne zdjęcie do artykułu o wybielaniu (jasny, lśniący uśmiech z bliska, ale w delikatnym klimacie)
const url = 'https://images.unsplash.com/photo-1549488344-c711200139bc?w=800&q=100';
const destPath = path.join(__dirname, '../public/images/art-3.webp');

https.get(url, (res) => {
  res.pipe(sharp().webp({ quality: 85 })).pipe(fs.createWriteStream(destPath)).on('finish', () => console.log('✅ Zapisano nowe zdjęcie do wybielania'));
});
