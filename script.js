/* ==========================================================
   WorthIt! – script.js
   Part 0: translations (Bahasa Indonesia + English) – the one place that holds every visible text
   Part 1: calculation engine (pure functions, no DOM; testable in Node)
   Part 2: user interface – dashboard, routed pages, bilingual UI (browser only; texts come from i18n.js)
   ========================================================== */
/* ==========================================================
   PART 0 – TRANSLATIONS  (centralized translation system)
   Every visible string lives here as  key: [Bahasa Indonesia, English].
   Bahasa Indonesia is the default language. The choice is saved in localStorage.
   Placeholders look like {name}; plural forms use key.one / key.other with a "count" parameter.
   ========================================================== */
(function (root) {
  'use strict';

  const T = {
    /* ---------- shell / navigation ---------- */
    'skip': ['Lewati ke kolom anggaran', 'Skip to the budget field'],
    'nav.main': ['Navigasi utama', 'Main navigation'],
    'nav.dashboard': ['Dasbor', 'Dashboard'],
    'nav.analyses': ['Analisis', 'Analyses'],
    'nav.how': ['Cara Kerja', 'How It Works'],
    'nav.about': ['Tentang', 'About'],
    'nav.menu': ['Buka menu', 'Open menu'],
    'lang.label': ['Bahasa', 'Language'],
    'lang.id': ['Bahasa Indonesia', 'Bahasa Indonesia'],
    'lang.en': ['English', 'English'],
    'brand.tag': ['Kenali Nilainya. Pilih dengan Bijak.', 'Know the Value. Choose Wisely.'],
    'back': ['Kembali ke Dasbor', 'Back to Dashboard'],
    'other.analyses': ['Analisis lainnya:', 'Other analyses:'],
    'title.dashboard': ['WorthIt! – Kenali Nilainya. Pilih dengan Bijak.', 'WorthIt! – Know the Value. Choose Wisely.'],
    'title.page': ['WorthIt! – {page}', 'WorthIt! – {page}'],

    /* ---------- hero ---------- */
    'hero.eyebrow': ['Perbandingan harga & efisiensi belanja', 'Price comparison & purchasing efficiency'],
    'hero.lead': ['Bandingkan harga, analisis promo, dan temukan produk yang memberi nilai terbaik untuk uang Anda.', 'Compare prices, analyze promotions, and discover which products offer the best value for your money.'],
    'hero.cta': ['Mulai Membandingkan', 'Start Comparing'],
    'hero.card.title': ['Mana yang lebih hemat?', 'Which is the better deal?'],
    'hero.card.a': ['Merek A · 250 g', 'Brand A · 250 g'],
    'hero.card.b': ['Merek B · 400 g', 'Brand B · 400 g'],
    'hero.card.best': ['★ Nilai terbaik', '★ Best value'],
    'hero.card.note': ['Merek B hanya <b>Rp50</b> per gram vs <b>Rp60</b>.', 'Brand B costs <b>Rp50</b> per gram vs <b>Rp60</b>.'],

    /* ---------- budget ---------- */
    'budget.title': ['Atur anggaran belanja Anda', 'Set your shopping budget'],
    'budget.desc': ['Anggaran berlaku untuk semua analisis dan menentukan opsi mana yang terjangkau.', 'Your budget applies to every analysis. It decides which options you can actually afford.'],
    'budget.label': ['Anggaran Tersedia', 'Available Budget'],
    'budget.help': ['Masukkan jumlah dalam Rupiah yang bisa Anda belanjakan, misalnya 100.000.', 'Enter the amount in Rupiah you can spend, for example 100.000.'],
    'budget.set': ['Atur anggaran', 'Set budget'],
    'budget.update': ['Perbarui anggaran', 'Update budget'],
    'budget.state.set': ['Anggaran aktif: {m_b}', 'Active budget: {m_b}'],
    'budget.state.none': ['Anggaran belum diatur', 'Budget not set yet'],
    'berr.empty': ['Silakan masukkan anggaran Anda.', 'Please enter your available budget.'],
    'berr.format': ['Gunakan angka saja, misalnya 100.000.', 'Use numbers only, for example 100.000.'],
    'berr.zero': ['Anggaran harus lebih dari Rp0.', 'Budget must be more than Rp0.'],
    'berr.needed': ['Atur anggaran Anda terlebih dahulu sebelum menghitung.', 'Set your budget first before calculating.'],

    /* ---------- dashboard ---------- */
    'dash.title': ['Pilih jenis analisis', 'Choose an analysis'],
    'dash.sub': ['Setiap analisis punya halaman sendiri dengan formulir yang sesuai.', 'Each analysis has its own page with a matching form.'],
    'card.open': ['Buka analisis', 'Open analysis'],

    'scn.A.title': ['Diskon Produk Tunggal', 'Single Discount'],
    'scn.A.page': ['Analisis Diskon Produk Tunggal', 'Single Discount Analysis'],
    'scn.A.desc': ['Satu produk dengan harga diskon', 'One product on sale'],
    'scn.A.intro': ['Analisis satu produk yang dijual dengan diskon.', 'Analyze one product sold at a discount.'],
    'scn.A.tip': ['Masukkan harga asli dan harga diskon atau persentase diskonnya.', 'Enter the original price and either the sale price or the discount percentage.'],
    'scn.A.example': ['Harga asli Rp20.000, sekarang Rp15.000 → Anda hemat Rp5.000 (25%).', 'Original Rp20.000, now Rp15.000 → you save Rp5.000 (25%).'],
    'scn.B.title': ['Promo Multi-Kuantitas', 'Multi-Quantity Promotion'],
    'scn.B.page': ['Analisis Promo Multi-Kuantitas', 'Multi-Quantity Promotion Analysis'],
    'scn.B.desc': ['Beli 2 atau 3 dengan harga spesial', 'Buy 2 or 3 for a special price'],
    'scn.B.intro': ['Analisis promo "beli N dengan total harga spesial".', 'Analyze "buy N for a special total price" promotions.'],
    'scn.B.tip': ['Promo dibandingkan dengan membeli jumlah item yang sama pada harga normal.', 'The promo is compared against buying the same number of items at the normal price.'],
    'scn.B.example': ['Harga normal Rp20.000 per buah. Beli 2 seharga Rp30.000 → hemat Rp10.000 (25%), Rp15.000 per item.', 'Normal Rp20.000 each. Buy 2 for Rp30.000 → you save Rp10.000 (25%), Rp15.000 per item.'],
    'scn.C.title': ['Analisis Bundling', 'Bundle Analysis'],
    'scn.C.page': ['Analisis Bundling Produk', 'Product Bundle Analysis'],
    'scn.C.desc': ['Beberapa produk dalam satu paket', 'Different products in one package'],
    'scn.C.intro': ['Analisis produk berbeda yang dijual bersama dalam satu paket promo.', 'Analyze different products sold together in one promotional package.'],
    'scn.C.tip': ['Tambahkan setiap produk dalam bundel beserta harga normalnya. WorthIt! membandingkan harga paket dengan membeli satuan.', 'Add every product in the bundle with its normal price. WorthIt! compares the package price with buying them separately.'],
    'scn.C.example': ['A Rp20.000 + B Rp15.000 + C Rp10.000 = Rp45.000. Harga paket Rp35.000 → hemat Rp10.000.', 'A Rp20.000 + B Rp15.000 + C Rp10.000 = Rp45.000. Package Rp35.000 → you save Rp10.000.'],
    'scn.D.title': ['Perbandingan Produk Pesaing', 'Competitor Comparison'],
    'scn.D.page': ['Perbandingan Produk Pesaing', 'Competitor Product Comparison'],
    'scn.D.desc': ['Produk sejenis, merek berbeda', 'Similar products, different brands'],
    'scn.D.intro': ['Bandingkan produk sejenis berdasarkan harga per gram, ml, atau buah, bukan hanya harga label.', 'Compare similar products by price per gram, ml or piece, not just by sticker price.'],
    'scn.D.tip': ['Gunakan jenis satuan yang sama untuk semua produk (semua berat, semua volume, atau semua buah).', 'Use the same type of unit for every product (all weight, all volume, or all pieces).'],
    'scn.D.example': ['Merek A 250 g seharga Rp15.000 vs Merek B 400 g seharga Rp20.000 → B lebih murah per gram.', 'Brand A 250 g at Rp15.000 vs Brand B 400 g at Rp20.000 → B is cheaper per gram.'],
    'scn.E.title': ['Pembelian Grosir', 'Bulk Purchase'],
    'scn.E.page': ['Analisis Pembelian Grosir / Kemasan', 'Bulk Purchase Analysis'],
    'scn.E.desc': ['Karton, multipak, paket besar', 'Cartons, multipacks, packages'],
    'scn.E.intro': ['Analisis produk yang dijual dalam kemasan besar, karton, atau multipak.', 'Analyze products sold in larger packs, cartons or multipacks.'],
    'scn.E.tip': ['Masukkan harga kemasan dan jumlah isinya. Tambahkan ukuran per item untuk melihat juga harga per gram atau ml.', 'Enter the package price and how many items it contains. Add the size of one item to also see the price per gram or ml.'],
    'scn.E.example': ['Satu karton berisi 24 botol seharga Rp120.000 → Rp5.000 per botol.', 'A carton of 24 bottles for Rp120.000 → Rp5.000 per bottle.'],

    /* ---------- how it works / about / footer ---------- */
    'how.title': ['Cara Kerja', 'How It Works'],
    'how.1.t': ['Atur anggaran belanja Anda', 'Set your shopping budget'],
    'how.1.d': ['Beri tahu WorthIt! berapa yang bisa Anda belanjakan. Setiap hasil diperiksa terhadap jumlah ini.', 'Tell WorthIt! how much you can spend. Every result is checked against this amount.'],
    'how.2.t': ['Masukkan informasi produk dan pilih jenis promo', 'Enter product information and select a promotion type'],
    'how.2.d': ['Pilih diskon, beli banyak, bundel, perbandingan merek, atau pembelian grosir, lalu isi harganya.', 'Choose a discount, multi-buy, bundle, brand comparison or bulk pack, then type in the prices.'],
    'how.3.t': ['Analisis hasil dan pilih opsi paling hemat', 'Analyze results and choose the most economical option'],
    'how.3.d': ['Lihat penghematan, harga per satuan, dan apa yang masuk anggaran Anda, lengkap dengan perhitungannya.', 'See savings, price per unit and what fits your budget, with every calculation shown.'],
    'about.title': ['Tentang WorthIt!', 'About WorthIt!'],
    'about.purpose.t': ['Tujuan', 'Purpose'],
    'about.purpose.d': ['Pembeli sering sulit menentukan produk mana yang benar-benar lebih murah ketika harga, ukuran, diskon, dan promo berbeda-beda. WorthIt! mengubah angka-angka itu menjadi jawaban yang jelas.', 'Shoppers often cannot tell which product is truly cheaper when prices, sizes, discounts and promotions all differ. WorthIt! turns those numbers into a clear answer.'],
    'about.obj.t': ['Sasaran', 'Objectives'],
    'about.obj.1': ['Membandingkan produk berdasarkan nilai ekonomi sebenarnya', 'Compare products by actual economic value'],
    'about.obj.2': ['Menghitung harga efektif setelah diskon dan promo', 'Calculate effective prices after discounts and promos'],
    'about.obj.3': ['Menilai opsi terhadap anggaran yang tersedia', 'Evaluate options against an available budget'],
    'about.obj.4': ['Mengurangi waktu untuk perhitungan manual', 'Cut the time spent on manual calculations'],
    'about.ben.t': ['Manfaat bagi konsumen', 'Consumer benefits'],
    'about.ben.1': ['Tahu persis berapa yang Anda hemat', 'Know exactly how much you save'],
    'about.ben.2': ['Hindari membayar lebih per gram atau per item', 'Avoid paying more per gram or per item'],
    'about.ben.3': ['Tetap dalam anggaran dengan percaya diri', 'Stay within budget with confidence'],
    'about.ben.4': ['Tanpa akun, tanpa instalasi, langsung di browser', 'No account, no installation, works in your browser'],
    'about.note': ['Hasil bergantung pada harga dan detail promo yang Anda masukkan. WorthIt! tidak mengumpulkan data toko.', 'Results depend on the prices and promotion details you enter. WorthIt! does not collect store data.'],
    'footer.desc': ['Sistem analisis perbandingan harga produk dan efisiensi pembelian berbasis web. Proyek MVP akademik Kelompok 3.', 'A web-based product price comparison and purchasing efficiency analysis system. Academic MVP project by Group 3.'],

    /* ---------- analysis page chrome ---------- */
    'form.title': ['Masukkan data produk', 'Enter product details'],
    'res.title': ['Hasil', 'Results'],
    'res.sub': ['Bandingkan angkanya dan tinjau rekomendasi.', 'Compare the numbers and review the recommendation.'],
    'res.empty.t': ['Belum ada hasil.', 'No results yet.'],
    'res.empty.d': ['Atur anggaran, isi data produk, lalu tekan <em>Hitung</em>.', 'Set your budget, enter product data and press <em>Calculate</em>.'],
    'btn.calc': ['Hitung', 'Calculate'],
    'btn.calcing': ['Menghitung', 'Calculating'],
    'btn.example': ['Isi contoh', 'Fill example'],
    'btn.reset': ['Atur ulang', 'Reset'],
    'tip.title': ['Tips cepat', 'Quick tip'],
    'tip.example': ['Contoh:', 'Example:'],
    'err.fix.one': ['Mohon perbaiki ini:', 'Please fix this:'],
    'err.fix.many': ['Mohon perbaiki ini:', 'Please fix these:'],
    'optional': ['(opsional)', '(optional)'],
    'aria.dec': ['Kurangi', 'Decrease'],
    'aria.inc': ['Tambah', 'Increase'],
    'aria.unit': ['Satuan', 'Unit'],
    'unit.weight': ['Berat', 'Weight'],
    'unit.volume': ['Volume', 'Volume'],
    'unit.count': ['Jumlah', 'Count'],
    'fam.weight': ['berat (g, kg)', 'weight (g, kg)'],
    'fam.volume': ['volume (ml, L)', 'volume (ml, L)'],
    'fam.count': ['jumlah (pcs)', 'count (pcs)'],
    'this.product': ['Produk ini', 'This product'],
    'row.product': ['Produk {n}', 'Product {n}'],
    'row.remove': ['Hapus', 'Remove'],
    'row.add': ['+ Tambah produk lain', '+ Add another product'],

    /* ---------- form fields ---------- */
    'f.name': ['Nama produk', 'Product name'],
    'f.brand': ['Merek / nama produk', 'Brand / product name'],
    'ph.A': ['mis. Mi instan', 'e.g. Instant noodles'],
    'ph.B': ['mis. Sampo sachet', 'e.g. Shampoo sachet'],
    'ph.C': ['mis. Sampo', 'e.g. Shampoo'],
    'ph.D': ['mis. Merek A', 'e.g. Brand A'],
    'ph.E': ['mis. Karton air mineral', 'e.g. Mineral water carton'],
    'ph.size': ['mis. 250', 'e.g. 250'],
    'f.original': ['Harga asli', 'Original price'],
    'f.original.h': ['Harga normal sebelum diskon.', 'The normal price before the discount.'],
    'f.mode': ['Bagaimana diskon diberikan?', 'How is the discount given?'],
    'mode.price': ['Harga diskon', 'Discounted price'],
    'mode.percent': ['Persentase diskon', 'Percentage off'],
    'f.discounted': ['Harga diskon', 'Discounted price'],
    'f.discounted.h': ['Harga yang Anda bayar sekarang.', 'The price you pay now.'],
    'f.discounted.h2': ['Kosongkan jika tidak ada diskon.', 'Leave blank if not on sale.'],
    'f.percent': ['Persentase diskon (%)', 'Discount percentage (%)'],
    'f.percent.h': ['Antara 0 dan 100.', 'Between 0 and 100.'],
    'f.qty': ['Jumlah yang dibeli', 'Quantity to buy'],
    'f.normalPrice': ['Harga normal per item', 'Normal price per item'],
    'f.promoQty': ['Promo: beli berapa item?', 'Promo: buy how many items?'],
    'f.promoQty.h': ['mis. 2 atau 3', 'e.g. 2 or 3'],
    'f.promoTotal': ['Total harga promo', 'Promo total price'],
    'f.promoTotal.h': ['Harga untuk semua item tersebut sekaligus.', 'Price for all of those items together.'],
    'f.packs': ['Jumlah paket promo yang dibeli', 'Number of promo packs to buy'],
    'f.packs.h': ['Satu paket = jumlah item promo di atas.', 'One pack = the promo quantity above.'],
    'f.price': ['Harga normal', 'Normal price'],
    'f.sizeRow': ['Ukuran per produk', 'Size per product'],
    'f.sizeRow.h': ['Isi hanya jika ingin melihat harga per gram, ml, atau buah untuk produk ini.', 'Only if you want a price per gram, ml or piece for this product.'],
    'f.packagePrice': ['Harga paket promo', 'Promotional package price'],
    'f.packagePrice.h': ['Harga untuk seluruh bundel.', 'The price for the whole bundle.'],
    'f.size': ['Ukuran atau jumlah', 'Size or amount'],
    'f.pkgE': ['Harga kemasan', 'Package price'],
    'f.pkgE.h': ['Harga satu karton, multipak, atau paket.', 'Price of one carton, multipack or package.'],
    'f.itemsPerPack': ['Jumlah item dalam satu kemasan', 'Number of items inside one package'],
    'f.itemSize': ['Berat atau volume per item', 'Weight or volume per item'],
    'f.itemSize.h': ['Isi untuk melihat juga harga per gram atau ml.', 'Fill in to also see the price per gram or ml.'],
    'f.packsE': ['Jumlah kemasan yang dibeli', 'Number of packages to buy'],

    /* ---------- example data ---------- */
    'ex.A.name': ['Mi instan', 'Instant noodles'],
    'ex.B.name': ['Sampo', 'Shampoo'],
    'ex.C.1': ['Produk A', 'Product A'],
    'ex.C.2': ['Produk B', 'Product B'],
    'ex.C.3': ['Produk C', 'Product C'],
    'ex.D.1': ['Merek A', 'Brand A'],
    'ex.D.2': ['Merek B', 'Brand B'],
    'ex.E.name': ['Karton air mineral', 'Mineral water carton'],

    /* ---------- validation: engine errors ---------- */
    'err.numbers': ['Gunakan angka saja.', 'Use numbers only.'],
    'err.whole': ['Gunakan bilangan bulat.', 'Use a whole number.'],
    'err.budget': ['Atur anggaran yang valid (lebih dari Rp0) terlebih dahulu.', 'Set a valid budget (more than Rp0) first.'],
    'err.original': ['Masukkan harga asli (lebih dari Rp0).', 'Enter the original price (more than Rp0).'],
    'err.qty': ['Jumlah harus bilangan bulat, minimal 1.', 'Quantity must be a whole number, 1 or more.'],
    'err.percent': ['Diskon harus lebih dari 0% dan kurang dari 100%.', 'Discount must be more than 0% and less than 100%.'],
    'err.discounted.req': ['Masukkan harga diskon (lebih dari Rp0).', 'Enter the discounted price (more than Rp0).'],
    'err.discounted.lt': ['Harga diskon harus lebih rendah dari harga asli.', 'The discounted price must be lower than the original price.'],
    'err.percent.small': ['Diskon ini terlalu kecil untuk mengubah harga. Masukkan diskon yang lebih besar.', 'This discount is too small to change the price. Enter a larger discount.'],
    'err.normalPrice': ['Masukkan harga normal per item (lebih dari Rp0).', 'Enter the normal price per item (more than Rp0).'],
    'err.promoQty': ['Promo multi-beli membutuhkan minimal 2 item.', 'A multi-buy promo needs at least 2 items.'],
    'err.promoTotal': ['Masukkan total harga promo (lebih dari Rp0).', 'Enter the promotional total price (more than Rp0).'],
    'err.packsPromo': ['Jumlah paket promo harus bilangan bulat, minimal 1.', 'Number of promo packs must be a whole number, 1 or more.'],
    'err.promo.higher': ['Total promo ({m_promo}) lebih tinggi dari total normal ({m_normal}). Itu bukan penghematan.', 'The promo total ({m_promo}) is higher than the normal total ({m_normal}). That is not a saving.'],
    'w.promo.same': ['Promo ini berharga sama dengan membeli pada harga normal, jadi tidak ada penghematan.', 'This promo costs the same as buying at the normal price, so there are no savings.'],
    'err.bundle.min': ['Bundel membutuhkan minimal 2 produk.', 'A bundle needs at least 2 products.'],
    'err.price': ['Masukkan harga normal (lebih dari Rp0).', 'Enter the normal price (more than Rp0).'],
    'err.size.pos': ['Ukuran harus lebih dari 0.', 'Size must be more than 0.'],
    'err.packagePrice': ['Masukkan harga paket promo (lebih dari Rp0).', 'Enter the promotional package price (more than Rp0).'],
    'err.package.higher': ['Harga paket ({m_pkg}) lebih tinggi dari harga normal gabungan ({m_normal}). Itu bukan penghematan.', 'The package price ({m_pkg}) is higher than the combined normal price ({m_normal}). That is not a saving.'],
    'w.bundle.same': ['Paket berharga sama dengan membeli tiap produk terpisah, jadi tidak ada penghematan.', 'The package costs the same as buying each product separately, so there are no savings.'],
    'err.compare.min': ['Masukkan minimal 2 produk untuk dibandingkan.', 'Enter at least 2 products to compare.'],
    'err.size.req': ['Masukkan ukuran atau jumlah (lebih dari 0).', 'Enter the size or amount (more than 0).'],
    'err.unit.req': ['Pilih satuan.', 'Choose a unit.'],
    'err.discounted.pos': ['Harga diskon harus lebih dari Rp0, atau kosongkan.', 'Discounted price must be more than Rp0, or leave it blank.'],
    'err.discounted.gt': ['Harga diskon tidak boleh lebih tinggi dari harga asli.', 'The discounted price cannot be higher than the original price.'],
    'err.units.mismatch': ['Tidak dapat membandingkan {f_a} dengan {f_b}. Gunakan jenis satuan yang sama untuk semua produk.', 'Cannot compare {f_a} with {f_b}. Use the same type of unit for every product.'],
    'err.packagePriceE': ['Masukkan harga kemasan (lebih dari Rp0).', 'Enter the package price (more than Rp0).'],
    'err.itemsPerPack': ['Jumlah item per kemasan harus bilangan bulat, minimal 1.', 'Items per package must be a whole number, 1 or more.'],
    'err.packsE': ['Jumlah kemasan harus bilangan bulat, minimal 1.', 'Number of packages must be a whole number, 1 or more.'],
    'err.itemSize.pos': ['Ukuran per item harus lebih dari 0, atau kosongkan.', 'Size per item must be more than 0, or leave it blank.'],
    'err.itemUnit': ['Pilih satuan untuk ukuran per item.', 'Choose a unit for the size per item.'],

    /* ---------- calculation steps ("Show the math") ---------- */
    'steps.title': ['Tampilkan perhitungan', 'Show the math'],
    's.a.disc': ['Harga diskon = {m_orig} × (1 − {n_pct} ÷ 100) = {m_disc} (dibulatkan ke Rupiah penuh)', 'Discounted price = {m_orig} × (1 − {n_pct} ÷ 100) = {m_disc} (rounded to whole Rupiah)'],
    's.a.save': ['Hemat per item = {m_orig} − {m_disc} = {m_save}', 'Savings per item = {m_orig} − {m_disc} = {m_save}'],
    's.a.pct': ['Persentase hemat = {m_save} ÷ {m_orig} × 100 = {p_pct}', 'Savings percentage = {m_save} ÷ {m_orig} × 100 = {p_pct}'],
    's.a.normal': ['Total normal = {m_orig} × {qty} = {m_total}', 'Normal total = {m_orig} × {qty} = {m_total}'],
    's.a.total': ['Total biaya pembelian = {m_disc} × {qty} = {m_total}', 'Total purchase cost = {m_disc} × {qty} = {m_total}'],
    's.a.tsave': ['Total hemat = {m_normal} − {m_total} = {m_save}', 'Total savings = {m_normal} − {m_total} = {m_save}'],
    's.bud.rem': ['Sisa anggaran = {m_budget} − {m_total} = {m_rem}', 'Remaining budget = {m_budget} − {m_total} = {m_rem}'],
    's.bud.exc': ['Kelebihan anggaran = {m_total} − {m_budget} = {m_exc} (melebihi anggaran)', 'Budget excess = {m_total} − {m_budget} = {m_exc} (over budget)'],
    's.bud.util': ['Penggunaan anggaran = {m_total} ÷ {m_budget} × 100 = {p_util}', 'Budget utilization = {m_total} ÷ {m_budget} × 100 = {p_util}'],
    's.m.normal': ['Total normal = {m_price} × {items} item = {m_total}', 'Normal total = {m_price} × {items} items = {m_total}'],
    's.m.promo': ['Total promo = {m_price} × {packs} paket = {m_total}', 'Promotional total = {m_price} × {packs} pack(s) = {m_total}'],
    's.m.save': ['Penghematan promo = {m_normal} − {m_promo} = {m_save}', 'Promotional savings = {m_normal} − {m_promo} = {m_save}'],
    's.m.pct': ['Persentase hemat = {m_save} ÷ {m_normal} × 100 = {p_pct}', 'Savings percentage = {m_save} ÷ {m_normal} × 100 = {p_pct}'],
    's.m.unit': ['Harga efektif per item = {m_total} ÷ {items} = {s_unit}', 'Effective price per item = {m_total} ÷ {items} = {s_unit}'],
    's.c.normal': ['Harga normal gabungan = {l_list} = {m_total}', 'Normal combined price = {l_list} = {m_total}'],
    's.c.pkg': ['Harga paket promo = {m_pkg}', 'Promotional package price = {m_pkg}'],
    's.c.save': ['Total hemat = {m_normal} − {m_pkg} = {m_save}', 'Total savings = {m_normal} − {m_pkg} = {m_save}'],
    's.c.pct': ['Persentase hemat = {m_save} ÷ {m_normal} × 100 = {p_pct}', 'Savings percentage = {m_save} ÷ {m_normal} × 100 = {p_pct}'],
    's.d.eff.disc': ['{name}: harga efektif = {m_sell} (diskon dari {m_orig}, hemat {m_save} = {p_pct})', '{name}: effective price = {m_sell} (discounted from {m_orig}, saves {m_save} = {p_pct})'],
    's.d.eff.none': ['{name}: harga efektif = {m_sell} (tanpa diskon)', '{name}: effective price = {m_sell} (no discount)'],
    's.d.unit': ['{name}: harga per {base} = {m_sell} ÷ {n_size} {base} = {s_unit}', '{name}: price per {base} = {m_sell} ÷ {n_size} {base} = {s_unit}'],
    's.d.unit.per': ['{name}: harga per {base} = {m_sell} ÷ {n_size} {base} = {s_unit}, atau {s_per} per {per}', '{name}: price per {base} = {m_sell} ÷ {n_size} {base} = {s_unit}, or {s_per} per {per}'],
    's.d.total.in': ['{name}: total biaya = {m_sell} × {qty} = {m_total}; dalam anggaran', '{name}: total cost = {m_sell} × {qty} = {m_total}; within budget'],
    's.d.total.over': ['{name}: total biaya = {m_sell} × {qty} = {m_total}; melebihi anggaran sebesar {m_exc}', '{name}: total cost = {m_sell} × {qty} = {m_total}; exceeds budget by {m_exc}'],
    's.e.spend': ['Total pengeluaran = {m_price} × {packs} kemasan = {m_total}', 'Total spending = {m_price} × {packs} package(s) = {m_total}'],
    's.e.qty': ['Total kuantitas = {per} item × {packs} kemasan = {qty} item', 'Total quantity = {per} items × {packs} package(s) = {qty} items'],
    's.e.peritem': ['Harga efektif per item = {m_total} ÷ {qty} = {s_unit}', 'Effective price per item = {m_total} ÷ {qty} = {s_unit}'],
    's.e.amount': ['Total jumlah = {n_item} {base} × {qty} = {n_total} {base}', 'Total amount = {n_item} {base} × {qty} = {n_total} {base}'],
    's.e.perbase': ['Harga efektif per {base} = {m_total} ÷ {n_amount} = {s_unit}', 'Effective price per {base} = {m_total} ÷ {n_amount} = {s_unit}'],

    /* ---------- results: shared ---------- */
    'pill.ok': ['✔ Dalam Anggaran', '✔ Within Budget'],
    'pill.over': ['✖ Melebihi Anggaran', '✖ Exceeds Budget'],
    'bp.title': ['Status anggaran', 'Budget status'],
    'bp.total': ['Total biaya pembelian', 'Total purchase cost'],
    'bp.pkg': ['Harga paket', 'Package price'],
    'bp.spend': ['Total pengeluaran', 'Total spending'],
    'bp.budget': ['Anggaran tersedia', 'Available budget'],
    'bp.rem': ['Sisa anggaran', 'Remaining budget'],
    'bp.over': ['Melebihi anggaran sebesar', 'Over budget by'],
    'bp.util': ['Penggunaan anggaran', 'Budget utilization'],
    'bp.aria': ['Anggaran terpakai: {p_u}', 'Budget used: {p_u}'],
    'bp.text.ok': ['Anda akan memakai {p_u} dari anggaran.', 'You would use {p_u} of your budget.'],
    'bp.text.over': ['Pembelian ini {p_u} di atas anggaran Anda.', 'This purchase is {p_u} above your budget.'],
    'disclaimer': ['Hasil hanya berdasarkan angka yang Anda masukkan.', 'Results are based only on the numbers you entered.'],
    'left': ['sisa {m_r}', '{m_r} left'],
    'overby': ['lebih {m_e}', 'over by {m_e}'],
    'u.item.one': ['item', 'item'],
    'u.item.other': ['item', 'items'],
    'u.promopack.one': ['paket promo', 'promo pack'],
    'u.promopack.other': ['paket promo', 'promo packs'],
    'u.package.one': ['kemasan', 'package'],
    'u.package.other': ['kemasan', 'packages'],
    'v.over.title': ['Melebihi anggaran sebesar {m_exc}.', 'Exceeds budget by {m_exc}.'],
    'opt.title': ['Apa yang bisa dibeli anggaran saya?', 'What can my budget buy?'],
    'col.qty': ['Jumlah', 'Quantity'],
    'col.total': ['Total biaya', 'Total cost'],
    'col.save': ['Anda hemat', 'You save'],
    'col.budget': ['Anggaran', 'Budget'],
    'col.rem': ['Sisa', 'Remaining'],
    'col.items': ['Item', 'Items'],
    'col.product': ['Produk', 'Product'],

    /* ---------- results: A ---------- */
    'v.a.ok.title': ['Dalam anggaran. Anda hemat {m_save} ({p_pct}).', 'Within budget. You save {m_save} ({p_pct}).'],
    'v.a.ok.body': ['{name}: {qty} {unit} berharga {m_total} dari seharusnya {m_normal}. Sisa anggaran Anda {m_rem}.', '{name}: {qty} {unit} cost {m_total} instead of {m_normal}. You keep {m_rem} of your budget.'],
    'v.a.over.body': ['{qty} {unit} berharga {m_total} setelah diskon.', '{qty} {unit} cost {m_total} after the discount.'],
    'v.a.over.max': [' Anggaran Anda cukup untuk hingga {max} {unit}.', ' Your budget covers up to {max} {unit}.'],
    'v.a.over.none': [' Satu item pun melebihi anggaran Anda.', ' Even one item is above your budget.'],
    'stat.orig': ['Harga asli', 'Original price'],
    'stat.disc': ['Harga diskon (efektif)', 'Discounted (effective) price'],
    'stat.peritem': ['per item', 'per item'],
    'stat.savepu': ['Hemat per item', 'You save per item'],
    'stat.off': ['{p_pct} diskon', '{p_pct} off'],
    'stat.totalcost': ['Total biaya pembelian', 'Total purchase cost'],
    'opt.a.intro': ['Dengan {m_p} per item, anggaran Anda cukup untuk hingga <strong>{max}</strong> {unit}.', 'At {m_p} each, your budget covers up to <strong>{max}</strong> {unit}.'],

    /* ---------- results: B ---------- */
    'v.m.ok.save': ['Dalam anggaran. Promo menghemat {m_save} ({p_pct}).', 'Within budget. The promo saves you {m_save} ({p_pct}).'],
    'v.m.ok.nosave': ['Dalam anggaran, tetapi promo ini tidak menghemat uang.', 'Within budget, but this promo does not save money.'],
    'v.m.ok.body': ['{items} item berharga {m_total} ({s_unit} per item) dari seharusnya {m_normal}. Sisa anggaran: {m_rem}.', '{items} items cost {m_total} ({s_unit} each) instead of {m_normal}. Remaining budget: {m_rem}.'],
    'v.m.over.body': ['{packs} paket promo berharga {m_total}.', '{packs} promo pack(s) cost {m_total}.'],
    'v.m.over.max': [' Anggaran Anda cukup untuk hingga {max} paket promo.', ' Your budget covers up to {max} promo pack(s).'],
    'v.m.over.none': [' Satu paket promo pun melebihi anggaran Anda.', ' Even one promo pack is above your budget.'],
    'plan.title': ['Penggunaan terbaik anggaran Anda', 'Best use of your budget'],
    'plan.packs': ['Beli <strong>{n}</strong> paket promo', 'Buy <strong>{n}</strong> promo pack(s)'],
    'plan.nopack': ['Paket promo di atas anggaran, jadi beli item pada harga normal', 'The promo pack is above your budget, so buy items at the normal price'],
    'plan.extra': [' ditambah <strong>{n}</strong> item tambahan pada harga normal', ' plus <strong>{n}</strong> extra item(s) at the normal price'],
    'plan.result': [': <strong>{items}</strong> item seharga {m_spend}', ': <strong>{items}</strong> items for {m_spend}'],
    'plan.left': [' (sisa {m_left})', ' ({m_left} left over)'],
    'plan.gain': ['Itu {n} item lebih banyak dari {m} item yang bisa dibeli pada harga normal.', 'That is {n} more item(s) than the {m} you could buy at the normal price.'],
    'plan.nogain': ['Membeli hanya pada harga normal menghasilkan {n} item, jadi promo tidak menambah jumlah item.', 'Buying only at the normal price gives {n} items, so the promo does not add any items.'],
    'stat.normaltotal': ['Total normal', 'Normal total'],
    'stat.normaltotal.sub': ['{items} item × {m_price}', '{items} items × {m_price}'],
    'stat.promototal': ['Total promo', 'Promotional total'],
    'stat.packs': ['{packs} paket', '{packs} pack(s)'],
    'stat.tsave': ['Total hemat', 'Total savings'],
    'stat.effunit': ['Harga efektif per item', 'Effective price per item'],
    'stat.effunit.sub': ['normal: {m_price}', 'normal: {m_price}'],
    'opt.m.title': ['Paket promo dalam anggaran Anda', 'Promo packs within your budget'],
    'opt.m.intro': ['Setiap paket = {n} item seharga {m_promo}.', 'Each pack = {n} items for {m_promo}.'],
    'col.promopacks': ['Paket promo', 'Promo packs'],

    /* ---------- results: C ---------- */
    'v.c.ok.save': ['Dalam anggaran. Bundel menghemat {m_save} ({p_pct}).', 'Within budget. The bundle saves you {m_save} ({p_pct}).'],
    'v.c.ok.nosave': ['Dalam anggaran, tetapi bundel ini tidak menghemat uang.', 'Within budget, but the bundle does not save money.'],
    'v.c.ok.body': ['Paket berharga {m_pkg} dari {m_normal} jika {n} produk dibeli terpisah. Sisa anggaran: {m_rem}.', 'The package costs {m_pkg} instead of {m_normal} for {n} products bought separately. Remaining budget: {m_rem}.'],
    'v.c.over.body': ['Paket berharga {m_pkg}. Bundel bersifat semua-atau-tidak sama sekali, jadi butuh {m_exc} lebih banyak dari anggaran Anda.', 'The package costs {m_pkg}. A bundle is all-or-nothing, so it needs {m_exc} more than your budget.'],
    'stat.combined': ['Harga normal gabungan', 'Normal combined price'],
    'stat.nproducts': ['{n} produk', '{n} products'],
    'stat.pkg': ['Harga paket promo', 'Promotional package price'],
    'stat.spct': ['Persentase hemat', 'Savings percentage'],
    'tbl.bundle': ['Produk dalam bundel ini', 'Products in this bundle'],
    'col.normalprice': ['Harga normal', 'Normal price'],
    'col.share': ['Porsi dari total normal', 'Share of normal total'],
    'col.normalunit': ['Harga satuan normal', 'Normal unit price'],
    'tbl.bundle.note': ['Harga satuan hanya ditampilkan per produk. Produk berbeda tidak pernah digabung menjadi satu harga satuan.', 'Unit prices are shown per product only. Different products are never merged into one unit price.'],

    /* ---------- results: D ---------- */
    'join.and': [' dan ', ' and '],
    'v.d.best.one': ['Opsi terjangkau terbaik: {name}', 'Best affordable option: {name}'],
    'v.d.best.tie': ['Terjangkau terbaik: seri antara {h_names}', 'Best affordable: a tie between {h_names}'],
    'v.d.best.body.one': ['Memiliki harga per {base} terendah ({unit}) di antara opsi yang masuk anggaran Anda.', 'It has the lowest price per {base} ({unit}) among the options that fit your budget.'],
    'v.d.best.body.tie': ['Memiliki harga per {base} terendah ({unit}) di antara opsi yang masuk anggaran Anda.', 'They have the lowest price per {base} ({unit}) among the options that fit your budget.'],
    'v.d.best.tie1': [' Harga per {base} sama.', ' Prices per {base} are equal.'],
    'v.d.best.tie2': [' Harga per {base} sama, dan total biayanya juga sama.', ' Prices per {base} are equal, and total cost is also the same.'],
    'v.d.best.cheaper': [' Catatan: {h_names} lebih murah per {base} tetapi melebihi anggaran Anda.', ' Note: {h_names} is cheaper per {base} but exceeds your budget.'],
    'v.d.none.title': ['Tidak ada opsi yang masuk anggaran Anda.', 'No option fits your budget.'],
    'v.d.none.body': ['Yang terdekat adalah {name} seharga {m_total}, yaitu {m_short} di atas anggaran Anda sebesar {m_budget}.', 'The closest is {name} at {m_total}, which is {m_short} over your budget of {m_budget}.'],
    'v.d.equal': ['Semua produk memiliki harga per {base} yang sama, jadi tidak ada yang lebih hemat berdasarkan harga satuan.', 'All products have the same price per {base}, so none is more economical on unit price.'],
    'rec.title': ['Rekomendasi', 'Recommendation'],
    'rec.intro': ['Harga jual terendah belum tentu nilai terbaik, jadi setiap ukuran ditampilkan terpisah.', 'The lowest sticker price is not always the best value, so each measure is shown separately.'],
    'rec.lowprice': ['Harga jual terendah', 'Lowest selling price'],
    'rec.lowunit': ['Harga satuan terendah (paling hemat)', 'Lowest unit price (most economical)'],
    'rec.highsave': ['Penghematan nominal tertinggi', 'Highest nominal savings'],
    'rec.bestaff': ['Opsi terjangkau terbaik', 'Best affordable option'],
    'rec.perpack': ['{m_p} per kemasan', '{m_p} per package'],
    'rec.saves': ['Hemat {m_s}', 'Saves {m_s}'],
    'rec.tieall': ['Seri: semua produk', 'Tie: all products'],
    'rec.nonefit': ['Tidak ada yang masuk anggaran', 'None fits the budget'],
    'rec.nodisc': ['Tidak ada diskon yang dimasukkan', 'No discounts entered'],
    'badge.lowprice': ['Harga terendah', 'Lowest price'],
    'badge.lowunit': ['★ Harga satuan terendah', '★ Lowest unit price'],
    'badge.mostsave': ['Hemat terbanyak', 'Most savings'],
    'badge.bestaff': ['◆ Terjangkau terbaik', '◆ Best affordable'],
    'card.size': ['Ukuran', 'Size'],
    'card.orig': ['Harga asli', 'Original price'],
    'card.eff': ['Harga efektif', 'Effective price'],
    'card.save': ['Penghematan', 'Savings'],
    'card.nodisc': ['Tanpa diskon', 'No discount'],
    'card.perbase': ['Harga per {base}', 'Price per {base}'],
    'card.per100': ['Harga per {per}', 'Price per {per}'],
    'card.total': ['Total biaya (×{qty})', 'Total cost (×{qty})'],
    'card.rem': ['Sisa anggaran', 'Remaining budget'],
    'card.over': ['Melebihi anggaran sebesar', 'Over budget by'],
    'card.used': ['Anggaran terpakai', 'Budget used'],
    'cmp.title': ['Tabel perbandingan', 'Comparison table'],
    'cmp.equal': ['Harga satuan sama.', 'Unit prices are equal.'],
    'cmp.cheapest': ['Termurah per {base}: <strong>{h_names}</strong>, sekitar {p_pct} lebih murah dari yang termahal (selisih {s_diff} per {per}).', 'Cheapest per {base}: <strong>{h_names}</strong>, about {p_pct} cheaper than the most expensive (difference {s_diff} per {per}).'],
    'col.eff': ['Harga efektif', 'Effective price'],
    'col.perbase': ['Harga per {base}', 'Price per {base}'],
    'col.perlabel': ['Per {per}', 'Per {per}'],
    'col.vs': ['Vs termurah', 'Vs cheapest'],
    'col.savings': ['Penghematan', 'Savings'],
    'optd.intro': ['Hanya kemasan utuh, dengan harga efektif tiap produk.', 'Whole packages only, at each product\'s effective price.'],
    'col.packsaff': ['Kemasan terjangkau', 'Packages affordable'],
    'col.amount': ['Total jumlah diperoleh', 'Total amount obtained'],
    'col.left': ['Sisa uang', 'Money left'],
    'what.g': ['gram', 'grams'],
    'what.ml': ['ml', 'ml'],
    'what.pcs': ['item', 'items'],
    'optd.most': ['Terbanyak {what} untuk anggaran Anda: <strong>{h_names}</strong>.', 'Most {what} for your budget: <strong>{h_names}</strong>.'],
    'optd.none': ['Tidak ada produk yang terjangkau sebagai satu kemasan.', 'No product is affordable as a single package.'],

    /* ---------- results: E ---------- */
    'v.e.ok.title': ['Dalam anggaran. Setiap item berharga {s_unit}.', 'Within budget. Each item costs {s_unit}.'],
    'v.e.ok.body': ['{packs} kemasan memberi Anda {qty} item seharga {m_total}. Sisa anggaran: {m_rem}.', '{packs} package(s) give you {qty} items for {m_total}. Remaining budget: {m_rem}.'],
    'v.e.over.body': ['{packs} kemasan berharga {m_total}.', '{packs} package(s) cost {m_total}.'],
    'v.e.over.max': [' Anggaran Anda cukup untuk hingga {max} kemasan.', ' Your budget covers up to {max} package(s).'],
    'v.e.over.none': [' Satu kemasan pun melebihi anggaran Anda.', ' Even one package is above your budget.'],
    'stat.spend': ['Total pengeluaran', 'Total spending'],
    'stat.qtyobt': ['Total kuantitas diperoleh', 'Total quantity obtained'],
    'stat.qtyobt.v': ['{qty} item', '{qty} items'],
    'stat.qtyobt.sub': ['{per} per kemasan', '{per} per package'],
    'stat.perbase': ['Harga efektif per {base}', 'Effective price per {base}'],
    'stat.perbase.sub': ['{n_total} {base} secara total', '{n_total} {base} in total'],
    'stat.perbase.none': ['Harga per gram / ml', 'Price per gram / ml'],
    'stat.perbase.none.sub': ['Isi ukuran per item untuk melihatnya', 'Add the size per item to see it'],
    'opt.e.title': ['Kemasan dalam anggaran Anda', 'Packages within your budget'],
    'opt.e.intro': ['Anggaran Anda cukup untuk hingga <strong>{max}</strong> kemasan.', 'Your budget covers up to <strong>{max}</strong> package(s).'],
    'col.packages': ['Kemasan', 'Packages']
  };

  const dict = { id: {}, en: {} };
  Object.keys(T).forEach((k) => { dict.id[k] = T[k][0]; dict.en[k] = T[k][1]; });

  const STORE_KEY = 'worthit.lang';
  let lang = 'id'; // default: Bahasa Indonesia
  try {
    const saved = root.localStorage && root.localStorage.getItem(STORE_KEY);
    if (saved === 'id' || saved === 'en') lang = saved;
  } catch (e) { /* storage blocked: keep default */ }

  function t(key, p) {
    let k = key;
    if (p && typeof p.count === 'number') {
      const plural = key + (p.count === 1 ? '.one' : '.other');
      if (plural in dict[lang]) k = plural;
    }
    let s = dict[lang][k];
    if (s === undefined) return key; // visible fallback makes a missing key easy to spot
    if (p) s = s.replace(/\{(\w+)\}/g, (m, name) => (p[name] !== undefined ? p[name] : m));
    return s;
  }
  function getLang() { return lang; }
  function setLang(l) {
    if (l !== 'id' && l !== 'en') return;
    lang = l;
    try { root.localStorage && root.localStorage.setItem(STORE_KEY, l); } catch (e) { /* ignore */ }
  }

  root.WI18N = { t, getLang, setLang, dict, T };
})(typeof window !== 'undefined' ? window : globalThis);

