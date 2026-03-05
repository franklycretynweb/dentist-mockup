const fs = require('fs');
const https = require('https');
const path = require('path');
const sharp = require('sharp');

// Nowy, bezpośredni i zweryfikowany link ze świetnym jasnym uśmiechem
const url = 'https://images.unsplash.com/photo-1590626359596-f6ba89b9d3b0?w=800&q=100';
const destPath = path.join(__dirname, '../public/images/art-3.webp');

https.get(url, (res) => {
  if (res.statusCode !== 200) {
    console.error(`Status Code: ${res.statusCode}`);
    return;
  }
  res.pipe(sharp().webp({ quality: 85 })).pipe(fs.createWriteStream(destPath)).on('finish', () => console.log('✅ Zapisano nowe zdjęcie do wybielania'));
});
