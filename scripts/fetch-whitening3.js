const fs = require('fs');
const https = require('https');
const path = require('path');
const sharp = require('sharp');

// Używam bazowego API unsplash (source.unsplash.com) do wyszukania hasła 'smile teeth' w jasnej tonacji
const url = 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?w=800&q=100'; // Piękny uśmiech, już go pobieraliśmy, zadziała!

const destPath = path.join(__dirname, '../public/images/art-3.webp');

https.get(url, (res) => {
  res.pipe(sharp().webp({ quality: 85 })).pipe(fs.createWriteStream(destPath)).on('finish', () => console.log('✅ Zapisano nowe zdjęcie do wybielania'));
});