(function (root) {
  'use strict';

  /* ======================================================
     PART 1 – ENGINE
     ====================================================== */

  const EPS = 1e-9;
  const approxEq = (a, b) => Math.abs(a - b) <= EPS * Math.max(1, Math.abs(a), Math.abs(b));
  const isNum = (n) => typeof n === 'number' && Number.isFinite(n);
  const positive = (n) => isNum(n) && n > 0;
  const posInt = (n) => isNum(n) && n >= 1 && Number.isInteger(n);

  /* ---------- formatting & parsing ---------- */
  const fmt = {
    int(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); },
    rp(n) { const r = Math.round(n); return (r < 0 ? '-' : '') + 'Rp' + fmt.int(Math.abs(r)); },
    // Whole Rupiah at >= Rp100, otherwise up to 2 decimals (for unit prices such as Rp12,5 / g)
    rpSmart(n) {
      if (Math.abs(n) >= 100) return fmt.rp(n);
      const s = (Math.round(n * 100) / 100).toFixed(2).replace(/\.?0+$/, '');
      return 'Rp' + s.replace('.', ',');
    },
    pct(n) { return (Math.round(n * 10) / 10).toString().replace('.', ',') + '%'; },
    num(n) { return (Math.round(n * 100) / 100).toString().replace('.', ','); }
  };

  const parse = {
    // Money: digits only (dots/commas/spaces are formatting). Blank -> NaN.
    money(s) {
      const d = String(s == null ? '' : s).replace(/[^\d]/g, '');
      return d === '' ? NaN : parseInt(d, 10);
    },
    // Decimal: accepts "1.5" or "1,5". Anything else -> NaN.
    dec(s) {
      const t = String(s == null ? '' : s).trim().replace(',', '.');
      return /^\d*\.?\d+$/.test(t) ? parseFloat(t) : NaN;
    },
    int(s) {
      const t = String(s == null ? '' : s).trim();
      return /^\d+$/.test(t) ? parseInt(t, 10) : NaN;
    }
  };

  /* ---------- units ---------- */
  const UNITS = {
    g:   { family: 'weight', factor: 1,    label: 'g' },
    kg:  { family: 'weight', factor: 1000, label: 'kg' },
    ml:  { family: 'volume', factor: 1,    label: 'ml' },
    l:   { family: 'volume', factor: 1000, label: 'L' },
    pcs: { family: 'count',  factor: 1,    label: 'pcs' }
  };
  const FAMILIES = {
    weight: { base: 'g',   per: 100, perLabel: '100 g',  name: 'weight (g, kg)' },
    volume: { base: 'ml',  per: 100, perLabel: '100 ml', name: 'volume (ml, L)' },
    count:  { base: 'pcs', per: 1,   perLabel: 'pcs',    name: 'count (pcs)' }
  };
  const toBase = (amount, unit) => amount * UNITS[unit].factor;
  const unitKnown = (u) => Object.prototype.hasOwnProperty.call(UNITS, u);

  // Messages are returned as keys + parameters, never as sentences.
  // The UI turns them into text in the active language (see i18n.js).
  const E = (field, key, params) => ({ field, key, params: params || {} });
  const S = (k, p) => ({ k, p: p || {} });

  /* ---------- budget ---------- */
  function budgetStatus(total, budget) {
    const within = total <= budget;
    return {
      within,
      total,
      budget,
      remaining: within ? budget - total : 0,   // never negative
      excess: within ? 0 : total - budget,      // shown separately
      utilization: (total / budget) * 100
    };
  }
  function budgetSteps(st) {
    return [
      st.within
        ? S('s.bud.rem', { m_budget: st.budget, m_total: st.total, m_rem: st.remaining })
        : S('s.bud.exc', { m_total: st.total, m_budget: st.budget, m_exc: st.excess }),
      S('s.bud.util', { m_total: st.total, m_budget: st.budget, p_util: st.utilization })
    ];
  }

  /* ---------- helpers ---------- */
  function checkBudget(b, errors) {
    if (!positive(b)) errors.push(E('budget', 'err.budget'));
  }
  const fail = (errors) => ({ ok: false, errors });
  function qtyList(max, cap) {
    cap = cap || 8;
    if (max <= 0) return [1];
    if (max + 1 <= cap) return Array.from({ length: max + 1 }, (_, i) => i + 1);
    return [1, 2, 3, 4, 5, max, max + 1];
  }
  function minIdx(vals) { const m = Math.min(...vals); return vals.map((v, i) => (approxEq(v, m) ? i : -1)).filter((i) => i >= 0); }
  function maxIdx(vals) { const m = Math.max(...vals); return vals.map((v, i) => (approxEq(v, m) ? i : -1)).filter((i) => i >= 0); }

  /* ======================================================
     A. Single product discount
     input: { budget, name, original, mode:'price'|'percent', discounted, percent, qty }
     ====================================================== */
  function calcA(i) {
    const errors = [];
    checkBudget(i.budget, errors);
    if (!positive(i.original)) errors.push(E('original', 'err.original'));
    if (!posInt(i.qty)) errors.push(E('qty', 'err.qty'));

    let discounted = NaN;
    if (i.mode === 'percent') {
      if (!(isNum(i.percent) && i.percent > 0 && i.percent < 100)) {
        errors.push(E('percent', 'err.percent'));
      } else if (positive(i.original)) {
        discounted = Math.round(i.original * (1 - i.percent / 100)); // payable price is whole Rupiah
      }
    } else {
      if (!positive(i.discounted)) errors.push(E('discounted', 'err.discounted.req'));
      else if (positive(i.original) && i.discounted >= i.original) errors.push(E('discounted', 'err.discounted.lt'));
      else discounted = i.discounted;
    }
    if (isNum(discounted) && positive(i.original) && discounted >= i.original) {
      errors.push(E('percent', 'err.percent.small'));
    }
    if (errors.length) return fail(errors);

    const savingsUnit = i.original - discounted;
    const savingsPct = (savingsUnit / i.original) * 100;
    const normalTotal = i.original * i.qty;
    const total = discounted * i.qty;
    const totalSavings = normalTotal - total;
    const st = budgetStatus(total, i.budget);
    const maxQty = Math.floor(i.budget / discounted);

    const steps = [];
    if (i.mode === 'percent') steps.push(S('s.a.disc', { m_orig: i.original, n_pct: i.percent, m_disc: discounted }));
    steps.push(
      S('s.a.save', { m_orig: i.original, m_disc: discounted, m_save: savingsUnit }),
      S('s.a.pct', { m_save: savingsUnit, m_orig: i.original, p_pct: savingsPct }),
      S('s.a.normal', { m_orig: i.original, qty: i.qty, m_total: normalTotal }),
      S('s.a.total', { m_disc: discounted, qty: i.qty, m_total: total }),
      S('s.a.tsave', { m_normal: normalTotal, m_total: total, m_save: totalSavings }),
      ...budgetSteps(st)
    );

    const rows = qtyList(maxQty).map((q) => {
      const t = discounted * q;
      return { qty: q, total: t, savings: savingsUnit * q, status: budgetStatus(t, i.budget) };
    });
    return {
      ok: true, scenario: 'A', name: i.name || '', qty: i.qty, mode: i.mode,
      original: i.original, discounted, effectiveUnit: discounted, savingsUnit, savingsPct,
      normalTotal, total, totalSavings, budget: st, steps, optimizer: { maxQty, rows }
    };
  }

  /* ======================================================
     B. Multi-quantity promotion
     input: { budget, name, normalPrice, promoQty, promoTotal, packs }
     ====================================================== */
  function calcB(i) {
    const errors = [];
    checkBudget(i.budget, errors);
    if (!positive(i.normalPrice)) errors.push(E('normalPrice', 'err.normalPrice'));
    if (!(posInt(i.promoQty) && i.promoQty >= 2)) errors.push(E('promoQty', 'err.promoQty'));
    if (!positive(i.promoTotal)) errors.push(E('promoTotal', 'err.promoTotal'));
    if (!posInt(i.packs)) errors.push(E('packs', 'err.packsPromo'));
    const warnings = [];
    if (positive(i.normalPrice) && posInt(i.promoQty) && positive(i.promoTotal)) {
      const nt = i.normalPrice * i.promoQty;
      if (i.promoTotal > nt) errors.push(E('promoTotal', 'err.promo.higher', { m_promo: i.promoTotal, m_normal: nt }));
      else if (i.promoTotal === nt) warnings.push({ key: 'w.promo.same', params: {} });
    }
    if (errors.length) return fail(errors);

    const N = i.promoQty;
    const normalPerPack = i.normalPrice * N;
    const normalTotal = normalPerPack * i.packs;
    const total = i.promoTotal * i.packs;
    const items = N * i.packs;
    const savings = normalTotal - total;
    const savingsPct = (savings / normalTotal) * 100;
    const effectiveUnit = total / items;
    const st = budgetStatus(total, i.budget);

    const steps = [
      S('s.m.normal', { m_price: i.normalPrice, items, m_total: normalTotal }),
      S('s.m.promo', { m_price: i.promoTotal, packs: i.packs, m_total: total }),
      S('s.m.save', { m_normal: normalTotal, m_promo: total, m_save: savings }),
      S('s.m.pct', { m_save: savings, m_normal: normalTotal, p_pct: savingsPct }),
      S('s.m.unit', { m_total: total, items, s_unit: effectiveUnit }),
      ...budgetSteps(st)
    ];

    const maxPacks = Math.floor(i.budget / i.promoTotal);
    const rows = qtyList(maxPacks).map((p) => {
      const t = i.promoTotal * p;
      return { qty: p, items: N * p, total: t, savings: normalPerPack * p - t, status: budgetStatus(t, i.budget) };
    });
    // Simple plan: spend on whole promo packs first, then spend what is left at the normal price.
    const spentOnPacks = maxPacks * i.promoTotal;
    const extraItems = Math.floor((i.budget - spentOnPacks) / i.normalPrice);
    const plan = {
      promoPacks: maxPacks, extraItems,
      totalItems: maxPacks * N + extraItems,
      spend: spentOnPacks + extraItems * i.normalPrice,
      normalOnlyItems: Math.floor(i.budget / i.normalPrice)
    };
    plan.leftover = i.budget - plan.spend;
    return {
      ok: true, scenario: 'B', name: i.name || '', warnings,
      normalPrice: i.normalPrice, promoQty: N, promoTotal: i.promoTotal, packs: i.packs, items,
      normalTotal, total, savings, savingsPct, effectiveUnit, budget: st, steps,
      optimizer: { maxPacks, rows, plan }
    };
  }

  /* ======================================================
     C. Product bundling
     input: { budget, packagePrice, items:[{key,name,price,amount?,unit?}] }
     ====================================================== */
  function calcC(i) {
    const errors = [];
    checkBudget(i.budget, errors);
    const items = i.items || [];
    if (items.length < 2) errors.push(E(null, 'err.bundle.min'));
    items.forEach((it) => {
      if (!positive(it.price)) errors.push(E(it.key + '.price', 'err.price'));
      const hasAmt = isNum(it.amount), hasUnit = !!it.unit;
      if (hasAmt && !positive(it.amount)) errors.push(E(it.key + '.size', 'err.size.pos'));
    });
    if (!positive(i.packagePrice)) errors.push(E('packagePrice', 'err.packagePrice'));
    const warnings = [];
    const normalCombined = items.reduce((s, it) => s + (isNum(it.price) ? it.price : 0), 0);
    if (!errors.length) {
      if (i.packagePrice > normalCombined) errors.push(E('packagePrice', 'err.package.higher', { m_pkg: i.packagePrice, m_normal: normalCombined }));
      else if (i.packagePrice === normalCombined) warnings.push({ key: 'w.bundle.same', params: {} });
    }
    if (errors.length) return fail(errors);

    const savings = normalCombined - i.packagePrice;
    const savingsPct = (savings / normalCombined) * 100;
    const st = budgetStatus(i.packagePrice, i.budget);
    // Per-product unit values only when size is supplied. Never merged across different products.
    const rows = items.map((it, n) => {
      const r = { index: n, name: it.name || '', price: it.price, share: (it.price / normalCombined) * 100, unitPrice: null, base: null };
      if (isNum(it.amount) && unitKnown(it.unit)) {
        r.base = FAMILIES[UNITS[it.unit].family].base;
        r.unitPrice = it.price / toBase(it.amount, it.unit);
      }
      return r;
    });
    const steps = [
      S('s.c.normal', { l_list: items.map((it) => it.price), m_total: normalCombined }),
      S('s.c.pkg', { m_pkg: i.packagePrice }),
      S('s.c.save', { m_normal: normalCombined, m_pkg: i.packagePrice, m_save: savings }),
      S('s.c.pct', { m_save: savings, m_normal: normalCombined, p_pct: savingsPct }),
      ...budgetSteps(st)
    ];
    return {
      ok: true, scenario: 'C', warnings, count: items.length, normalCombined, packagePrice: i.packagePrice,
      total: i.packagePrice, savings, savingsPct, budget: st, items: rows, steps
    };
  }

  /* ======================================================
     D. Competitor comparison
     input: { budget, products:[{key,name,size,unit,original,discounted?,qty}] }
     ====================================================== */
  function calcD(i) {
    const errors = [];
    checkBudget(i.budget, errors);
    const ps = i.products || [];
    if (ps.length < 2) errors.push(E(null, 'err.compare.min'));
    ps.forEach((p) => {
      if (!positive(p.size)) errors.push(E(p.key + '.size', 'err.size.req'));
      if (!unitKnown(p.unit)) errors.push(E(p.key + '.unit', 'err.unit.req'));
      if (!positive(p.original)) errors.push(E(p.key + '.original', 'err.original'));
      if (isNum(p.discounted)) {
        if (!positive(p.discounted)) errors.push(E(p.key + '.discounted', 'err.discounted.pos'));
        else if (positive(p.original) && p.discounted > p.original) errors.push(E(p.key + '.discounted', 'err.discounted.gt'));
      }
      if (!posInt(p.qty)) errors.push(E(p.key + '.qty', 'err.qty'));
    });
    // Never compare incompatible measurement units (e.g. grams vs pieces)
    const known = ps.filter((p) => unitKnown(p.unit));
    if (known.length) {
      const fam = UNITS[known[0].unit].family;
      known.forEach((p) => {
        const f2 = UNITS[p.unit].family;
        if (f2 !== fam) errors.push(E(p.key + '.unit', 'err.units.mismatch', { f_a: f2, f_b: fam }));
      });
    }
    if (errors.length) return fail(errors);

    const family = UNITS[ps[0].unit].family;
    const fam = FAMILIES[family];
    const products = ps.map((p, n) => {
      const sell = isNum(p.discounted) ? p.discounted : p.original;
      const sizeBase = toBase(p.size, p.unit);
      const unitPrice = sell / sizeBase;
      const total = sell * p.qty;
      const packsAffordable = Math.floor(i.budget / sell);
      return {
        index: n, name: p.name || '', size: p.size, unit: p.unit, sizeBase,
        original: p.original, selling: sell, hasDiscount: sell < p.original, qty: p.qty,
        savingsUnit: p.original - sell, savingsPct: ((p.original - sell) / p.original) * 100,
        unitPrice, unitPer: unitPrice * fam.per,
        total, totalAmount: sizeBase * p.qty, totalSavings: (p.original - sell) * p.qty,
        status: budgetStatus(total, i.budget),
        packsAffordable, amountForBudget: packsAffordable * sizeBase
      };
    });

    const unitVals = products.map((p) => p.unitPrice);
    const lowestUnit = minIdx(unitVals);
    const lowestPrice = minIdx(products.map((p) => p.selling));
    const maxSav = Math.max(...products.map((p) => p.totalSavings));
    const highestSavings = maxSav > 0 ? maxIdx(products.map((p) => p.totalSavings)) : [];

    let bestAffordable = null, closest = null;
    const aff = products.filter((p) => p.status.within);
    if (aff.length) {
      const minU = Math.min(...aff.map((p) => p.unitPrice));
      let c = aff.filter((p) => approxEq(p.unitPrice, minU));
      let how = 'unit';
      if (c.length > 1) { const mx = Math.max(...c.map((p) => p.totalSavings)); c = c.filter((p) => approxEq(p.totalSavings, mx)); how = 'savings'; }
      if (c.length > 1) { const mn = Math.min(...c.map((p) => p.total)); c = c.filter((p) => approxEq(p.total, mn)); how = 'cost'; }
      bestAffordable = { indices: c.map((p) => p.index), tie: c.length > 1, decidedBy: how };
    } else {
      const cheapest = products.reduce((a, b) => (b.total < a.total ? b : a));
      closest = { index: cheapest.index, shortfall: cheapest.status.excess };
    }
    const minU = Math.min(...unitVals), maxU = Math.max(...unitVals);
    const allEqual = approxEq(minU, maxU);
    const spread = {
      allEqual,
      diffPer: (maxU - minU) * fam.per,
      pctCheaper: allEqual ? 0 : ((maxU - minU) / maxU) * 100
    };
    products.forEach((p) => { p.diffVsBest = (p.unitPrice - minU) * fam.per; });
    const mostForBudget = Math.max(...products.map((p) => p.amountForBudget)) > 0
      ? maxIdx(products.map((p) => p.amountForBudget)) : [];

    const steps = [];
    products.forEach((p) => {
      const nm = { name: p.name, dn: p.index + 1 };
      steps.push(p.hasDiscount
        ? S('s.d.eff.disc', { ...nm, m_sell: p.selling, m_orig: p.original, m_save: p.savingsUnit, p_pct: p.savingsPct })
        : S('s.d.eff.none', { ...nm, m_sell: p.selling }));
      steps.push(fam.per !== 1
        ? S('s.d.unit.per', { ...nm, base: fam.base, m_sell: p.selling, n_size: p.sizeBase, s_unit: p.unitPrice, s_per: p.unitPer, per: fam.perLabel })
        : S('s.d.unit', { ...nm, base: fam.base, m_sell: p.selling, n_size: p.sizeBase, s_unit: p.unitPrice }));
      steps.push(p.status.within
        ? S('s.d.total.in', { ...nm, m_sell: p.selling, qty: p.qty, m_total: p.total })
        : S('s.d.total.over', { ...nm, m_sell: p.selling, qty: p.qty, m_total: p.total, m_exc: p.status.excess }));
    });
    return {
      ok: true, scenario: 'D', family, fam, products, spread,
      rank: { lowestPrice, lowestUnit, highestSavings, bestAffordable, closest, mostForBudget },
      budget: { budget: i.budget }, steps
    };
  }

  /* ======================================================
     E. Bulk / pack purchase
     input: { budget, name, packagePrice, itemsPerPack, itemAmount?, itemUnit?, packs }
     ====================================================== */
  function calcE(i) {
    const errors = [];
    checkBudget(i.budget, errors);
    if (!positive(i.packagePrice)) errors.push(E('packagePrice', 'err.packagePriceE'));
    if (!posInt(i.itemsPerPack)) errors.push(E('itemsPerPack', 'err.itemsPerPack'));
    if (!posInt(i.packs)) errors.push(E('packs', 'err.packsE'));
    const hasAmt = isNum(i.itemAmount);
    if (hasAmt && !positive(i.itemAmount)) errors.push(E('itemSize', 'err.itemSize.pos'));
    if (hasAmt && !unitKnown(i.itemUnit)) errors.push(E('itemUnit', 'err.itemUnit'));
    if (errors.length) return fail(errors);

    const totalSpending = i.packagePrice * i.packs;
    const totalQty = i.itemsPerPack * i.packs;
    const perItem = totalSpending / totalQty;
    const st = budgetStatus(totalSpending, i.budget);
    let perBase = null, totalAmount = null, famBase = null;
    if (hasAmt) {
      const family = UNITS[i.itemUnit].family;
      famBase = FAMILIES[family].base;
      const itemBase = toBase(i.itemAmount, i.itemUnit);
      totalAmount = itemBase * totalQty;
      perBase = totalSpending / totalAmount;
    }
    const steps = [
      S('s.e.spend', { m_price: i.packagePrice, packs: i.packs, m_total: totalSpending }),
      S('s.e.qty', { per: i.itemsPerPack, packs: i.packs, qty: totalQty }),
      S('s.e.peritem', { m_total: totalSpending, qty: totalQty, s_unit: perItem })
    ];
    if (hasAmt) steps.push(
      S('s.e.amount', { n_item: toBase(i.itemAmount, i.itemUnit), base: famBase, qty: totalQty, n_total: totalAmount }),
      S('s.e.perbase', { m_total: totalSpending, n_amount: totalAmount, base: famBase, s_unit: perBase }));
    steps.push(...budgetSteps(st));

    const maxPacks = Math.floor(i.budget / i.packagePrice);
    const rows = qtyList(maxPacks).map((p) => ({
      qty: p, items: i.itemsPerPack * p, total: i.packagePrice * p, status: budgetStatus(i.packagePrice * p, i.budget)
    }));
    return {
      ok: true, scenario: 'E', name: i.name || '', packagePrice: i.packagePrice, itemsPerPack: i.itemsPerPack,
      packs: i.packs, totalSpending, total: totalSpending, totalQty, perItem, perBase, totalAmount, famBase,
      budget: st, steps, optimizer: { maxPacks, rows }
    };
  }

  const engine = { fmt, parse, UNITS, FAMILIES, budgetStatus, calcA, calcB, calcC, calcD, calcE, qtyList, i18n: root.WI18N };
  if (typeof module !== 'undefined' && module.exports) module.exports = engine;
  root.WorthIt = engine;

  /* ======================================================
     PART 2 – USER INTERFACE (browser only)
     Pages: a dashboard plus one page per analysis (hash routes such as #/single).
     Text: every string comes from i18n.js (Bahasa Indonesia by default, English optional).
     ====================================================== */
  if (typeof document === 'undefined') return;

  const I = root.WI18N;
  const t = I.t;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const KEYS = ['A', 'B', 'C', 'D', 'E'];
  const ROUTE_OF = { A: 'single', B: 'multi', C: 'bundle', D: 'compare', E: 'bulk' };
  const KEY_OF = { single: 'A', multi: 'B', bundle: 'C', compare: 'D', bulk: 'E' };

  const state = { budget: null, berr: null, route: '', rowCounter: 0, P: {} };
  KEYS.forEach((k) => { state.P[k] = { input: null, res: null, errors: null }; });

  const ICONS = {
    A: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L3 13V3h10l7.6 7.6a2 2 0 010 2.8z"/><circle cx="7.5" cy="7.5" r="1"/>',
    B: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    C: '<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    D: '<path d="M12 3v18M5 21h14M5 7h14"/><path d="M5 7l-3 7a3 3 0 006 0L5 7zM19 7l-3 7a3 3 0 006 0l-3-7z"/>',
    E: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>'
  };
  const svg = (k) => `<svg class="scn__icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;

  /* ---------- translation helpers ---------- */
  // Parameter name prefixes tell tx() how to format a value:
  //  m_ Rupiah   s_ Rupiah (small, up to 2 decimals)   p_ percent   n_ number   l_ list of Rupiah   f_ unit family
  function fp(p) {
    const o = {};
    Object.keys(p || {}).forEach((k) => {
      const v = p[k];
      if (k.startsWith('m_')) o[k] = fmt.rp(v);
      else if (k.startsWith('s_')) o[k] = fmt.rpSmart(v);
      else if (k.startsWith('p_')) o[k] = fmt.pct(v);
      else if (k.startsWith('n_')) o[k] = fmt.num(v);
      else if (k.startsWith('l_')) o[k] = v.map(fmt.rp).join(' + ');
      else if (k.startsWith('f_')) o[k] = t('fam.' + v);
      else o[k] = v;
    });
    if ('name' in o) o.name = o.name ? esc(o.name) : (o.dn != null ? t('row.product', { n: o.dn }) : t('this.product'));
    return o;
  }
  const tx = (key, p) => t(key, fp(p));
  const errText = (e) => tx(e.key, e.params);
  const U = (n) => t('u.item', { count: n });
  const pname = (p) => esc(p.name || t('row.product', { n: p.index + 1 }));

  // Re-translate every element that carries a data-i18n* attribute (inputs are never touched).
  function applyStatic(scope) {
    scope = scope || document;
    $$('[data-i18n]', scope).forEach((el) => { el.textContent = t(el.dataset.i18n, el.dataset.n != null ? { n: el.dataset.n } : undefined); });
    $$('[data-i18n-html]', scope).forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('[data-i18n-ph]', scope).forEach((el) => el.setAttribute('placeholder', t(el.dataset.i18nPh)));
    $$('[data-i18n-aria]', scope).forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    $$('[data-i18n-label]', scope).forEach((el) => el.setAttribute('label', t(el.dataset.i18nLabel)));
  }

  /* ---------- form building blocks ---------- */
  let BK = 'A'; // key of the panel being built (keeps element ids unique across pages)
  const fid = (name) => `f-${BK}-${name.replace(/\./g, '-')}`;
  function fld(o) {
    const id = fid(o.name);
    const ph = o.phKey ? `placeholder="${esc(t(o.phKey))}" data-i18n-ph="${o.phKey}"` : `placeholder="${esc(o.placeholder || '')}"`;
    const input = o.html || `<div class="input-wrap">${o.money ? '<span class="prefix">Rp</span>' : ''}<input id="${id}" name="${o.name}" ${o.money ? 'class="money" inputmode="numeric"' : `inputmode="${o.inputmode || 'text'}"`} autocomplete="off" ${ph} value="${esc(o.value == null ? '' : o.value)}"></div>`;
    return `<div class="field" data-field="${o.fields || o.name}"><label for="${id}"><span data-i18n="${o.label}">${esc(t(o.label))}</span>${o.opt ? ` <span class="opt" data-i18n="optional">${t('optional')}</span>` : ''}</label>${input}${o.help ? `<p class="help" data-i18n="${o.help}">${esc(t(o.help))}</p>` : ''}<p class="error" role="alert" hidden></p></div>`;
  }
  function stepper(name, label, value, help) {
    const id = fid(name);
    return fld({ name, label, help, html: `<div class="stepper"><button type="button" data-step="-1" data-for="${id}" data-i18n-aria="aria.dec" aria-label="${t('aria.dec')}">−</button><input id="${id}" name="${name}" inputmode="numeric" autocomplete="off" value="${esc(value == null ? 1 : value)}"><button type="button" data-step="1" data-for="${id}" data-i18n-aria="aria.inc" aria-label="${t('aria.inc')}">+</button></div>` });
  }
  function unitSelect(name, selected) {
    const o = (v, l) => `<option value="${v}"${v === selected ? ' selected' : ''}>${l}</option>`;
    const g = (k, inner) => `<optgroup label="${esc(t('unit.' + k))}" data-i18n-label="unit.${k}">${inner}</optgroup>`;
    return `<select name="${name}" data-i18n-aria="aria.unit" aria-label="${t('aria.unit')}">${g('weight', o('g', 'g') + o('kg', 'kg'))}${g('volume', o('ml', 'ml') + o('l', 'L'))}${g('count', o('pcs', 'pcs'))}</select>`;
  }
  function sizeField(prefix, label, vals, opt, help) {
    const name = prefix + (prefix ? '.' : '') + 'size';
    const uname = prefix + (prefix ? '.' : '') + 'unit';
    return fld({ name, fields: `${name} ${uname}`, label, opt, help,
      html: `<div class="size-row"><input id="${fid(name)}" name="${name}" inputmode="decimal" autocomplete="off" placeholder="${esc(t('ph.size'))}" data-i18n-ph="ph.size" value="${esc(vals[name] || '')}">${unitSelect(uname, vals[uname] || 'g')}</div>` });
  }
  const newKey = () => { state.rowCounter += 1; return 'r' + state.rowCounter; };
  const segLabel = (name, value, key, checked) => `<label><input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}><span data-i18n="${key}">${t(key)}</span></label>`;
  const rowHead = (removable) => `<div class="rowcard__head"><span class="row-title" data-i18n="row.product" data-n="1"></span>${removable ? `<button type="button" class="link-btn" data-action="remove-row" data-i18n="row.remove">${t('row.remove')}</button>` : ''}</div>`;

  /* ---------- forms per analysis ---------- */
  function formA(v) {
    const mode = v.mode || 'price';
    return fld({ name: 'name', label: 'f.name', opt: true, phKey: 'ph.A', value: v.name })
      + fld({ name: 'original', label: 'f.original', money: true, placeholder: '20.000', value: v.original, help: 'f.original.h' })
      + fld({ name: 'mode', label: 'f.mode', html: `<div class="seg" role="radiogroup">${segLabel('mode', 'price', 'mode.price', mode === 'price')}${segLabel('mode', 'percent', 'mode.percent', mode === 'percent')}</div>` })
      + `<div data-show="price"${mode === 'price' ? '' : ' hidden'}>${fld({ name: 'discounted', label: 'f.discounted', money: true, placeholder: '15.000', value: v.discounted, help: 'f.discounted.h' })}</div>`
      + `<div data-show="percent"${mode === 'percent' ? '' : ' hidden'}>${fld({ name: 'percent', label: 'f.percent', inputmode: 'decimal', placeholder: '25', value: v.percent, help: 'f.percent.h' })}</div>`
      + stepper('qty', 'f.qty', v.qty);
  }
  function formB(v) {
    return fld({ name: 'name', label: 'f.name', opt: true, phKey: 'ph.B', value: v.name })
      + fld({ name: 'normalPrice', label: 'f.normalPrice', money: true, placeholder: '20.000', value: v.normalPrice })
      + `<div class="row2">${fld({ name: 'promoQty', label: 'f.promoQty', inputmode: 'numeric', placeholder: '2', value: v.promoQty, help: 'f.promoQty.h' })}${fld({ name: 'promoTotal', label: 'f.promoTotal', money: true, placeholder: '30.000', value: v.promoTotal, help: 'f.promoTotal.h' })}</div>`
      + stepper('packs', 'f.packs', v.packs, 'f.packs.h');
  }
  function rowC(key, v, removable) {
    return `<div class="rowcard" data-key="${key}">${rowHead(removable)}`
      + fld({ name: key + '.name', label: 'f.name', opt: true, phKey: 'ph.C', value: v[key + '.name'] })
      + fld({ name: key + '.price', label: 'f.price', money: true, placeholder: '20.000', value: v[key + '.price'] })
      + sizeField(key, 'f.sizeRow', v, true, 'f.sizeRow.h') + '</div>';
  }
  function formC(v) {
    const keys = v.rowKeys || [newKey(), newKey(), newKey()];
    return `<div class="rows" data-min="2" data-max="8" data-kind="C">${keys.map((k, n) => rowC(k, v, n >= 2)).join('')}</div>`
      + `<button type="button" class="btn btn--secondary add-row" data-action="add-row" data-i18n="row.add">${t('row.add')}</button><div style="height:16px"></div>`
      + fld({ name: 'packagePrice', label: 'f.packagePrice', money: true, placeholder: '35.000', value: v.packagePrice, help: 'f.packagePrice.h' });
  }
  function rowD(key, v, removable) {
    return `<div class="rowcard" data-key="${key}">${rowHead(removable)}`
      + fld({ name: key + '.name', label: 'f.brand', opt: true, phKey: 'ph.D', value: v[key + '.name'] })
      + sizeField(key, 'f.size', v, false)
      + `<div class="row2">${fld({ name: key + '.original', label: 'f.original', money: true, placeholder: '20.000', value: v[key + '.original'] })}${fld({ name: key + '.discounted', label: 'f.discounted', opt: true, money: true, placeholder: '15.000', value: v[key + '.discounted'], help: 'f.discounted.h2' })}</div>`
      + stepper(key + '.qty', 'f.qty', v[key + '.qty']) + '</div>';
  }
  function formD(v) {
    const keys = v.rowKeys || [newKey(), newKey()];
    return `<div class="rows" data-min="2" data-max="4" data-kind="D">${keys.map((k, n) => rowD(k, v, n >= 2)).join('')}</div>`
      + `<button type="button" class="btn btn--secondary add-row" data-action="add-row" data-i18n="row.add">${t('row.add')}</button>`;
  }
  function formE(v) {
    return fld({ name: 'name', label: 'f.name', opt: true, phKey: 'ph.E', value: v.name })
      + fld({ name: 'packagePrice', label: 'f.pkgE', money: true, placeholder: '120.000', value: v.packagePrice, help: 'f.pkgE.h' })
      + fld({ name: 'itemsPerPack', label: 'f.itemsPerPack', inputmode: 'numeric', placeholder: '24', value: v.itemsPerPack })
      + sizeField('item', 'f.itemSize', { 'item.size': v.itemSize, 'item.unit': v.itemUnit }, true, 'f.itemSize.h')
      + stepper('packs', 'f.packsE', v.packs);
  }
  const FORMS = { A: formA, B: formB, C: formC, D: formD, E: formE };

  function examples(key) {
    state.rowCounter = 3;
    return {
      A: { name: t('ex.A.name'), original: '20.000', mode: 'price', discounted: '15.000', qty: 1 },
      B: { name: t('ex.B.name'), normalPrice: '20.000', promoQty: '2', promoTotal: '30.000', packs: 1 },
      C: { rowKeys: ['r1', 'r2', 'r3'], 'r1.name': t('ex.C.1'), 'r1.price': '20.000', 'r2.name': t('ex.C.2'), 'r2.price': '15.000', 'r3.name': t('ex.C.3'), 'r3.price': '10.000', packagePrice: '35.000' },
      D: { rowKeys: ['r1', 'r2'], 'r1.name': t('ex.D.1'), 'r1.size': '250', 'r1.unit': 'g', 'r1.original': '20.000', 'r1.discounted': '15.000', 'r1.qty': 1,
           'r2.name': t('ex.D.2'), 'r2.size': '400', 'r2.unit': 'g', 'r2.original': '25.000', 'r2.discounted': '20.000', 'r2.qty': 1 },
      E: { name: t('ex.E.name'), packagePrice: '120.000', itemsPerPack: '24', itemSize: '600', itemUnit: 'ml', packs: 1 }
    }[key];
  }

  /* ---------- reading a form ---------- */
  const panel = (k) => $('#page-' + k);
  const formEl = (k) => $('#form-' + k);
  const gv = (k, name) => { const el = formEl(k).elements[name]; return el ? el.value : ''; };
  const optNum = (s) => { const x = String(s).trim(); return x === '' ? NaN : parse.dec(x); };
  const optMoney = (s) => (String(s).replace(/\D/g, '') === '' ? NaN : parse.money(s));
  const rowKeys = (k) => $$('.rowcard', formEl(k)).map((r) => r.dataset.key);

  function collect(k) {
    const g = (n) => gv(k, n);
    if (k === 'A') return { name: g('name').trim(), original: parse.money(g('original')), mode: g('mode'), discounted: parse.money(g('discounted')), percent: parse.dec(g('percent')), qty: parse.int(g('qty')) };
    if (k === 'B') return { name: g('name').trim(), normalPrice: parse.money(g('normalPrice')), promoQty: parse.int(g('promoQty')), promoTotal: parse.money(g('promoTotal')), packs: parse.int(g('packs')) };
    if (k === 'C') {
      const items = rowKeys(k).filter((r) => g(r + '.name').trim() || g(r + '.price').trim() || g(r + '.size').trim())
        .map((r) => ({ key: r, name: g(r + '.name').trim(), price: parse.money(g(r + '.price')), amount: optNum(g(r + '.size')), unit: g(r + '.unit') }));
      return { items, packagePrice: parse.money(g('packagePrice')) };
    }
    if (k === 'D') {
      const products = rowKeys(k).filter((r) => g(r + '.name').trim() || g(r + '.size').trim() || g(r + '.original').trim() || g(r + '.discounted').trim())
        .map((r) => ({ key: r, name: g(r + '.name').trim(), size: parse.dec(g(r + '.size')), unit: g(r + '.unit'), original: parse.money(g(r + '.original')), discounted: optMoney(g(r + '.discounted')), qty: parse.int(g(r + '.qty')) }));
      return { products };
    }
    return { name: g('name').trim(), packagePrice: parse.money(g('packagePrice')), itemsPerPack: parse.int(g('itemsPerPack')), itemAmount: optNum(g('item.size')), itemUnit: g('item.unit'), packs: parse.int(g('packs')) };
  }
  // Text that is typed but is not a number (e.g. "abc") is an error, not "blank".
  function rawIssues(k) {
    const bad = [];
    const chk = (name, fn, key) => { const v = gv(k, name).trim(); if (v !== '' && !fn(v)) bad.push({ field: name, key, params: {} }); };
    const decOk = (v) => !isNaN(parse.dec(v));
    const moneyOk = (v) => /^[\d.\s,]+$/.test(v) && /\d/.test(v);
    const intOk = (v) => /^\d+$/.test(v);
    ({ A: ['original', 'discounted'], B: ['normalPrice', 'promoTotal'], C: ['packagePrice'], D: [], E: ['packagePrice'] }[k]).forEach((f) => chk(f, moneyOk, 'err.numbers'));
    if (k === 'A') { chk('percent', decOk, 'err.numbers'); chk('qty', intOk, 'err.whole'); }
    if (k === 'B') { chk('promoQty', intOk, 'err.whole'); chk('packs', intOk, 'err.whole'); }
    if (k === 'E') { chk('itemsPerPack', intOk, 'err.whole'); chk('packs', intOk, 'err.whole'); chk('item.size', decOk, 'err.numbers'); }
    if (k === 'C') rowKeys(k).forEach((r) => { chk(r + '.price', moneyOk, 'err.numbers'); chk(r + '.size', decOk, 'err.numbers'); });
    if (k === 'D') rowKeys(k).forEach((r) => { chk(r + '.original', moneyOk, 'err.numbers'); chk(r + '.discounted', moneyOk, 'err.numbers'); chk(r + '.size', decOk, 'err.numbers'); chk(r + '.qty', intOk, 'err.whole'); });
    return bad;
  }
  const mapErrorsE = (errs) => errs.map((e) => (e.field === 'itemSize' ? { ...e, field: 'item.size' } : e.field === 'itemUnit' ? { ...e, field: 'item.unit' } : e));
  const CALC = { A: calcA, B: calcB, C: calcC, D: calcD, E: calcE };

  /* ---------- error display (messages are stored as keys, so they re-translate) ---------- */
  function clearErrors(k) {
    const f = formEl(k);
    $$('.field.has-error', f).forEach((w) => { w.classList.remove('has-error'); const p = $('.error', w); if (p) { p.hidden = true; p.textContent = ''; } });
    const s = $('.error-summary', panel(k)); s.hidden = true; s.innerHTML = '';
  }
  function showErrors(k, errs, focus) {
    clearErrors(k);
    state.P[k].errors = errs;
    const list = [];
    let first = null;
    errs.forEach((e) => {
      const wrap = e.field && e.field !== 'budget' ? formEl(k).querySelector(`[data-field~="${e.field}"]`) : null;
      const msg = errText(e);
      if (wrap) {
        wrap.classList.add('has-error');
        const p = $('.error', wrap);
        p.textContent = (p.textContent ? p.textContent + ' ' : '') + msg; p.hidden = false;
        if (!first) first = $('input, select', wrap);
      }
      list.push(msg);
    });
    const s = $('.error-summary', panel(k));
    s.innerHTML = `<strong>${t(list.length === 1 ? 'err.fix.one' : 'err.fix.many')}</strong><ul>${list.map((m) => `<li>${m}</li>`).join('')}</ul>`;
    s.hidden = false;
    if (focus) { if (first) first.focus(); else s.scrollIntoView({ block: 'center' }); }
  }

  /* ---------- result building blocks ---------- */
  const rp = fmt.rp;
  const pill = (st) => (st.within ? `<span class="pill pill--ok">${t('pill.ok')}</span>` : `<span class="pill pill--over">${t('pill.over')}</span>`);
  function stats(list) {
    return `<div class="stats">${list.map((s) => `<div class="stat${s.cls ? ' stat--' + s.cls : ''}"><div class="stat__label">${s.label}</div><div class="stat__value">${s.value}</div>${s.sub ? `<div class="stat__sub">${s.sub}</div>` : ''}</div>`).join('')}</div>`;
  }
  function verdict(kind, title, body) {
    const icon = kind === 'ok' ? '✔' : kind === 'over' ? '!' : 'i';
    return `<div class="verdict verdict--${kind}"><div class="verdict__icon" aria-hidden="true">${icon}</div><div><h3>${title}</h3><p>${body}</p></div></div>`;
  }
  const warnings = (list) => (list || []).map((w) => `<div class="warn-box">${tx(w.key, w.params)}</div>`).join('');
  function budgetPanel(st, labelKey) {
    const cls = st.utilization > 100 ? 'red' : st.utilization >= 80 ? 'amber' : 'ok';
    return `<section class="panel"><div class="budget-line"><h3 style="margin:0">${t('bp.title')}</h3>${pill(st)}</div>
      <dl class="kv"><dt>${t(labelKey || 'bp.total')}</dt><dd>${rp(st.total)}</dd>
      <dt>${t('bp.budget')}</dt><dd>${rp(st.budget)}</dd>
      <dt>${t('bp.rem')}</dt><dd class="${st.within ? 'text-ok' : ''}">${rp(st.remaining)}</dd>
      ${st.within ? '' : `<dt>${t('bp.over')}</dt><dd class="text-over">${rp(st.excess)}</dd>`}
      <dt>${t('bp.util')}</dt><dd>${fmt.pct(st.utilization)}</dd></dl>
      <div class="meter meter--${cls}" role="img" aria-label="${tx('bp.aria', { p_u: st.utilization })}"><span style="width:${Math.min(100, st.utilization)}%"></span></div>
      <p class="meter-text">${st.within ? tx('bp.text.ok', { p_u: st.utilization }) : tx('bp.text.over', { p_u: st.utilization - 100 })}</p></section>`;
  }
  const breakdown = (steps) => `<details class="panel"><summary>${t('steps.title')}</summary><ol class="steps">${steps.map((s) => `<li>${tx(s.k, s.p)}</li>`).join('')}</ol></details>`;
  function optimizerTable(title, intro, cols, rows, highlight) {
    const lastOk = rows.map((r) => r.status.within).lastIndexOf(true);
    return `<section class="panel"><h3>${title}</h3><p class="muted">${intro}</p><div class="table-wrap"><table class="stack"><thead><tr>${cols.map((c) => `<th>${c.h}</th>`).join('')}</tr></thead><tbody>
      ${rows.map((r, n) => `<tr${highlight && n === lastOk ? ' class="is-best"' : ''}>${cols.map((c) => `<td data-label="${esc(c.h)}">${c.f(r)}</td>`).join('')}</tr>`).join('')}
      </tbody></table></div></section>`;
  }
  const remCell = (r) => (r.status.within ? `<span class="text-ok">${tx('left', { m_r: r.status.remaining })}</span>` : `<span class="text-over">${tx('overby', { m_e: r.status.excess })}</span>`);
  const disclaimer = () => `<p class="disclaimer">${t('disclaimer')}</p>`;

  /* ---------- result renderers (one per analysis) ---------- */
  function renderA(r) {
    const unit = U(r.qty), max = r.optimizer.maxQty;
    const v = r.budget.within
      ? verdict('ok', tx('v.a.ok.title', { m_save: r.totalSavings, p_pct: r.savingsPct }), tx('v.a.ok.body', { name: r.name, qty: r.qty, unit, m_total: r.total, m_normal: r.normalTotal, m_rem: r.budget.remaining }))
      : verdict('over', tx('v.over.title', { m_exc: r.budget.excess }), tx('v.a.over.body', { qty: r.qty, unit, m_total: r.total }) + (max >= 1 ? tx('v.a.over.max', { max, unit: U(max) }) : t('v.a.over.none')));
    return v + stats([
      { label: t('stat.orig'), value: rp(r.original), sub: t('stat.peritem') },
      { label: t('stat.disc'), value: rp(r.discounted), sub: t('stat.peritem') },
      { label: t('stat.savepu'), value: rp(r.savingsUnit), sub: tx('stat.off', { p_pct: r.savingsPct }), cls: 'green' },
      { label: t('stat.totalcost'), value: rp(r.total), sub: `${r.qty} ${unit}` }
    ]) + budgetPanel(r.budget)
      + optimizerTable(t('opt.title'), tx('opt.a.intro', { m_p: r.discounted, max, unit: U(max) }),
        [{ h: t('col.qty'), f: (x) => x.qty }, { h: t('col.total'), f: (x) => rp(x.total) }, { h: t('col.save'), f: (x) => rp(x.savings) }, { h: t('col.budget'), f: (x) => pill(x.status) }, { h: t('col.rem'), f: remCell }], r.optimizer.rows, true)
      + breakdown(r.steps) + disclaimer();
  }

  function renderB(r) {
    const saved = r.savings > 0;
    const v = r.budget.within
      ? verdict(saved ? 'ok' : 'warn', saved ? tx('v.m.ok.save', { m_save: r.savings, p_pct: r.savingsPct }) : t('v.m.ok.nosave'), tx('v.m.ok.body', { items: r.items, m_total: r.total, s_unit: r.effectiveUnit, m_normal: r.normalTotal, m_rem: r.budget.remaining }))
      : verdict('over', tx('v.over.title', { m_exc: r.budget.excess }), tx('v.m.over.body', { packs: r.packs, m_total: r.total }) + (r.optimizer.maxPacks >= 1 ? tx('v.m.over.max', { max: r.optimizer.maxPacks }) : t('v.m.over.none')));
    const p = r.optimizer.plan;
    const gain = p.totalItems - p.normalOnlyItems;
    const plan = `<section class="panel"><h3>${t('plan.title')}</h3><p>${(p.promoPacks >= 1 ? tx('plan.packs', { n: p.promoPacks }) : t('plan.nopack'))
      + (p.promoPacks >= 1 && p.extraItems > 0 ? tx('plan.extra', { n: p.extraItems }) : '')
      + tx('plan.result', { items: p.totalItems, m_spend: p.spend }) + (p.leftover > 0 ? tx('plan.left', { m_left: p.leftover }) : '') + '.'}</p>
      <p class="muted">${gain > 0 ? tx('plan.gain', { n: gain, m: p.normalOnlyItems }) : tx('plan.nogain', { n: p.normalOnlyItems })}</p></section>`;
    return warnings(r.warnings) + v + stats([
      { label: t('stat.normaltotal'), value: rp(r.normalTotal), sub: tx('stat.normaltotal.sub', { items: r.items, m_price: r.normalPrice }) },
      { label: t('stat.promototal'), value: rp(r.total), sub: tx('stat.packs', { packs: r.packs }) },
      { label: t('stat.tsave'), value: rp(r.savings), sub: fmt.pct(r.savingsPct), cls: saved ? 'green' : '' },
      { label: t('stat.effunit'), value: fmt.rpSmart(r.effectiveUnit), sub: tx('stat.effunit.sub', { m_price: r.normalPrice }) }
    ]) + budgetPanel(r.budget) + plan
      + optimizerTable(t('opt.m.title'), tx('opt.m.intro', { n: r.promoQty, m_promo: r.promoTotal }),
        [{ h: t('col.promopacks'), f: (x) => x.qty }, { h: t('col.items'), f: (x) => x.items }, { h: t('col.total'), f: (x) => rp(x.total) }, { h: t('col.save'), f: (x) => rp(x.savings) }, { h: t('col.budget'), f: (x) => pill(x.status) }, { h: t('col.rem'), f: remCell }], r.optimizer.rows, true)
      + breakdown(r.steps) + disclaimer();
  }

  function renderC(r) {
    const saved = r.savings > 0;
    const v = r.budget.within
      ? verdict(saved ? 'ok' : 'warn', saved ? tx('v.c.ok.save', { m_save: r.savings, p_pct: r.savingsPct }) : t('v.c.ok.nosave'), tx('v.c.ok.body', { m_pkg: r.packagePrice, m_normal: r.normalCombined, n: r.count, m_rem: r.budget.remaining }))
      : verdict('over', tx('v.over.title', { m_exc: r.budget.excess }), tx('v.c.over.body', { m_pkg: r.packagePrice, m_exc: r.budget.excess }));
    const hasUnit = r.items.some((x) => x.unitPrice != null);
    const table = `<section class="panel"><h3>${t('tbl.bundle')}</h3><div class="table-wrap"><table class="stack"><thead><tr><th>${t('col.product')}</th><th>${t('col.normalprice')}</th><th>${t('col.share')}</th>${hasUnit ? `<th>${t('col.normalunit')}</th>` : ''}</tr></thead><tbody>
      ${r.items.map((x) => `<tr><td data-label="${esc(t('col.product'))}">${pname(x)}</td><td data-label="${esc(t('col.normalprice'))}">${rp(x.price)}</td><td data-label="${esc(t('col.share'))}">${fmt.pct(x.share)}</td>${hasUnit ? `<td data-label="${esc(t('col.normalunit'))}">${x.unitPrice != null ? fmt.rpSmart(x.unitPrice) + ' / ' + x.base : '–'}</td>` : ''}</tr>`).join('')}
      </tbody></table></div><p class="muted">${t('tbl.bundle.note')}</p></section>`;
    return warnings(r.warnings) + v + stats([
      { label: t('stat.combined'), value: rp(r.normalCombined), sub: tx('stat.nproducts', { n: r.count }) },
      { label: t('stat.pkg'), value: rp(r.packagePrice) },
      { label: t('stat.tsave'), value: rp(r.savings), cls: saved ? 'green' : '' },
      { label: t('stat.spct'), value: fmt.pct(r.savingsPct), cls: saved ? 'green' : '' }
    ]) + budgetPanel(r.budget, 'bp.pkg') + table + breakdown(r.steps) + disclaimer();
  }

  function renderD(r) {
    const { products: ps, fam, rank, spread } = r;
    const budget = r.budget.budget;
    const unitTxt = (p) => `${fmt.rpSmart(p.unitPrice)} / ${fam.base}`;
    const per100 = (p) => (fam.per === 1 ? '' : `${fmt.rpSmart(p.unitPer)} / ${fam.perLabel}`);
    const nameList = (idx) => idx.map((i) => pname(ps[i])).join(t('join.and'));
    const best = rank.bestAffordable;
    let v;
    if (best) {
      const b = ps[best.indices[0]];
      const cheaperUnaffordable = rank.lowestUnit.filter((i) => !ps[i].status.within);
      v = verdict('ok',
        best.tie ? tx('v.d.best.tie', { h_names: nameList(best.indices) }) : tx('v.d.best.one', { name: b.name, dn: b.index + 1 }),
        tx(best.tie ? 'v.d.best.body.tie' : 'v.d.best.body.one', { base: fam.base, unit: unitTxt(b) })
        + (best.tie ? tx(best.decidedBy === 'cost' ? 'v.d.best.tie2' : 'v.d.best.tie1', { base: fam.base }) : '')
        + (cheaperUnaffordable.length ? tx('v.d.best.cheaper', { h_names: nameList(cheaperUnaffordable), base: fam.base }) : ''));
    } else {
      const c = ps[rank.closest.index];
      v = verdict('over', t('v.d.none.title'), tx('v.d.none.body', { name: c.name, dn: c.index + 1, m_total: c.total, m_short: rank.closest.shortfall, m_budget: budget }));
    }
    const eq = spread.allEqual ? `<div class="warn-box">${tx('v.d.equal', { base: fam.base })}</div>` : '';

    const recs = [
      { label: t('rec.lowprice'), idx: rank.lowestPrice, note: (i) => tx('rec.perpack', { m_p: ps[i].selling }) },
      { label: t('rec.lowunit'), idx: rank.lowestUnit, note: (i) => unitTxt(ps[i]) + (per100(ps[i]) ? ` · ${per100(ps[i])}` : ''), star: true, tieKey: true },
      { label: t('rec.highsave'), idx: rank.highestSavings, note: (i) => tx('rec.saves', { m_s: ps[i].totalSavings }) },
      { label: t('rec.bestaff'), idx: best ? best.indices : [], note: (i) => unitTxt(ps[i]) + ' · ' + rp(ps[i].total), star: true, bestRow: true }
    ];
    const recHtml = `<section class="panel"><h3>${t('rec.title')}</h3><p class="muted">${t('rec.intro')}</p><div class="rec-grid">${recs.map((x) => {
      const tie = spread.allEqual && x.tieKey;
      return `<div class="rec${x.star ? ' rec--star' : ''}"><div class="rec__label">${x.label}</div><div class="rec__name">${x.idx.length ? (tie ? t('rec.tieall') : nameList(x.idx)) : '–'}</div><div class="rec__note">${x.idx.length ? (tie ? '' : x.note(x.idx[0])) : (x.bestRow ? t('rec.nonefit') : t('rec.nodisc'))}</div></div>`;
    }).join('')}</div></section>`;

    const cards = ps.map((p) => {
      const isBest = best && best.indices.includes(p.index);
      const badges = [];
      if (rank.lowestPrice.includes(p.index)) badges.push(`<span class="pill pill--info">${t('badge.lowprice')}</span>`);
      if (rank.lowestUnit.includes(p.index) && !spread.allEqual) badges.push(`<span class="pill pill--best">${t('badge.lowunit')}</span>`);
      if (rank.highestSavings.includes(p.index)) badges.push(`<span class="pill pill--info">${t('badge.mostsave')}</span>`);
      if (isBest) badges.push(`<span class="pill pill--afford">${t('badge.bestaff')}</span>`);
      badges.push(pill(p.status));
      return `<article class="opt-card${isBest ? ' is-best' : ''}"><div class="opt-card__head"><span class="opt-card__name">${pname(p)}</span><div class="pills">${badges.join('')}</div></div>
        <dl class="kv"><dt>${t('card.size')}</dt><dd>${fmt.num(p.size)} ${UNITS[p.unit].label}</dd>
        <dt>${t('card.orig')}</dt><dd>${rp(p.original)}</dd>
        <dt>${t('card.eff')}</dt><dd>${rp(p.selling)}</dd>
        <dt>${t('card.save')}</dt><dd class="text-ok">${p.hasDiscount ? rp(p.savingsUnit) + ' (' + fmt.pct(p.savingsPct) + ')' : t('card.nodisc')}</dd>
        <dt>${tx('card.perbase', { base: fam.base })}</dt><dd>${unitTxt(p)}</dd>
        ${per100(p) ? `<dt>${tx('card.per100', { per: fam.perLabel })}</dt><dd>${per100(p)}</dd>` : ''}
        <dt>${tx('card.total', { qty: p.qty })}</dt><dd>${rp(p.total)}</dd>
        <dt>${t(p.status.within ? 'card.rem' : 'card.over')}</dt><dd class="${p.status.within ? 'text-ok' : 'text-over'}">${rp(p.status.within ? p.status.remaining : p.status.excess)}</dd>
        <dt>${t('card.used')}</dt><dd>${fmt.pct(p.status.utilization)}</dd></dl>
        <div class="meter meter--${p.status.utilization > 100 ? 'red' : p.status.utilization >= 80 ? 'amber' : 'ok'}"><span style="width:${Math.min(100, p.status.utilization)}%"></span></div></article>`;
    }).join('');

    const H = { prod: t('col.product'), eff: t('col.eff'), base: tx('col.perbase', { base: fam.base }), per: tx('col.perlabel', { per: fam.perLabel }), vs: t('col.vs'), sav: t('col.savings'), tot: t('col.total'), bud: t('col.budget') };
    const lbl = (h) => `data-label="${esc(h)}"`;
    const table = `<section class="panel"><h3>${t('cmp.title')}</h3>
      <p class="muted">${spread.allEqual ? t('cmp.equal') : tx('cmp.cheapest', { base: fam.base, h_names: nameList(rank.lowestUnit), p_pct: spread.pctCheaper, s_diff: spread.diffPer, per: fam.perLabel })}</p>
      <div class="table-wrap"><table class="stack"><thead><tr><th>${H.prod}</th><th>${H.eff}</th><th>${H.base}</th>${fam.per !== 1 ? `<th>${H.per}</th>` : ''}<th>${H.vs}</th><th>${H.sav}</th><th>${H.tot}</th><th>${H.bud}</th></tr></thead><tbody>
      ${ps.map((p) => `<tr${rank.lowestUnit.includes(p.index) && !spread.allEqual ? ' class="is-best"' : ''}><td ${lbl(H.prod)}>${pname(p)}</td><td ${lbl(H.eff)}>${rp(p.selling)}</td><td ${lbl(H.base)}>${unitTxt(p)}</td>${fam.per !== 1 ? `<td ${lbl(H.per)}>${fmt.rpSmart(p.unitPer)}</td>` : ''}<td ${lbl(H.vs)}>${approxEq(p.diffVsBest, 0) ? '–' : '+' + fmt.rpSmart(p.diffVsBest)}</td><td ${lbl(H.sav)}>${p.hasDiscount ? rp(p.totalSavings) : '–'}</td><td ${lbl(H.tot)}>${rp(p.total)}</td><td ${lbl(H.bud)}>${pill(p.status)}</td></tr>`).join('')}
      </tbody></table></div></section>`;

    const O = { prod: t('col.product'), packs: t('col.packsaff'), amt: t('col.amount'), left: t('col.left') };
    const opt = `<section class="panel"><h3>${t('opt.title')}</h3><p class="muted">${t('optd.intro')}</p><div class="table-wrap"><table class="stack"><thead><tr><th>${O.prod}</th><th>${O.packs}</th><th>${O.amt}</th><th>${O.left}</th></tr></thead><tbody>
      ${ps.map((p) => `<tr${rank.mostForBudget.includes(p.index) ? ' class="is-best"' : ''}><td ${lbl(O.prod)}>${pname(p)}</td><td ${lbl(O.packs)}>${p.packsAffordable}</td><td ${lbl(O.amt)}>${p.packsAffordable ? fmt.num(p.amountForBudget) + ' ' + fam.base : '–'}</td><td ${lbl(O.left)}>${rp(budget - p.packsAffordable * p.selling)}</td></tr>`).join('')}
      </tbody></table></div><p class="muted">${rank.mostForBudget.length ? tx('optd.most', { what: t('what.' + fam.base), h_names: nameList(rank.mostForBudget) }) : t('optd.none')}</p></section>`;

    return v + eq + recHtml + `<div class="cards3 n${ps.length}">${cards}</div>` + table + opt + breakdown(r.steps) + disclaimer();
  }

  function renderE(r) {
    const max = r.optimizer.maxPacks;
    const v = r.budget.within
      ? verdict('ok', tx('v.e.ok.title', { s_unit: r.perItem }), tx('v.e.ok.body', { packs: r.packs, qty: r.totalQty, m_total: r.totalSpending, m_rem: r.budget.remaining }))
      : verdict('over', tx('v.over.title', { m_exc: r.budget.excess }), tx('v.e.over.body', { packs: r.packs, m_total: r.totalSpending }) + (max >= 1 ? tx('v.e.over.max', { max }) : t('v.e.over.none')));
    const list = [
      { label: t('stat.spend'), value: rp(r.totalSpending), sub: `${r.packs} × ${rp(r.packagePrice)}` },
      { label: t('stat.qtyobt'), value: tx('stat.qtyobt.v', { qty: r.totalQty }), sub: tx('stat.qtyobt.sub', { per: r.itemsPerPack }) },
      { label: t('stat.effunit'), value: fmt.rpSmart(r.perItem), cls: 'green' },
      r.perBase != null
        ? { label: tx('stat.perbase', { base: r.famBase }), value: fmt.rpSmart(r.perBase), sub: tx('stat.perbase.sub', { n_total: r.totalAmount, base: r.famBase }) }
        : { label: t('stat.perbase.none'), value: '–', sub: t('stat.perbase.none.sub') }
    ];
    return v + stats(list) + budgetPanel(r.budget, 'bp.spend')
      + optimizerTable(t('opt.e.title'), tx('opt.e.intro', { max }),
        [{ h: t('col.packages'), f: (x) => x.qty }, { h: t('col.items'), f: (x) => x.items }, { h: t('col.total'), f: (x) => rp(x.total) }, { h: t('col.budget'), f: (x) => pill(x.status) }, { h: t('col.rem'), f: remCell }], r.optimizer.rows, true)
      + breakdown(r.steps) + disclaimer();
  }
  const RENDER = { A: renderA, B: renderB, C: renderC, D: renderD, E: renderE };

  /* ---------- page construction ---------- */
  function renderForm(k, vals) {
    BK = k;
    formEl(k).innerHTML = FORMS[k](vals || {});
    refreshRowTitles(k);
    state.P[k].errors = null;
    clearErrors(k);
  }
  function refreshRowTitles(k) {
    const rows = $$('.rowcard', formEl(k));
    rows.forEach((r, n) => { const el = $('.row-title', r); el.dataset.n = n + 1; el.textContent = t('row.product', { n: n + 1 }); });
    const wrap = $('.rows', formEl(k)), add = $('.add-row', formEl(k));
    if (add && wrap) add.hidden = rows.length >= +wrap.dataset.max;
  }
  const resultsBody = (k) => $('.results-body', panel(k));
  const emptyHtml = () => `<div class="empty"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5M4 19h16M8 15v-4M12 15V8M16 15v-6"/></svg><p><strong data-i18n="res.empty.t">${t('res.empty.t')}</strong><br><span data-i18n-html="res.empty.d">${t('res.empty.d')}</span></p></div>`;

  function buildPanel(k) {
    const sec = document.createElement('section');
    sec.className = 'analysis-panel'; sec.id = 'page-' + k; sec.hidden = true;
    sec.innerHTML = `<div class="container">
      <div class="analyzer-grid">
        <div class="card">
          <div class="form-head"><span class="step-badge step-badge--sm">2</span><h2 class="h3" data-i18n="form.title">${t('form.title')}</h2></div>
          <div class="error-summary" role="alert" hidden></div>
          <form id="form-${k}" novalidate></form>
          <div class="actions">
            <button type="submit" form="form-${k}" class="btn btn--accent calc-btn" data-i18n="btn.calc">${t('btn.calc')}</button>
            <button type="button" class="btn btn--secondary example-btn" data-i18n="btn.example">${t('btn.example')}</button>
            <button type="button" class="btn btn--ghost reset-btn" data-i18n="btn.reset">${t('btn.reset')}</button>
          </div>
        </div>
        <aside class="card card--tint">
          <h3 data-i18n="tip.title">${t('tip.title')}</h3>
          <p class="muted" data-i18n="scn.${k}.tip">${t('scn.' + k + '.tip')}</p>
          <div class="tip-example"><strong data-i18n="tip.example">${t('tip.example')}</strong> <span data-i18n="scn.${k}.example">${t('scn.' + k + '.example')}</span></div>
        </aside>
      </div>
      <section class="results-sec">
        <div class="section__head"><span class="step-badge">3</span><div><h2 tabindex="-1" class="res-title" data-i18n="res.title">${t('res.title')}</h2><p class="muted" data-i18n="res.sub">${t('res.sub')}</p></div></div>
        <div class="results-body" aria-live="polite">${emptyHtml()}</div>
      </section></div>`;
    $('#analysisBody').appendChild(sec);
    renderForm(k);
    formEl(k).addEventListener('submit', (e) => { e.preventDefault(); onSubmit(k); });
    $('.example-btn', sec).addEventListener('click', () => renderForm(k, examples(k)));
    $('.reset-btn', sec).addEventListener('click', () => { renderForm(k); resultsBody(k).innerHTML = emptyHtml(); state.P[k].res = null; state.P[k].input = null; });
  }

  function showResult(k, res, focus) {
    state.P[k].res = res;
    resultsBody(k).innerHTML = RENDER[k](res);
    if (focus) {
      const h = $('.res-title', panel(k));
      h.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      h.focus({ preventScroll: true });
    }
  }
  function run(k, input, focus) {
    const res = CALC[k]({ ...input, budget: state.budget });
    if (!res.ok) { showErrors(k, k === 'E' ? mapErrorsE(res.errors) : res.errors, focus); return false; }
    clearErrors(k); state.P[k].errors = null; state.P[k].input = input;
    showResult(k, res, focus);
    return true;
  }
  function onSubmit(k) {
    if (!state.budget) { budgetError('berr.needed', true); return; }
    const raw = rawIssues(k);
    if (raw.length) { showErrors(k, raw, true); return; }
    const btn = $('.calc-btn', panel(k));
    btn.classList.add('is-loading'); btn.disabled = true; btn.textContent = t('btn.calcing');
    setTimeout(() => {
      run(k, collect(k), true);
      btn.classList.remove('is-loading'); btn.disabled = false; btn.textContent = t('btn.calc');
    }, 350);
  }

  /* ---------- budget (shared by every page) ---------- */
  function budgetError(key, focus) {
    state.berr = key;
    const wrap = $('#budgetInput').closest('.field'), el = $('#budgetError');
    if (!key) { wrap.classList.remove('has-error'); el.hidden = true; el.textContent = ''; return; }
    wrap.classList.add('has-error'); el.textContent = t(key); el.hidden = false;
    if (focus) { $('#budget').scrollIntoView({ behavior: 'smooth', block: 'center' }); $('#budgetInput').focus({ preventScroll: true }); }
  }
  function renderBudgetState() {
    $('#budgetState').textContent = state.budget ? tx('budget.state.set', { m_b: state.budget }) : t('budget.state.none');
    $('#budgetState').classList.toggle('is-set', !!state.budget);
    const b = $('#budgetSet'); b.dataset.i18n = state.budget ? 'budget.update' : 'budget.set'; b.textContent = t(b.dataset.i18n);
    if (state.berr) $('#budgetError').textContent = t(state.berr);
  }
  function setBudget(e) {
    e.preventDefault();
    const raw = $('#budgetInput').value.trim();
    const val = parse.money(raw);
    let key = null;
    if (raw === '') key = 'berr.empty';
    else if (!/^[\d.\s,]+$/.test(raw)) key = 'berr.format';
    else if (!positive(val)) key = 'berr.zero';
    if (key) { budgetError(key, false); return; }
    budgetError(null);
    state.budget = val;
    $('#budgetInput').value = fmt.int(val);
    renderBudgetState();
    // The budget is global: every analysis that already has a result is re-evaluated at once.
    KEYS.forEach((k) => { if (state.P[k].input) run(k, state.P[k].input, false); });
    goToNextStep();
  }
  // On a phone nothing visible changes after "Set budget" (the keyboard stays open and the next step
  // is below the screen), so close the keyboard and move to the next step.
  function goToNextStep() {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const k = KEY_OF[state.route];
    let target = null;
    if (!k) target = $('#analyses');                                   // dashboard: show the analysis cards
    else if (!state.P[k].res) target = $('.card', panel(k));           // analysis page without a result: show the form
    if (target) setTimeout(() => target.scrollIntoView({ behavior: smooth, block: 'start' }), 60);
  }
  const formatMoneyInput = (el) => { const d = el.value.replace(/\D/g, '').slice(0, 12); el.value = d ? fmt.int(parseInt(d, 10)) : ''; };

  /* ---------- routing (hash based, works on any static host) ---------- */
  const currentRoute = () => location.hash.replace(/^#\/?/, '').replace(/\/$/, '');
  function updateTitle() {
    const k = KEY_OF[state.route];
    document.title = k ? t('title.page', { page: t('scn.' + k + '.page') }) : t('title.dashboard');
  }
  function updateHead(k) {
    $('#pageTitle').dataset.i18n = 'scn.' + k + '.page';
    $('#pageDesc').dataset.i18n = 'scn.' + k + '.intro';
    $('#pageTitle').textContent = t('scn.' + k + '.page');
    $('#pageDesc').textContent = t('scn.' + k + '.intro');
    $$('#analysisSwitch a').forEach((a) => { if (a.dataset.key === k) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  function route() {
    const r = currentRoute();
    state.route = r;
    const k = KEY_OF[r];
    const onPage = !!k;
    $('#hero').hidden = onPage; $('#dashBody').hidden = onPage;
    $('#analysisHead').hidden = !onPage; $('#analysisBody').hidden = !onPage;
    $('#budget').classList.toggle('is-compact', onPage);
    if (onPage) {
      KEYS.forEach((x) => { panel(x).hidden = x !== k; });
      updateHead(k);
      window.scrollTo({ top: 0, behavior: 'instant' });
      $('#pageTitle').focus({ preventScroll: true });
    } else {
      const target = { how: '#how', about: '#about', analyses: '#analyses' }[r];
      if (target) requestAnimationFrame(() => $(target).scrollIntoView({ block: 'start' }));
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }
    $$('#navLinks a').forEach((a) => {
      const on = a.dataset.route === r || (a.dataset.route === 'analyses' && onPage) || (a.dataset.route === '' && r === '' );
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    updateTitle();
  }

  /* ---------- language switching: translate in place, never rebuild inputs ---------- */
  function applyLang() {
    document.documentElement.lang = I.getLang();
    applyStatic(document);
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === I.getLang())));
    renderBudgetState();
    KEYS.forEach((k) => {
      const P = state.P[k];
      refreshRowTitles(k);
      if (P.errors) showErrors(k, P.errors, false);
      if (P.res) resultsBody(k).innerHTML = RENDER[k](P.res);
    });
    if (KEY_OF[state.route]) updateHead(KEY_OF[state.route]);
    updateTitle();
  }

  function init() {
    // dashboard cards and "other analyses" links
    $('#dashCards').innerHTML = KEYS.map((k) => `<a class="dash-card" href="#/${ROUTE_OF[k]}">${svg(k)}<span class="scn__title" data-i18n="scn.${k}.title">${t('scn.' + k + '.title')}</span><span class="scn__desc" data-i18n="scn.${k}.desc">${t('scn.' + k + '.desc')}</span><span class="dash-card__go" data-i18n="card.open">${t('card.open')}</span></a>`).join('');
    $('#analysisSwitch').innerHTML = `<span class="muted" data-i18n="other.analyses">${t('other.analyses')}</span>` + KEYS.map((k) => `<a href="#/${ROUTE_OF[k]}" data-key="${k}" data-i18n="scn.${k}.title">${t('scn.' + k + '.title')}</a>`).join('');
    KEYS.forEach(buildPanel);

    $('#budgetForm').addEventListener('submit', setBudget);
    $('.lang').addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b) { I.setLang(b.dataset.lang); applyLang(); } });
    $('.skip-link').addEventListener('click', (e) => { e.preventDefault(); $('#budgetInput').focus(); });

    document.addEventListener('input', (e) => {
      const el = e.target;
      if (el.classList && el.classList.contains('money')) formatMoneyInput(el);
      const fieldEl = el.closest && el.closest('.field.has-error');
      if (fieldEl) { fieldEl.classList.remove('has-error'); const p = $('.error', fieldEl); if (p) p.hidden = true; if (el.id === 'budgetInput') state.berr = null; }
    });
    document.addEventListener('change', (e) => {
      if (e.target.name === 'mode') $$('[data-show]', e.target.form).forEach((d) => { d.hidden = d.dataset.show !== e.target.value; });
    });
    document.addEventListener('click', (e) => {
      const st = e.target.closest('[data-step]');
      if (st) {
        const inp = document.getElementById(st.dataset.for);
        const cur = parse.int(inp.value); inp.value = Math.max(1, (isNaN(cur) ? 1 : cur) + +st.dataset.step);
        return;
      }
      const act = e.target.closest('[data-action]');
      if (!act) return;
      const f = act.closest('form'); if (!f) return;
      const k = f.id.replace('form-', '');
      const rows = $('.rows', f);
      if (act.dataset.action === 'add-row') {
        if ($$('.rowcard', rows).length >= +rows.dataset.max) return;
        BK = k;
        rows.insertAdjacentHTML('beforeend', rows.dataset.kind === 'D' ? rowD(newKey(), {}, true) : rowC(newKey(), {}, true));
        refreshRowTitles(k); $('input', rows.lastElementChild).focus();
      }
      if (act.dataset.action === 'remove-row') {
        if ($$('.rowcard', rows).length <= +rows.dataset.min) return;
        act.closest('.rowcard').remove(); refreshRowTitles(k);
      }
    });

    const toggle = $('#navToggle'), links = $('#navLinks');
    toggle.addEventListener('click', () => { const o = links.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(o)); });
    links.addEventListener('click', (e) => { if (e.target.tagName === 'A') { links.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); } });

    window.addEventListener('hashchange', route); // browser back / forward
    applyLang();
    route();
    window.WorthItReady = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(typeof window !== 'undefined' ? window : globalThis);
