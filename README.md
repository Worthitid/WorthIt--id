# WorthIt!
**Kenali Nilainya. Pilih dengan Bijak. / Know the Value. Choose Wisely.**

Sistem analisis perbandingan harga produk dan efisiensi pembelian berbasis web (MVP akademik, Kelompok 3).
Web-based product price comparison and purchasing efficiency analysis system.

WorthIt! helps shoppers see which offer really gives the best value. It compares prices, discounts, promotions, pack sizes and a shopping budget, and shows every calculation.

## What is new in version 2
- **Dashboard + one page per analysis.** The dashboard lists five analyses; each opens on its own page (`#/single`, `#/multi`, `#/bundle`, `#/compare`, `#/bulk`) with a *Back to Dashboard* link. Browser Back / Forward and deep links work.
- **Bilingual interface.** Bahasa Indonesia is the default, English is the alternative. The ID / EN switcher is in the header of every page, the choice is saved in `localStorage`, and switching never erases inputs or results.
- **Shared budget.** One budget component is available on the dashboard and on every analysis page. Changing it re-evaluates every analysis that already has a result.
- All calculation functions and formulas are unchanged.

## Brand logo
The header shows `assets/images/worthit-logo.svg` (the supplied file, unchanged) at 40 px high on tablets and desktops and 32 px on phones, always with its original proportions. See `docs/TECHNICAL.md`, section 2d.

## Features
- Global budget in IDR: *Within Budget* / *Exceeds Budget*, total cost, remaining budget, budget excess (shown separately, never as a negative balance) and budget utilization.
- Five analyses: Single Discount, Multi-Quantity Promotion, Bundle, Competitor Comparison, Bulk Purchase.
- Four separate answers in the comparison: lowest selling price, lowest unit price, highest savings, best affordable option.
- "What can my budget buy?" tables (simple arithmetic only), "Show the math" panel, validation, example data, reset.
- Responsive: phone, tablet, laptop, desktop.

## Tech stack
HTML5, CSS3 and vanilla JavaScript (as in the Project Charter). No framework, no build step, no backend, no database. Fonts load from Google Fonts with a system-font fallback.

## Folder structure
```
WorthIt/
├── index.html        page shell: header, dashboard, shared budget, footer
├── style.css         design system and styles
├── script.js         Part 0 translations (ID + EN) · Part 1 calculation engine · Part 2 routing, pages, language switching
├── assets/
│   ├── icons/favicon.svg
│   └── images/worthit-logo.svg   official brand logo, used exactly as supplied
├── tests/
│   ├── test-calc.js  calculation tests (Node)
│   ├── test-i18n.js  NEW  translation completeness test (Node)
│   ├── test-ui.js    browser tests (Playwright)  [updated]
│   └── shots/        screenshots
├── docs/
│   ├── TECHNICAL.md  architecture, navigation, bilingual system, formulas
│   ├── TESTING.md    test scenarios and real results
│   └── CHANGES.md    NEW  list of modified/added files for version 2
└── README.md
```

## Run locally
Open `index.html` in a browser. No installation is needed. Optional: `python3 -m http.server 8000`, then open http://localhost:8000.

## Run the tests
```
node tests/test-calc.js                              # calculations
node tests/test-i18n.js                              # translations
NODE_PATH=$(npm root -g) node tests/test-ui.js       # browser (needs Playwright + Chromium)
```

## Deploy (VibeHost or any static host)
Upload **every file and folder** from the ZIP, keeping `index.html`, `script.js` and `style.css` together at the site root. Nothing else is needed:
- No build command, no server code, no environment variables.
- Navigation uses the URL hash (`#/single`), so the host does **not** need any rewrite or "single page app" setting, and refreshing or sharing a page link works.
- All file paths are relative, so it also works from a sub-folder (e.g. GitHub Pages project sites).
- The page loads `script.js?v=2.2` and `style.css?v=2.2`. The version in the address makes browsers fetch the new files instead of an old cached copy. When you publish a new version, change `2.2` in `index.html`.
- If the app cannot start (for example a file was not uploaded), a red notice appears at the bottom of the page explaining what to do, instead of buttons that do nothing.
- After uploading a new version, reload the page with a hard refresh (on Android Chrome: menu → Settings → Privacy → clear cache, or open the page in an incognito tab).

## Known limitations
See `docs/TECHNICAL.md`. In short: manual data entry only; the budget and inputs are not stored after a page refresh (only the language is); the user evaluation (50 respondents) has not been run.
