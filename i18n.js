/* =========================================================================
   PELANGI — Bilingual copy (EN / ID) + persistent language toggle
   Usage: <span data-i18n="hero.lead"></span>
          data-i18n-html for rich content, data-i18n-attr="placeholder|aria-label;key"
   ========================================================================= */

const I18N = {
  /* ---------- NAV ---------- */
  "nav.home":     { en: "Home",            id: "Beranda" },
  "nav.about":    { en: "About",           id: "Tentang" },
  "nav.process":  { en: "Craftsmanship",   id: "Pengerjaan" },
  "nav.catalog":  { en: "Catalog",         id: "Katalog" },
  "nav.gallery":  { en: "Projects",        id: "Proyek" },
  "nav.contact":  { en: "Contact",         id: "Kontak" },
  "nav.wa":       { en: "WhatsApp",        id: "WhatsApp" },

  /* ---------- HERO ---------- */
  "hero.eyebrow": { en: "Solid Teak · Handmade in Bali", id: "Jati Solid · Dibuat di Bali" },
  "hero.title":   {
    en: "Heirloom furniture,<br>carved from <em class='serif-italic'>solid teak</em>.",
    id: "Furnitur warisan,<br>dari <em class='serif-italic'>jati solid</em> pilihan."
  },
  "hero.lead":    {
    en: "Bespoke pieces for villas and boutique properties — built by hand from grade-A Javanese teak, finished to last generations.",
    id: "Karya custom untuk villa dan properti butik — dikerjakan tangan dari jati Jawa grade A, untuk bertahan lintas generasi."
  },
  "hero.cta1":    { en: "Discuss your piece", id: "Diskusikan karya Anda" },
  "hero.cta2":    { en: "Explore the catalog", id: "Lihat katalog" },
  "hero.s1n":     { en: "20+ yrs",  id: "20+ thn" },
  "hero.s1l":     { en: "Joinery craft", id: "Keahlian kayu" },
  "hero.s2n":     { en: "Grade A",  id: "Grade A" },
  "hero.s2l":     { en: "Solid teak only", id: "Hanya jati solid" },
  "hero.s3n":     { en: "100%",     id: "100%" },
  "hero.s3l":     { en: "Made to order", id: "Custom pesanan" },
  "hero.fallback":{ en: "Signature Lounge Chair — 3D preview", id: "Kursi Lounge Andalan — pratinjau 3D" },

  /* ---------- MARQUEE / trust ---------- */
  "trust.eyebrow": { en: "Furnishing Bali's finest addresses", id: "Mengisi alamat-alamat terbaik di Bali" },
  "trust.label":  { en: "Trusted by the island's <span class='accent'>most celebrated</span><br>villas &amp; resorts", id: "Dipercaya villa &amp; resort<br><span class='accent'>paling terkemuka</span> di pulau ini" },

  /* ---------- ABOUT ---------- */
  "about.eyebrow":{ en: "Who we are", id: "Tentang kami" },
  "about.title":  { en: "A workshop where wood is given a second life.", id: "Bengkel tempat kayu diberi kehidupan kedua." },
  "about.p1":     {
    en: "We are a family-run atelier of carpenters working solid Javanese teak — the most durable hardwood in the region. We do not flat-pack, veneer, or compromise. Every joint is cut to fit, every surface hand-finished.",
    id: "Kami adalah atelier keluarga yang mengolah jati Jawa solid — kayu keras paling tahan lama di kawasan ini. Tanpa flat-pack, tanpa veneer, tanpa kompromi. Setiap sambungan dipotong presisi, setiap permukaan dihaluskan tangan."
  },
  "about.p2":     {
    en: "Pelangi Art Shop is a furniture company founded in 2005 in Bali. We create furniture for people who measure value in decades: villa owners, hotel owners, restaurant owners, and clients who want one quality piece, not ten that won't last.",
    id: "Pelangi Art Shop adalah perusahaan furnitur yang didirikan pada tahun 2005 di Bali. Kami menciptakan furnitur untuk mereka yang menilai dalam hitungan dekade: pemilik villa, pemilik hotel, pemilik restoran, dan klien yang menginginkan satu karya berkualitas, bukan sepuluh yang cepat rusak."
  },
  "about.p3":     {
    en: "We have been trusted by some of Bali's most popular villa and resort owners. Our fast, efficient, and reliable teamwork is why Pelangi is the perfect partner for your business.",
    id: "Kami telah dipercaya oleh beberapa pemilik villa dan resort paling populer di Bali. Kerja sama tim kami yang cepat, efisien, dan andal adalah alasan mengapa Pelangi menjadi mitra yang tepat untuk bisnis Anda."
  },
  "about.q":      { en: "“The teak chooses the piece. We only listen.”", id: "“Kayu jati memilih bentuknya. Kami hanya mendengarkan.”" },
  "about.qby":    { en: "— Workshop philosophy", id: "— Filosofi bengkel" },
  "about.ph":     { en: "Workshop & team photo", id: "Foto bengkel & tim" },
  "about.gallery":{ en: "From the workshop floor", id: "Dari lantai bengkel" },

  /* ---------- WHY CHOOSE US ---------- */
  "why.eyebrow":  { en: "Our Business Value", id: "Nilai Bisnis Kami" },
  "why.title":    { en: "Why choose us?", id: "Mengapa memilih kami?" },
  "why.lead":     { en: "Two decades of joinery, honest materials, and a team that treats every commission like its own home. Here's what working with Pelangi gives you.", id: "Dua dekade keahlian kayu, material yang jujur, dan tim yang memperlakukan setiap pesanan seperti rumah sendiri. Inilah yang Anda dapatkan saat bekerja dengan Pelangi." },
  "why.i1":       { en: "Bespoke, creative designs", id: "Desain bespoke yang kreatif" },
  "why.i2":       { en: "Professional team, 20+ years", id: "Tim profesional, 20+ tahun" },
  "why.i3":       { en: "Fast & quality workmanship", id: "Pengerjaan cepat & berkualitas" },
  "why.i4":       { en: "Built with love & care", id: "Dibuat dengan cinta & perhatian" },
  "why.i5":       { en: "Grade-A solid teak only", id: "Hanya jati solid Grade-A" },
  "why.i6":       { en: "And many more", id: "Dan banyak lagi" },

  /* ---------- PROCESS ---------- */
  "proc.eyebrow": { en: "Process & Craftsmanship", id: "Proses & Pengerjaan" },
  "proc.title":   { en: "Four stages, no shortcuts.", id: "Empat tahap, tanpa jalan pintas." },
  "proc.lead":    { en: "From raw log to oiled finish, each piece passes through the same disciplined hands.", id: "Dari gelondongan hingga finishing minyak, setiap karya melewati tangan yang sama dan disiplin." },
  "proc.1t":      { en: "Wood selection", id: "Pemilihan kayu" },
  "proc.1d":      { en: "Grade-A solid teak, kiln-dried and chosen for grain, stability, and character.", id: "Jati solid grade A, dikeringkan oven, dipilih dari serat, kestabilan, dan karakternya." },
  "proc.2t":      { en: "Joinery & build", id: "Sambungan & rakit" },
  "proc.2d":      { en: "Traditional mortise-and-tenon joints, cut to fit — strength without metal fasteners.", id: "Sambungan pasak tradisional yang presisi — kuat tanpa baut logam." },
  "proc.3t":      { en: "Shaping & sanding", id: "Pembentukan & amplas" },
  "proc.3d":      { en: "Hand-shaped curves and progressive sanding until the surface reads like silk.", id: "Lekuk dibentuk tangan dan diamplas bertahap hingga permukaan selembut sutra." },
  "proc.4t":      { en: "Natural finishing", id: "Finishing alami" },
  "proc.4d":      { en: "Penetrating natural oils that deepen the grain and let the teak breathe and age beautifully.", id: "Minyak alami yang meresap, mempertegas serat dan membuat jati menua dengan indah." },

  /* ---------- CATALOG PREVIEW ---------- */
  "cat.eyebrow":  { en: "Catalog", id: "Katalog" },
  "cat.title":    { en: "Five collections, endlessly bespoke.", id: "Lima koleksi, sepenuhnya custom." },
  "cat.lead":     { en: "Browse signature forms — then make them yours in size, finish, and detail.", id: "Telusuri bentuk andalan — lalu sesuaikan ukuran, finishing, dan detailnya." },
  "cat.viewall":  { en: "View full catalog", id: "Lihat katalog lengkap" },
  "cat.view":     { en: "View collection", id: "Lihat koleksi" },
  "cat.sofa":     { en: "Modern Sofas", id: "Sofa Modern" },
  "cat.sofa.d":   { en: "Low, grounded frames in solid teak with custom upholstery.", id: "Rangka rendah jati solid dengan upholstery custom." },
  "cat.chair":    { en: "Chairs", id: "Kursi" },
  "cat.chair.d":  { en: "Lounge, dining, and accent chairs shaped by hand.", id: "Kursi lounge, makan, dan aksen yang dibentuk tangan." },
  "cat.table":    { en: "Tables", id: "Meja" },
  "cat.table.d":  { en: "Dining and coffee tables on live-edge or clean slabs.", id: "Meja makan dan kopi dengan tepi natural atau bidang rapi." },
  "cat.storage":  { en: "Cabinets & Storage", id: "Lemari & Storage" },
  "cat.storage.d":{ en: "Sideboards, wardrobes, and shelving built to architecture.", id: "Bufet, lemari, dan rak yang menyatu dengan arsitektur." },
  "cat.bed":      { en: "Bedframes", id: "Bedframe" },
  "cat.bed.d":    { en: "Headboards and platforms with quiet, solid presence.", id: "Headboard dan platform dengan kehadiran solid yang tenang." },
  "cat.items":    { en: "pieces", id: "produk" },

  /* ---------- GALLERY PREVIEW ---------- */
  "gal.eyebrow":  { en: "Selected Projects", id: "Proyek Pilihan" },
  "gal.title":    { en: "Living rooms that earned their teak.", id: "Ruang yang pantas untuk jatinya." },
  "gal.lead":     { en: "Completed installations in villas and boutique stays across Bali and beyond.", id: "Instalasi selesai di villa dan penginapan butik di Bali dan sekitarnya." },
  "gal.viewall":  { en: "See all projects", id: "Lihat semua proyek" },
  "pg.cap1":      { en: "Villa living room · Ubud", id: "Ruang keluarga villa · Ubud" },
  "pg.cap2":      { en: "Bedframe · Seminyak suite", id: "Bedframe · Suite Seminyak" },
  "pg.cap3":      { en: "Teak dining set · Canggu", id: "Set makan jati · Canggu" },
  "pg.cap4":      { en: "Lounge chair · Uluwatu", id: "Kursi lounge · Uluwatu" },
  "pg.cap5":      { en: "Lumbung sideboard · Sanur", id: "Bufet Lumbung · Sanur" },

  /* ---------- TESTIMONIAL ---------- */
  "test.eyebrow": { en: "In their words", id: "Kata mereka" },
  "test.q":       {
    en: "“We furnished an entire villa with Pelangi. Two years of salt air and humidity, and every piece looks better than the day it arrived. This is furniture you hand down.”",
    id: "“Kami mengisi satu villa penuh dengan Pelangi. Dua tahun udara laut dan lembap, setiap karya tampak lebih indah dari hari pertama. Ini furnitur yang diwariskan.”"
  },
  "test.by":      { en: "Marianne D.", id: "Marianne D." },
  "test.role":    { en: "Villa owner · Ubud", id: "Pemilik Villa · Ubud" },
  "test.q2":      {
    en: "“Honest materials, real craftsmanship, and a team that actually answers on WhatsApp. Rare combination.”",
    id: "“Material jujur, pengerjaan nyata, dan tim yang benar-benar membalas di WhatsApp. Kombinasi yang langka.”"
  },
  "test.by2":     { en: "Andreas K.", id: "Andreas K." },
  "test.role2":   { en: "Boutique hotelier · Canggu", id: "Hotelier butik · Canggu" },

  /* ---------- CTA BAND ---------- */
  "cta.eyebrow":  { en: "Start a commission", id: "Mulai pesanan" },
  "cta.title":    { en: "Tell us what you're imagining.", id: "Ceritakan yang Anda bayangkan." },
  "cta.lead":     { en: "Send a photo, a sketch, or a room measurement. We'll reply on WhatsApp with ideas, timeline, and a clear quote.", id: "Kirim foto, sketsa, atau ukuran ruangan. Kami balas via WhatsApp dengan ide, estimasi waktu, dan penawaran jelas." },
  "cta.btn":      { en: "Chat with the workshop", id: "Chat dengan bengkel" },

  "wa.float":      { en: "Chat with us", id: "Chat dengan kami" },

  /* ---------- FOOTER ---------- */
  "foot.tag":     { en: "Custom solid-teak furniture, handmade in Bali for villas and boutique properties worldwide.", id: "Furnitur jati solid custom, dibuat tangan di Bali untuk villa dan properti butik di seluruh dunia." },
  "foot.explore": { en: "Explore", id: "Jelajah" },
  "foot.visit":   { en: "Visit", id: "Kunjungi" },
  "foot.hours":   { en: "Mon–Sat · 9.00–17.00 WITA", id: "Sen–Sab · 09.00–17.00 WITA" },
  "foot.rights":  { en: "© 2026 Pelangi Art Shop. Crafted in Bali.", id: "© 2026 Pelangi Art Shop. Dibuat di Bali." },
  "foot.wa":      { en: "Made-to-order · Reply within 24h", id: "Custom pesanan · Balas dalam 24 jam" },

  /* ---------- CATALOG PAGE ---------- */
  "cp.eyebrow":   { en: "The Catalog", id: "Katalog" },
  "cp.title":     { en: "Signature pieces, made to your room.", id: "Karya andalan, dibuat untuk ruang Anda." },
  "cp.lead":      { en: "Every item below is a starting point. Sizes, finishes, and upholstery are tailored per commission — message us with the piece name to begin.", id: "Setiap item di bawah adalah titik awal. Ukuran, finishing, dan upholstery disesuaikan per pesanan — kirim pesan dengan nama produk untuk memulai." },
  "cp.ask":       { en: "Ask via WhatsApp", id: "Tanya via WhatsApp" },
  "cp.note":      { en: "No public pricing — each piece is quoted to spec.", id: "Tanpa harga publik — setiap karya dihitung sesuai spesifikasi." },
  "cp.dl.eyebrow":{ en: "Download Catalogs", id: "Unduh Katalog" },
  "cp.dl.title":  { en: "Take the full collections with you.", id: "Bawa koleksi lengkap bersama Anda." },
  "cp.dl.sub":    { en: "Complete photo catalogs — browse offline or share them with your designer.", id: "Katalog foto lengkap — lihat offline atau bagikan ke desainer Anda." },
  "cp.dl.get":    { en: "Download PDF", id: "Unduh PDF" },
  "cp.dl.pages":  { en: "pages", id: "halaman" },
  "cp.dl.section":{ en: "Download catalog", id: "Unduh katalog" },

  /* product descriptions */
  "p.sofa1.d":  { en: "Low-slung three-seater on a solid teak plinth, with deep linen cushions.", id: "Sofa tiga dudukan rendah di atas plinth jati solid, dengan bantal linen empuk." },
  "p.sofa2.d":  { en: "Compact two-seater for reading nooks and verandahs.", id: "Loveseat ringkas untuk sudut baca dan teras." },
  "p.sofa3.d":  { en: "Modular sectional — arrange to fit any open-plan villa.", id: "Sofa modular — atur sesuai ruang villa terbuka." },
  "p.chair1.d": { en: "Our signature lounge chair, hand-shaped arms and angled back.", id: "Kursi lounge andalan kami, lengan dibentuk tangan dan sandaran miring." },
  "p.chair2.d": { en: "Stackable dining chair with a sculpted, comfortable seat.", id: "Kursi makan dengan dudukan terpahat yang nyaman." },
  "p.chair3.d": { en: "Woven-back accent chair that anchors a corner.", id: "Kursi aksen dengan sandaran anyam untuk mempercantik sudut." },
  "p.table1.d": { en: "Seats eight on a single solid-teak slab top.", id: "Muat delapan orang di atas bidang papan jati solid utuh." },
  "p.table2.d": { en: "Grounded coffee table with a soft chamfered edge.", id: "Meja kopi kokoh dengan tepi serong yang halus." },
  "p.table3.d": { en: "Live-edge console that keeps the tree's natural line.", id: "Konsol tepi natural yang mempertahankan garis alami kayu." },
  "p.store1.d": { en: "Four-door sideboard with hand-cut finger-pull fronts.", id: "Bufet empat pintu dengan tarikan jari yang dipahat tangan." },
  "p.store2.d": { en: "Full wardrobe built to your ceiling and floor plan.", id: "Lemari penuh dibuat sesuai tinggi langit-langit dan denah ruang." },
  "p.store3.d": { en: "Open shelving system, scaled to the wall.", id: "Sistem rak terbuka, disesuaikan dengan dinding." },
  "p.bed1.d":   { en: "Floating platform bed with an integrated nightstand ledge.", id: "Ranjang platform melayang dengan tepi nakas menyatu." },
  "p.bed2.d":   { en: "Hand-carved teak frame with intricate headboard and footboard panels.", id: "Rangka jati ukir tangan dengan panel kepala dan kaki ranjang yang detail." },

  /* ---------- GALLERY PAGE ---------- */
  "gp.eyebrow":   { en: "Completed Projects", id: "Proyek Selesai" },
  "gp.title":     { en: "Real rooms, real teak.", id: "Ruang nyata, jati nyata." },
  "gp.lead":      { en: "A selection of finished installations. Tap any image to view it larger.", id: "Pilihan instalasi yang telah selesai. Ketuk gambar untuk memperbesar." },
  "gp.all":       { en: "All", id: "Semua" },

  /* ---------- CONTACT PAGE ---------- */
  "co.eyebrow":   { en: "Contact & Location", id: "Kontak & Lokasi" },
  "co.title":     { en: "Let's build something lasting.", id: "Mari membuat yang bertahan lama." },
  "co.lead":      { en: "The fastest way to reach the workshop is WhatsApp. Send a message and we'll guide you from idea to finished piece.", id: "Cara tercepat menghubungi bengkel adalah WhatsApp. Kirim pesan dan kami pandu dari ide hingga karya jadi." },
  "co.wa.t":      { en: "WhatsApp", id: "WhatsApp" },
  "co.wa.d":      { en: "Quotes, questions, and custom requests — we reply within 24 hours.", id: "Penawaran, pertanyaan, dan permintaan custom — kami balas dalam 24 jam." },
  "co.addr.t":    { en: "Workshop", id: "Bengkel" },
  "co.addr.d":    { en: "Jl. Teuku Umar Barat No.130, Kerobokan Kelod,<br>Badung, Bali 80361, Indonesia", id: "Jl. Teuku Umar Barat No.130, Kerobokan Kelod,<br>Badung, Bali 80361, Indonesia" },
  "co.hours.t":   { en: "Opening hours", id: "Jam operasional" },
  "co.hours.d":   { en: "Monday – Saturday<br>9.00 – 17.00 WITA", id: "Senin – Sabtu<br>09.00 – 17.00 WITA" },
  "co.map":       { en: "Map — Kerobokan workshop location", id: "Peta — lokasi bengkel Kerobokan" },
  "co.dir":       { en: "Open in Maps", id: "Buka di Maps" }
};

const PELANGI_LANG = {
  current: localStorage.getItem("pelangi_lang") || "en",

  apply(lang) {
    this.current = lang;
    localStorage.setItem("pelangi_lang", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const entry = I18N[el.getAttribute("data-i18n")];
      if (!entry) return;
      const val = entry[lang] ?? entry.en;
      if (el.hasAttribute("data-i18n-html") || /<[a-z]/i.test(val)) el.innerHTML = val;
      else el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      // format: "attr;key" or "attr;key|attr2;key2"
      el.getAttribute("data-i18n-attr").split("|").forEach(pair => {
        const [attr, key] = pair.split(";");
        const entry = I18N[key];
        if (entry) el.setAttribute(attr, entry[lang] ?? entry.en);
      });
    });

    // toggle button states
    document.querySelectorAll(".lang-toggle button").forEach(b => {
      b.classList.toggle("on", b.dataset.lang === lang);
    });

    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  },

  t(key) {
    const e = I18N[key];
    return e ? (e[this.current] ?? e.en) : "";
  }
};

window.I18N = I18N;
window.PELANGI_LANG = PELANGI_LANG;
