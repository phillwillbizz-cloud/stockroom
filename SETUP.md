# Setting up Stockroom in Claude

## 1. Publish the app

1. Download [`index.html`](index.html).
2. In a new Claude chat (web, desktop or mobile app), attach the file and send:

   > Publish the attached index.html as an artifact, exactly as it is. Give it these capabilities: db, sample (with images), user, assets and downloads.

3. Claude publishes it and shows a card. Open it.

The artifact is private to you. Nobody else can open the link until you share it from the artifact's Share menu.

## 2. What each capability is for

| Capability | Used for | Without it |
|---|---|---|
| `db` | Saving items, sales, invoices and settings to your Claude account | Data is kept in that browser only |
| `sample` (with images) | Claude reading invoices and freight bills | Add items by hand or type freight totals |
| `user` | Knowing whether the viewer can change the stock list (owner vs view-only) | Everyone who can open it is treated the same |
| `assets` | Storing item photos for the Display tab | Photos can't be added inside Claude |
| `downloads` | **Save a backup** inside Claude | Use **Copy stock / sales as CSV** instead |

### What works where

| Feature | Inside Claude | In a browser (file or GitHub Pages) |
|---|:---:|:---:|
| Stock, selling, undo | ✅ | ✅ |
| Reports and best sellers | ✅ | ✅ |
| Display and customer view | ✅ | ✅ |
| Item photos | ✅ (saved to your account) | ✅ (this browser only) |
| Read invoices and freight bills with Claude | ✅ | ❌ (type them in) |
| Same data on phone and computer | ✅ | ❌ |
| Backup and restore | ✅ | ✅ |

## 3. First-time settings

Open **Settings**:

- **Default markup %**: the markup most items use. 40% is the starting value.
- **Round selling price up to**: for example 5, so $13.44 becomes $15.
- **Supplier invoices are usually in** and **Exchange rate**: if you buy in US dollars but sell in your own currency, pick US dollars and enter the rate you actually pay. If you sell in US dollars, leave it on *Shop currency* and the rate at 1.
- **Shop name**, **logo** and **currency symbol** (for example `$`, `G$`, `TT$`, `J$`, `£`, `€`).
- **Low stock alert at**: items at or below this number show as low.

## 4. Put it on your phone's home screen

**iPhone:** open the artifact link in Safari, sign in to Claude if asked, tap **Share → Add to Home Screen**. The home-screen icon may show the Claude logo; your logo appears inside the app.

**Android:** open the link in Chrome, tap **⋮ → Add to Home screen**.

Or simply open it from your artifacts in the Claude app.

## 5. Showing customers (iPhone tip)

Before handing your phone to a customer on the **Display → Customer view** screen, turn on **Guided Access** (Settings → Accessibility → Guided Access) and triple-click the side button. The phone stays on that screen until you unlock it with your passcode.

## 6. Daily routine

1. **Goods arrive:** Receive → upload the supplier invoice → check → **Add to stock**.
2. **Freight bill arrives:** Receive → Freight & clearing → upload → tick invoices → **Add to item costs**.
3. **Selling:** Stock → tick **Sold** → quantity → **Record sale**.
4. **End of week:** Reports → check best sellers and low stock. Settings → **Save a backup**.

## Troubleshooting

| Problem | Fix |
|---|---|
| "Reading invoices needs Claude" | You've opened the file in a plain browser. Publish it in Claude (step 1). |
| "Claude wasn't allowed for this page" | You declined the permission. Reload the artifact and allow it when asked, or check the artifact's Permissions menu. |
| Invoice lines look wrong | Retake the photo flat and in good light, or upload the PDF. Fix lines on the check screen before adding. |
| A freight bill can't find my invoice | Only invoices received through Stockroom can take freight. Add the invoice first. |
| Photos don't show after restoring a backup | Backups don't include photos. Add them again from the Display tab. |
