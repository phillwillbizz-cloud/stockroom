// Regenerates docs/screenshots with the example shop and a stand-in for Claude's invoice reading.
// Run from this folder: npm i playwright && npx playwright install chromium && node screenshots.js
const { chromium } = require('playwright');
const path = require('path');
const APP = 'file://' + path.resolve(__dirname, '../index.html');
const OUT = path.resolve(__dirname, '../docs/screenshots');

const mock = () => {
  const invoice = { supplier: "Bayside Wholesale Co.", invoiceNumber: "BW-1203", date: "2026-12-02", currency: "LOCAL",
    lines: [
      { name: "Ceramic mug, 12 oz", sku: "MG-12", qty: 24, unitCost: 4.40, match: null },
      { name: "Bamboo cutting board, medium", sku: "BB-M", qty: 12, unitCost: 6.75, match: null },
      { name: "Beeswax food wrap, set of 3", sku: "BW-3", qty: 20, unitCost: 3.20, match: null },
      { name: "Enamel camp mug, cream", sku: "EM-CR", qty: 18, unitCost: 3.85, match: null },
      { name: "Linen tea towel, striped", sku: "TT-LS", qty: 30, unitCost: 2.10, match: null } ] };
  const sample = async () => ({ text: "", truncated: false });
  sample.limits = async () => ({ images: { maxCount: 5, mediaTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"] } });
  sample.json = async (prompt) => {
    await new Promise(r => setTimeout(r, 150));
    if (/freight, shipping/.test(prompt)) {
      const m = prompt.match(/- id (\S+): Bayside/);
      return { reference: "Harbourline Freight HF-77310", currency: "LOCAL", total: 72, charges: [{ description: "Freight", amount: 42 }, { description: "Handling", amount: 8.5 }, { description: "Brokerage", amount: 15 }, { description: "Delivery", amount: 6.5 }], invoiceIds: m ? [m[1]] : [] };
    }
    return invoice;
  };
  window.claude = { use: async (n) => (n === "sample" ? sample : null) };
};

(async () => {
  const b = await chromium.launch();
  const errs = [];
  async function page(scheme) {
    const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: scheme });
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
    await p.addInitScript(mock);
    await p.goto(APP);
    await p.evaluate(() => localStorage.clear());
    await p.reload();
    await p.waitForTimeout(600);
    await p.click('.tab[data-v=settings]');
    await p.fill('#s-name', 'Harbour Lane Goods');
    await p.click('#examplebtn');
    await p.waitForFunction(() => document.querySelector('#toast') && /Example shop added/.test(document.querySelector('#toast').textContent), null, { timeout: 15000 });
    await p.waitForTimeout(400);
    return p;
  }
  const shot = async (p, name) => { await p.waitForTimeout(350); await p.evaluate(() => { const t = document.querySelector('#toast'); if (t) t.hidden = true; }); await p.screenshot({ path: `${OUT}/${name}.png` }); };

  for (const scheme of ['light', 'dark']) {
    const p = await page(scheme);
    const sfx = scheme === 'dark' ? '-dark' : '';
    // 1 stock with a sale in progress
    await p.click('.tab[data-v=stock]');
    await p.locator('input[data-tick]:not([disabled])').nth(0).click();
    await p.locator('input[data-tick]:not([disabled])').nth(1).click();
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.click('[data-step="1"]');
    await shot(p, `01-stock${sfx}`);
    await p.click('#sb-clear');
    // 2 reports
    await p.click('.tab[data-v=reports]');
    await shot(p, `03-reports${sfx}`);
    await p.evaluate(() => window.scrollTo(0, document.querySelector('.rank') ? document.querySelector('.rank').closest('.panel').offsetTop - 70 : 0));
    await shot(p, `04-best-sellers${sfx}`);
    // 3 display / customer view
    await p.click('.tab[data-v=display]');
    await p.click('#d-show');
    await shot(p, `05-display${sfx}`);
    await p.click('[data-zoom]');
    await shot(p, `06-display-zoom${sfx}`);
    await p.click('#z-close');
    await p.click('#exitshow');
    if (scheme === 'light') {
      // 4 receive: read an invoice (stand-in for Claude)
      await p.click('.tab[data-v=add]');
      await p.setInputFiles('#file', path.resolve(__dirname, '../examples/sample-invoice.png'));
      await shot(p, `02a-receive`);
      await p.click('#readbtn');
      await p.evaluate(() => document.querySelector('#review').scrollIntoView());
      await p.evaluate(() => window.scrollBy(0, -70));
      await shot(p, `02-invoice-review`);
      await p.click('#r-commit');
      await p.waitForTimeout(800);
      // 5 freight
      await p.click('.tab[data-v=add]');
      await p.click('[data-rc=freight]');
      await p.setInputFiles('#frfile', path.resolve(__dirname, '../examples/sample-freight-bill.png'));
      await p.click('#frread');
      await p.waitForFunction(() => document.querySelector('#fr-amt').value !== '', null, { timeout: 10000 });
      await p.waitForTimeout(300);
      await p.evaluate(() => { const el = document.querySelector('#fr-method').closest('.panel'); window.scrollTo(0, el.offsetTop - 70); });
      await shot(p, `07-freight`);
      // 6 settings
      await p.click('.tab[data-v=settings]');
      await shot(p, `08-settings`);
      // full-page stock for the README hero composite
    }
    await p.close();
  }
  console.log(errs.length ? errs.join('\n') : 'no page errors');
  await b.close();
})();
