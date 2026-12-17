<p align="center"><img src="docs/hero.jpg" alt="Stockroom: stock and sales tracking for small shops, run with Claude" width="100%"></p>

# Stockroom

**A free stock and sales tracker for small shops, built to run inside [Claude](https://claude.ai).**

Take a photo of a supplier invoice and Claude reads the items, quantities and costs into your stock list. Set a markup and the selling prices work themselves out. Tick items as sold and the stock goes down. The reports show your best sellers, how much money you've made and what your stock is worth.

It's one HTML file. No server, no subscription, no setup beyond a Claude account.

Built by a small shop owner for his own business, then made generic so any entrepreneur can use it.

---

## What it does

| | |
|---|---|
| **Read invoices with Claude** | Photo or PDF of a supplier invoice → Claude pulls out every item, quantity and unit cost. You check the list, then add it to stock in one tap. Items you already stock are recognised and restocked instead of duplicated. |
| **Markup pricing** | One default markup for the whole shop, a different markup for any item, or type a selling price and the markup is worked out. Optional rounding (to the nearest 1, 5, 10…). |
| **Sell by ticking a box** | Tick **Sold**, set the quantity, tap **Record sale**. Stock goes down straight away. Undo puts it back. |
| **Reports** | Money made, profit and margin, cost of goods sold, money tied up in stock, and stock value at selling price. Best sellers ranked by units sold. Low-stock list. Today, 7 days, 30 days or all time. |
| **Customer display** | A photo grid of your items with selling prices. **Customer view** hides costs, stock counts and menus, so you can hand your phone or tablet to a customer. |
| **Landed cost (freight & clearing)** | Upload a freight, customs or broker bill, tick the invoices it covers, and the cost is split across those items by value or by quantity. Item costs become true landed costs and selling prices follow your markup. |
| **Foreign-currency invoices** | Buying in US dollars and selling in your own currency? Set an exchange rate and invoice costs are converted when stock is added. |
| **Your brand** | Your shop name, your logo and your currency symbol. |
| **Your data, your file** | Copy stock or sales to a spreadsheet as CSV. Save a full backup file and restore it at any time. |

## Screenshots

The screenshots use a made-up example shop, *Harbour Lane Goods*, which is included in the app. Tap **Try example items** to load it.

| Stock & selling | Reading an invoice | Reports |
|:---:|:---:|:---:|
| <img src="docs/screenshots/01-stock.png" width="260"> | <img src="docs/screenshots/02-invoice-review.png" width="260"> | <img src="docs/screenshots/03-reports.png" width="260"> |
| Tick items as sold. The bar at the bottom totals the sale. | Claude's reading of the invoice, ready to check. Known items show **Adds to…** | Money made against money in stock. |

| Best sellers | Customer display | Full-screen item |
|:---:|:---:|:---:|
| <img src="docs/screenshots/04-best-sellers.png" width="260"> | <img src="docs/screenshots/05-display.png" width="260"> | <img src="docs/screenshots/06-display-zoom.png" width="260"> |
| Ranked by units sold, with revenue. | Customer view: photos and prices only. | Tap an item to show it big. |

| Freight split | Settings | Dark mode |
|:---:|:---:|:---:|
| <img src="docs/screenshots/07-freight.png" width="260"> | <img src="docs/screenshots/08-settings.png" width="260"> | <img src="docs/screenshots/03-reports-dark.png" width="260"> |
| A $72 freight bill shared across five items. | Markup, rounding, currency, shop name and logo. | Follows your phone's light or dark setting. |

---

## Get started

There are two ways to run Stockroom.

### Option 1: inside Claude (recommended, all features)

This is how it's meant to be used. Your stock is saved to your Claude account, so it's the same on your phone and computer, and Claude reads your invoices.

1. Download [`index.html`](index.html) from this repository.
2. Open a new chat at [claude.ai](https://claude.ai) or in the Claude app, attach the file, and send this message:

   > Publish the attached index.html as an artifact, exactly as it is. Give it these capabilities: db, sample (with images), user, assets and downloads.

3. Open the artifact Claude publishes. On your phone, open it in the Claude app.
4. Go to **Settings**, enter your shop name, currency symbol and default markup, and upload your logo.
5. Go to **Receive** and upload your first supplier invoice.

The first time you read an invoice, Claude asks you to allow it. Each invoice it reads uses a little of your Claude usage.

[SETUP.md](SETUP.md) has more detail, including what each capability is for and how to put the app on your home screen.

> Artifact features depend on your Claude plan and may change over time. If a capability isn't available to you, the app still works without it: see the table in [SETUP.md](SETUP.md#what-works-where).

### Option 2: in any web browser (quick look, no AI)

Open `index.html` in a browser, or use the repository's GitHub Pages site if it has one switched on. Everything works except reading invoices with Claude: you can add items by hand, sell, see reports and use the display. Data stays in that browser only, so use **Settings → Save a backup** regularly.

---

## Try invoice reading with the samples

The [`examples`](examples) folder has a made-up supplier invoice and freight bill to practise on:

| File | What to do with it |
|---|---|
| [`sample-invoice.png`](examples/sample-invoice.png) / [`.pdf`](examples/sample-invoice.pdf) | **Receive → Supplier invoice**: upload it and tap **Read invoice**. Five items come back. The ceramic mug matches the example shop's mug. |
| [`sample-freight-bill.png`](examples/sample-freight-bill.png) / [`.pdf`](examples/sample-freight-bill.pdf) | After adding that invoice: **Receive → Freight & clearing**, upload the bill, tap **Read bill**, then **Add to item costs**. |

Both companies are fictional.

---

## Make it yours with Claude

Because the whole app is one file, you can ask Claude to change it. Some prompts that work well in the chat where you published it:

- *"Add a payment method (cash, card, mobile money) to each sale and show totals by method in Reports."*
- *"Add a barcode field to items and let me search by scanning with my phone camera."*
- *"Change the accent colour to my brand green, #1b8a5a."*
- *"Add categories to items and a filter for them on the Stock and Display tabs."*
- *"Let staff record sales but not change prices or delete items."*

Ask Claude to republish the same artifact so your saved stock and sales stay put.

---

## How your data is handled

- **Inside Claude:** stock, sales, invoices and settings are stored with the artifact on your Claude account. The artifact is private to you until you share it. Item photos are stored with the artifact too.
- **In a browser:** everything is saved in that browser's local storage on that device only. Clearing site data removes it.
- **Invoice reading:** the invoice image is sent to Claude to be read. Nothing is sent anywhere else.
- **Backups:** **Save a backup** gives you one JSON file with items, sales, invoices, freight and settings (not photos). **Restore a backup** loads it into any copy of Stockroom.

## Good to know

- Claude reads invoices well, but always check the list before adding it to stock, especially quantities on case or pack lines.
- Add freight before you sell the goods if you can. Sales already recorded keep the cost they were sold at.
- One person recording sales at a time is the safest setup. Two phones recording the same item in the same second could miss one update.
- Exchange rates aren't fetched automatically. Use the rate you actually pay.

## Files

```
index.html              the whole app
SETUP.md                step-by-step setup and capability details
examples/               sample invoice and freight bill (PNG and PDF)
docs/hero.jpg           banner image
docs/screenshots/       app screenshots, light and dark
tools/                  scripts that regenerate the screenshots
```

## Contributing

Issues and pull requests are welcome, especially from people running real shops. If you change the interface, regenerate the screenshots with the scripts in [`tools/`](tools) (see the comment at the top of `tools/screenshots.js`).

## Licence

[MIT](LICENSE). Use it, change it, sell with it.

<sub>Stockroom is an independent project and isn't made or endorsed by Anthropic. Claude is a product of Anthropic.</sub>
