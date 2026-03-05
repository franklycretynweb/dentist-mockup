const fs = require('fs');
const https = require('https');
const path = require('path');
const sharp = require('sharp');

// Ręcznie dobrana lista zdjęć pod najwyższy standard
const images = [
  // Global / Layout
  { id: 'hero-main', url: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1600&q=100' }, // Piękne, jasne wnętrze
  { id: 'green-split', url: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1200&q=100' }, // Fotel stomatologiczny z bliska
  { id: 'hygiene-small', url: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=100' }, // Sprzęt/Higiena
  { id: 'hygiene-wide', url: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=2000&q=100' }, // Szeroki kąt na klinikę
  { id: 'wellbeing-split', url: 'https://images.unsplash.com/photo-1550831106-0994fe8abcfe?w=1200&q=100' }, // Relaks / Dobrostan
  
  // Treatments
  { id: 'treat-zachowawcza', url: 'https://images.unsplash.com/photo-1598256989800-fea5c5c810db?w=800&q=100' },
  { id: 'treat-wybielanie', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=100' },
  { id: 'treat-endodoncja', url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=100' },
  { id: 'treat-higiena', url: 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&q=100' },

  // Practice Features (O gabinecie)
  { id: 'feat-godziny', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=100' },
  { id: 'feat-plan', url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=100' },
  { id: 'feat-atmosfera', url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=100' },

  // Team (Lekarze - spójne tła)
  { id: 'doc-1', url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=100' },
  { id: 'doc-2', url: 'https://images.unsplash.com/photo-1594824436998-05f228dc314e?w=800&q=100' },
  { id: 'doc-3', url: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=100' },

  // Testimonials (Zadowoleni pacjenci)
  { id: 'test-1', url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=100' },
  { id: 'test-2', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&q=100' },
  { id: 'test-3', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=100' },

  // Articles (Zaufana wiedza)
  { id: 'art-1', url: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=100' }, // Powtórka, ale inny kadr z gabinetu
  { id: 'art-2', url: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?w=800&q=100' },
  { id: 'art-3', url: 'https://images.unsplash.com/photo-1499159058454-75067059248a?w=800&q=100' },
];

const outDir = path.join(__dirname, '../public/images');

async function downloadAndConvert() {
  console.log('Rozpoczynam pobieranie i konwersję obrazów do WebP...');
  
  for (const img of images) {
    const destPath = path.join(outDir, `${img.id}.webp`);
    
    try {
      await new Promise((resolve, reject) => {
        https.get(img.url, (res) => {
          if (res.statusCode !== 200) {
            reject(new Error(`Failed to download ${img.url}: ${res.statusCode}`));
            return;
          }

          // Tworzymy transformację Sharp i podpinamy prosto z serwera HTTP
          const transform = sharp()
            .webp({ quality: 85, effort: 6 }) // Wysoka kompresja bezstratna
            .on('info', (info) => {
              console.log(`✅ Zapisano: ${img.id}.webp (${Math.round(info.size / 1024)}kb)`);
            });

          res.pipe(transform).pipe(fs.createWriteStream(destPath))
             .on('finish', resolve)
             .on('error', reject);
        }).on('error', reject);
      });
    } catch (e) {
      console.error(`❌ Błąd dla ${img.id}:`, e.message);
    }
  }
  console.log('🎉 Wszystkie obrazy wygenerowane i zapisane w /public/images!');
}

downloadAndConvert();
