// Renders docs/hero.jpg from tools/hero.html. Run after screenshots.js.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 });
  await p.goto('file://' + path.resolve(__dirname, 'hero.html'));
  await p.waitForTimeout(1200);
  await p.screenshot({ path: path.resolve(__dirname, '../docs/hero.jpg'), type: 'jpeg', quality: 88 });
  await b.close();
})();
