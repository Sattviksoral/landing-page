import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const urls = [
  { id: 'dentowell', url: 'https://dentowell-web.vercel.app' },
  { id: 'olive-and-ember', url: 'https://olive-and-ember-beta.vercel.app' },
  { id: 'origin-fitness', url: 'https://origin-fitness-inky.vercel.app' },
  { id: 'apex-estates', url: 'https://apex-estates-sepia.vercel.app' }
];

const outDir = path.join(__dirname, 'public', 'screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function run() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1440, height: 900 });

  for (const item of urls) {
    console.log(`Taking screenshot for ${item.id}...`);
    try {
      await page.goto(item.url, { waitUntil: 'networkidle0', timeout: 30000 });
      // Add a slight delay just in case some animations are still running
      await new Promise(r => setTimeout(r, 2000));
      await page.screenshot({ 
        path: path.join(outDir, `${item.id}.jpg`), 
        type: 'jpeg',
        quality: 90 
      });
      console.log(`Saved ${item.id}.jpg`);
    } catch (e) {
      console.error(`Failed on ${item.id}:`, e.message);
    }
  }

  await browser.close();
  console.log('Done!');
}

run();
