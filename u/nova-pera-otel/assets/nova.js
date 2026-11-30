/* Nova Pera 3D Otel — oda verisi, fiyat/müsaitlik modeli ve sayfa davranışları.
   KURGUSAL işletme · statik prototip: veriler örnektir, ağ bağlantısı yoktur. */
(function (w, d) {
  "use strict";
  var A = w.Ajans, T = A.tarih;
  var G = w.AJANS_GORSEL || {};
  var IMG = function (ad, gen) { return "assets/img/" + ad + "-" + gen + ".webp"; };

  var ODALAR = [
    { id: "pera-oda", ad: "Pera Oda", m2: 24, kisi: 2, yatak: "King · 180 × 200 cm", manzara: "Sakin iç avlu", taban: 5200, doluluk: 22,
      foto: ["ahsap-yatak-odasi-perde", "orkide-abajur-detay", "yuvarlak-aynali-banyo"],
      ozet: "Sıcak ahşap paneller, gizli şerit aydınlatma ve ince perdeli geniş pencere. Şehirden sonra iyi bir uyku için sadeleştirilmiş oda.",
      olanak: ["Yağmur duşu", "Gizli şerit aydınlatma", "Blackout + ince perde", "Çalışma köşesi", "Sessiz mini bar", "Hızlı Wi-Fi"],
      yerlesim: [["Yatak", "King 180 × 200 cm, pencere duvarına dönük"], ["Komodinler", "İki yanda, abajurlu"], ["Çalışma köşesi", "Pencere kenarında, 120 cm tezgâh"], ["Banyo", "Yuvarlak aynalı, yağmur duşlu"], ["Toplam alan", "24 m² · 4,8 × 5,0 m"]] },
    { id: "calisma-suit", ad: "Çalışma Süiti", m2: 36, kisi: 3, yatak: "King + kanepe yatak", manzara: "Şehir silueti", taban: 7400, doluluk: 30,
      foto: ["calisma-masali-suit-oda", "oturma-alani-balkon-isigi", "yuvarlak-aynali-banyo"],
      ozet: "Ahşap bölmeyle ayrılmış yatak ve çalışma alanı. Uzun kalanlar için geniş masa, ayrı oturma köşesi ve üç kişiye kadar konaklama.",
      olanak: ["Ayrı çalışma alanı", "Geniş çalışma masası", "Kanepe yatak", "Akıllı televizyon", "Nespresso", "Yastık menüsü"],
      yerlesim: [["Yatak", "King 180 × 200 cm, ahşap bölmenin arkasında"], ["Çalışma masası", "Bölme önünde, 160 cm"], ["Televizyon", "Bölme duvarında, her iki alandan görünür"], ["Oturma köşesi", "Kanepe yatak + oval sehpa"], ["Toplam alan", "36 m² · 6,0 × 6,0 m"]] },
    { id: "balkon-suit", ad: "Balkon Süit", m2: 48, kisi: 2, yatak: "King · 200 × 200 cm", manzara: "Tarihi yarımada yönü (temsili)", taban: 9800, doluluk: 36,
      foto: ["oturma-alani-balkon-isigi", "ayasofya-teras-manzara", "orkide-abajur-detay"],
      ozet: "Koyu yeşil kanepe, oval sehpa ve balkona açılan cam kapı. Akşamüstü ışığını yakalamak için ayrı oturma salonu.",
      olanak: ["Balkona açılan cam kapı", "Ayrı oturma salonu", "Karşılama şarabı", "Kahvaltı dahil", "Gece servisi", "Geç çıkış önceliği"],
      yerlesim: [["Yatak", "King 200 × 200 cm, orkideli yan sehpalı"], ["Oturma salonu", "Koyu yeşil kanepe + oval sehpa"], ["Balkon", "Cam kapıdan geçilir, 2 sandalye"], ["Banyo", "Çift lavabo, yuvarlak aynalar"], ["Toplam alan", "48 m² · 6,4 × 7,5 m"]] }
  ];
  var EKSTRALAR = [
    { id: "kahvalti", ad: "Mahalle kahvaltısı", acik: "Teras katında, yerel üreticilerden", tutar: 650, birim: "kisi-gece" },
    { id: "vip", ad: "VIP hızlı giriş / çıkış", acik: "Kimlik ön kaydı, anahtar odada, 5 dk çıkış", tutar: 900, birim: "konaklama" },
    { id: "transfer", ad: "Havalimanı karşılama", acik: "İstanbul Havalimanı'ndan özel araç, tek yön", tutar: 2400, birim: "konaklama" },
    { id: "gec", ad: "Geç çıkış (16:00)", acik: "Müsaitliğe bağlı onaylanır", tutar: 1200, birim: "konaklama" }
  ];
  var KUR = 38;   // örnek kur (1 € = 38 ₺): yalnızca bilgilendirme amaçlı
  var SEZON = [0.86, 0.84, 0.92, 1.08, 1.12, 1.22, 1.26, 1.26, 1.18, 1.1, 0.96, 1.06];

  function karma(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15; return (h >>> 0) % 100; }
  function oda(id) { return ODALAR.filter(function (o) { return o.id === id; })[0] || ODALAR[0]; }
  /* Gecelik fiyat (KDV dahil) ya da null = dolu. Sezon × hafta sonu × yılbaşı; doluluk deterministik örnek veridir. */
  function fiyat(o, iso) {
    if (karma(o.id + iso) < o.doluluk) return null;
    var k = SEZON[T.ayr(iso).getMonth()] * (T.haftaSonu(iso) ? 1.18 : 1);
    if (iso.slice(5) >= "12-29" || iso.slice(5) <= "01-01") k *= 1.5;
    return Math.round(o.taban * k / 50) * 50;
  }
  function enDusuk(o) { var m = Infinity; for (var i = 1; i <= 45; i++) { var f = fiyat(o, T.ekle(T.bugun(), i)); if (f && f < m) m = f; } return m; }
  function geceler(o, giris, cikis) { var x = [], f; for (var t = giris; t < cikis; t = T.ekle(t, 1)) { f = fiyat(o, t); if (f === null) return null; x.push({ tarih: t, fiyat: f }); } return x; }
  function hesapla(o, giris, cikis, kisi, secili) {
    var g = geceler(o, giris, cikis); if (!g) return null;
    return A.fiyat({ geceler: g, kisi: kisi, kdv: 0.10, konaklamaVergisi: 0.02,
      kademeler: [{ gece: 3, oran: 0.08, ad: "3+ gece indirimi (%8)" }, { gece: 7, oran: 0.15, ad: "Haftalık konaklama (%15)" }],
      ekstralar: EKSTRALAR.filter(function (e) { return secili && secili.indexOf(e.id) >= 0 && !(e.id === "kahvalti" && o.id === "balkon-suit"); }) });
  }
  /* Tüm odaların birlikte müsait olduğu en yakın n gecelik aralık (örnek veri) */
  function enYakinAralik(n, baslangic) {
    for (var k = baslangic || 10; k < 200; k++) {
      var g = T.ekle(T.bugun(), k), c = T.ekle(g, n);
      if (ODALAR.every(function (o) { return geceler(o, g, c); })) return [g, c];
    }
    return null;
  }
  var TASLAK = "nova-taslak";
  function taslak(v) { if (v) A.depo.yaz(TASLAK, Object.assign(A.depo.al(TASLAK, {}), v)); return A.depo.al(TASLAK, {}); }
  function boyut(ad) { var g = (G[ad] || { g: [480] }).g; return g[g.length - 1]; }
  function resim(ad, sizes, alt, sinif, eager) {
    var g = G[ad] || { g: [480], o: 1.5, alt: "" }, en = g.g[g.g.length - 1];
    return A.el("img", { src: IMG(ad, g.g[0]), srcset: g.g.map(function (x) { return IMG(ad, x) + " " + x + "w"; }).join(", "), sizes: sizes || "(max-width: 760px) 100vw, 40vw",
      alt: alt || g.alt, loading: eager ? "eager" : "lazy", decoding: "async", "class": sinif || null, width: en, height: Math.round(en / g.o) });
  }
  function alt(ad) { return (G[ad] || {}).alt || ""; }
  function eur(tl) { return "≈ " + new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(tl / KUR) + " €"; }

  /* ---------- Ana sayfa: hızlı arama ---------- */
  function anaSayfa() {
    var f = d.getElementById("hizli"); if (!f) return;
    var gi = d.getElementById("h-giris"), ci = d.getElementById("h-cikis"), ar = enYakinAralik(2, 14) || [T.ekle(T.bugun(), 14), T.ekle(T.bugun(), 16)];
    gi.min = T.bugun(); gi.value = ar[0]; ci.value = ar[1]; ci.min = T.ekle(gi.value, 1);
    gi.addEventListener("change", function () { ci.min = T.ekle(gi.value, 1); if (ci.value <= gi.value) ci.value = T.ekle(gi.value, 2); });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!gi.value || !ci.value || ci.value <= gi.value) { A.toast("Çıkış tarihi girişten sonra olmalı"); return; }
      taslak({ giris: gi.value, cikis: ci.value, kisi: +d.getElementById("h-kisi").value, oda: null, adim: 1 });
      d.getElementById("hizli-git").click();
    });
  }
  function fiyatEtiketleri() {
    d.querySelectorAll("[data-oda-fiyat]").forEach(function (e) { e.textContent = A.tl(enDusuk(oda(e.getAttribute("data-oda-fiyat")))); });
  }

  /* ---------- Oda ve 3D sayfası: detay, müsaitlik, fiyat dökümü ---------- */
  var seciliOda = null;
  function odaSayfasi() {
    var kok = d.getElementById("oda-detay"); if (!kok) return;
    var s = taslak(), id = A.hash() || (w.location.hash || "").replace("#", "") || s.oda || "pera-oda", o = oda(id);
    var giris = s.giris && s.giris >= T.bugun() ? s.giris : null, cikis = giris ? s.cikis : null;
    var kisi = d.getElementById("o-kisi"), dokum = d.getElementById("o-dokum"), devam = d.getElementById("o-devam"), tk = null;
    function guncelle(a, b) {
      giris = a; cikis = b;
      var h = a && b ? hesapla(o, a, b, +kisi.value, []) : null;
      if (h) { A.dokum(dokum, h); devam.removeAttribute("aria-disabled"); d.getElementById("o-kur").textContent = "Toplam " + eur(h.toplam) + " (örnek kur: 1 € = " + KUR + " ₺, bilgi amaçlı)"; }
      else { dokum.replaceChildren(A.el("p", { "class": "a-dk-not", metin: a && b ? "Seçilen aralıkta bu oda dolu. Farklı tarih deneyin." : "Fiyat dökümü için takvimden giriş ve çıkış tarihi seçin." })); devam.setAttribute("aria-disabled", "true"); d.getElementById("o-kur").textContent = ""; }
    }
    function takvimKur() {
      var kap = d.getElementById("o-takvim"); kap.replaceChildren();
      var gecerli = giris && cikis && geceler(o, giris, cikis);
      if (!gecerli) { giris = cikis = null; }
      tk = A.takvim(kap, { fiyat: function (iso) { return fiyat(o, iso); }, minGece: 1, giris: giris, cikis: cikis, ucuz: o.taban * 0.9, degisti: guncelle });
      guncelle(giris, cikis);
    }
    function sec(yeni) {
      o = oda(yeni); seciliOda = o.id; taslak({ oda: o.id });
      d.title = o.ad + " · 3D oda önizleme · Nova Pera 3D Otel (kurgusal)";
      d.querySelectorAll("[data-oda-sec]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-oda-sec") === o.id)); });
      d.getElementById("o-ad").textContent = o.ad; d.getElementById("o-ozet").textContent = o.ozet;
      var dl = d.getElementById("o-ozellik"); dl.replaceChildren();
      [["Alan", o.m2 + " m²"], ["Yatak", o.yatak], ["Kapasite", "En fazla " + o.kisi + " kişi"], ["Manzara", o.manzara], ["Gecelik başlangıç", A.tl(enDusuk(o)) + " · KDV dahil"]].forEach(function (x) { dl.append(A.el("dt", { metin: x[0] }), A.el("dd", { metin: x[1] })); });
      var ol = d.getElementById("o-olanak"); ol.replaceChildren(); o.olanak.forEach(function (x) { ol.appendChild(A.el("li", { metin: x })); });
      var yl = d.getElementById("o-yerlesim"); yl.replaceChildren(); o.yerlesim.forEach(function (x) { yl.appendChild(A.el("li", {}, [A.el("span", { metin: x[0] }), A.el("b", { metin: x[1] })])); });
      var moz = A.el("div", { "class": "mozaik", "data-galeri": "oda-" + o.id });
      o.foto.forEach(function (p, i) {
        var b = A.el("button", { type: "button", "data-buyuk": IMG(p, boyut(p)), "data-aciklama": o.ad + " · Temsili görsel", "aria-label": "Fotoğrafı tam ekran aç: " + alt(p), "data-testid": i === 0 ? "mozaik-ana" : null },
          [resim(p, i === 0 ? "(max-width: 700px) 100vw, 60vw" : "30vw", alt(p))]);
        if (i === 0) b.appendChild(A.el("span", { "class": "tumu", metin: "Galeriyi aç · " + o.foto.length + " fotoğraf" }));
        moz.appendChild(b);
      });
      d.getElementById("o-mozaik").replaceChildren(moz); A.galeri(moz);
      kisi.replaceChildren(); for (var k = 1; k <= o.kisi; k++) kisi.appendChild(A.el("option", { value: k, metin: k + " yetişkin" }));
      kisi.value = Math.min(taslak().kisi || 2, o.kisi);
      takvimKur();
      d.dispatchEvent(new CustomEvent("nova-oda", { detail: { id: o.id } }));
    }
    d.querySelectorAll("[data-oda-sec]").forEach(function (b) { b.addEventListener("click", function () { sec(b.getAttribute("data-oda-sec")); }); });
    kisi.addEventListener("change", function () { taslak({ kisi: +kisi.value }); guncelle(giris, cikis); });
    d.getElementById("o-hizli").addEventListener("click", function () {
      var ar = enYakinAralik(2, 10); if (!ar) return;
      var g2 = geceler(o, ar[0], ar[1]); if (!g2) return;
      giris = ar[0]; cikis = ar[1]; tk.ayarla(giris, cikis); guncelle(giris, cikis); A.toast("En yakın uygun 2 gece seçildi");
    });
    devam.addEventListener("click", function (e) {
      if (!giris || !cikis) { e.preventDefault(); A.toast("Önce takvimden tarih seçin"); return; }
      taslak({ giris: giris, cikis: cikis, kisi: +kisi.value, oda: o.id, adim: 2 });
    });
    seciliOda = o.id; sec(o.id);
  }

  /* ---------- Rezervasyon sihirbazı ---------- */
  function rezervasyon() {
    var kok = d.getElementById("rezervasyon"); if (!kok) return;
    var s = taslak(), adim = 1;
    if (!(s.giris >= T.bugun())) { s.giris = null; s.cikis = null; }
    s.kisi = s.kisi || 2;
    if (s.oda && !(s.giris && s.cikis && oda(s.oda).kisi >= s.kisi && hesapla(oda(s.oda), s.giris, s.cikis, s.kisi, []))) s.oda = null;
    if (s.giris && s.cikis) adim = s.oda ? 3 : 2;
    s.kisi = s.kisi || 2; s.ekstralar = s.ekstralar || [];
    var paneller = kok.querySelectorAll(".adim-panel"), basliklar = kok.querySelectorAll(".adimlar li"), ozet = d.getElementById("r-ozet");
    function ozetCiz() {
      var o = s.oda ? oda(s.oda) : null, h = o && s.giris && s.cikis ? hesapla(o, s.giris, s.cikis, s.kisi, s.ekstralar) : null;
      d.getElementById("r-ozet-tarih").textContent = s.giris && s.cikis ? T.yaz(s.giris) + " → " + T.yaz(s.cikis) + " · " + T.fark(s.giris, s.cikis) + " gece · " + s.kisi + " kişi" : "Tarih seçilmedi";
      d.getElementById("r-ozet-oda").textContent = o ? o.ad : "Oda seçilmedi";
      if (h) A.dokum(ozet, h); else ozet.replaceChildren(A.el("p", { "class": "a-dk-not", metin: "Tarih ve oda seçince şeffaf döküm burada oluşur; son adımda ek ücret çıkmaz." }));
      d.getElementById("r-kur").textContent = h ? "Toplam " + eur(h.toplam) + " (örnek kur: 1 € = " + KUR + " ₺, bilgi amaçlı)" : "";
      return h;
    }
    function git(n) {
      adim = n;
      paneller.forEach(function (p, i) { p.classList.toggle("aktif", i === n - 1); });
      basliklar.forEach(function (b, i) { b.classList.toggle("aktif", i === n - 1); b.classList.toggle("tamam", i < n - 1); if (i === n - 1) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      if (n === 2) odaListesi();
      if (n === 3) ekstraListesi();
      var bas = paneller[n - 1].querySelector("h2");
      if (bas && kullanici) { bas.setAttribute("tabindex", "-1"); bas.focus({ preventScroll: true }); }   // ilk yüklemede odak çalma (tarayıcı izin vermez)
      taslak(Object.assign({}, s, { adim: n })); ozetCiz();
      if (kullanici) kok.scrollIntoView({ block: "start" });
    }
    var kullanici = false;
    var kisiSec = d.getElementById("r-kisi"); kisiSec.value = String(s.kisi);
    kisiSec.addEventListener("change", function () { s.kisi = +kisiSec.value; ozetCiz(); });
    var takvim = A.takvim(d.getElementById("r-takvim"), { fiyat: function (iso) { var m = null; ODALAR.forEach(function (o) { var f = fiyat(o, iso); if (f !== null && (m === null || f < m)) m = f; }); return m; },
      minGece: 1, giris: s.giris, cikis: s.cikis, degisti: function (a, b) { s.giris = a; s.cikis = b; ozetCiz(); } });
    d.getElementById("r-hizli").addEventListener("click", function () {
      var ar = enYakinAralik(2, 10); if (!ar) return;
      s.giris = ar[0]; s.cikis = ar[1]; takvim.ayarla(s.giris, s.cikis); ozetCiz(); A.toast("Tüm oda tiplerinin müsait olduğu en yakın 2 gece seçildi");
    });
    d.getElementById("ileri-1").addEventListener("click", function () {
      if (!s.giris || !s.cikis) { A.toast("Giriş ve çıkış tarihlerini seçin"); return; }
      git(2);
    });
    function odaListesi() {
      var kap = d.getElementById("r-odalar"); kap.replaceChildren();
      ODALAR.forEach(function (o) {
        var h = hesapla(o, s.giris, s.cikis, s.kisi, []), uygun = h && o.kisi >= s.kisi;
        var b = A.el("button", { type: "button", "class": "secim-kart", "aria-pressed": String(s.oda === o.id), "data-testid": "oda-" + o.id }, [
          resim(o.foto[0], "150px", alt(o.foto[0])),
          A.el("span", {}, [A.el("b", { style: "font:500 1.25rem/1.2 var(--a-font-baslik)", metin: o.ad }),
            A.el("span", { "class": "ozellik", style: "margin-top:6px" }, [A.el("span", { metin: o.m2 + " m²" }), A.el("span", { metin: o.yatak })]),
            !uygun ? A.el("span", { "class": "tukendi", metin: !h ? "Seçilen tarihlerde dolu" : "En fazla " + o.kisi + " kişi" }) : null]),
          A.el("span", { "class": "sag", style: "text-align:right" }, [A.el("b", { style: "font:500 1.3rem/1 var(--a-font-baslik);color:var(--altin)", metin: h ? A.tl(h.toplam) : "—" }), A.el("small", { style: "display:block;color:var(--a-soluk)", metin: h ? h.gece + " gece · vergi dahil" : "" })])]);
        b.disabled = !uygun;
        b.addEventListener("click", function () { s.oda = o.id; odaListesi(); ozetCiz(); });
        kap.appendChild(b);
      });
      if (s.oda && (!hesapla(oda(s.oda), s.giris, s.cikis, s.kisi, []) || oda(s.oda).kisi < s.kisi)) { s.oda = null; odaListesi(); return; }
      var bos = ODALAR.every(function (o) { return !hesapla(o, s.giris, s.cikis, s.kisi, []) || o.kisi < s.kisi; });
      if (bos) {
        var n = T.fark(s.giris, s.cikis), oneri = null;
        for (var k = 1; k <= 45 && !oneri; k++) [k, -k].forEach(function (x) {
          var g = T.ekle(s.giris, x); if (oneri || g < T.bugun()) return;
          if (ODALAR.some(function (o) { return o.kisi >= s.kisi && hesapla(o, g, T.ekle(g, n), s.kisi, []); })) oneri = g; });
        var kutu = A.el("div", { "class": "kutu", style: "margin-bottom:14px" }, [A.el("p", { style: "font-weight:700", metin: "Seçtiğiniz tarihlerde uygun oda yok." })]);
        if (oneri) kutu.appendChild(A.el("button", { type: "button", "class": "dugme", style: "margin-top:12px;white-space:normal", "data-testid": "alternatif",
          metin: T.yaz(oneri) + " – " + T.yaz(T.ekle(oneri, n)) + " tarihlerine geç",
          onclick: function () { s.giris = oneri; s.cikis = T.ekle(oneri, n); takvim.ayarla(s.giris, s.cikis); odaListesi(); ozetCiz(); } }));
        kap.prepend(kutu);
      }
    }
    d.getElementById("geri-2").addEventListener("click", function () { git(1); });
    d.getElementById("ileri-2").addEventListener("click", function () { if (!s.oda || oda(s.oda).kisi < s.kisi) { s.oda = null; odaListesi(); A.toast("Misafir sayısına uygun bir oda seçin"); return; } git(3); });
    function ekstraListesi() {
      var kap = d.getElementById("r-ekstralar"); kap.replaceChildren();
      EKSTRALAR.forEach(function (e) {
        var dahil = e.id === "kahvalti" && s.oda === "balkon-suit";
        var g = A.el("input", { type: "checkbox", id: "ek-" + e.id, "data-testid": "ekstra-" + e.id });
        g.checked = dahil || s.ekstralar.indexOf(e.id) >= 0; g.disabled = dahil;
        g.addEventListener("change", function () { s.ekstralar = s.ekstralar.filter(function (x) { return x !== e.id; }); if (g.checked) s.ekstralar.push(e.id); ozetCiz(); });
        kap.appendChild(A.el("label", { "class": "ekstra", "for": "ek-" + e.id }, [g, A.el("span", {}, [A.el("b", { metin: e.ad }), A.el("small", { metin: e.acik })]),
          A.el("span", { "class": "tutar", metin: dahil ? "Süite dahil" : A.tl(e.tutar) + (e.birim === "kisi-gece" ? " / kişi-gece" : "") })]));
      });
    }
    d.getElementById("geri-3").addEventListener("click", function () { git(2); });
    d.getElementById("ileri-3").addEventListener("click", function () { git(4); });
    d.getElementById("geri-4").addEventListener("click", function () { git(3); });
    d.getElementById("misafir-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!A.dogrula(e.target)) return;
      var h = ozetCiz(); if (!h || oda(s.oda).kisi < s.kisi) { A.toast("Seçtiğiniz oda bu tarih veya kişi sayısı için uygun değil"); s.oda = null; git(2); return; }
      var kod = "NP-" + Array.prototype.map.call(w.crypto.getRandomValues(new Uint8Array(3)), function (x) { return x.toString(16).padStart(2, "0"); }).join("").toUpperCase();
      s.kod = kod; s.ad = d.getElementById("r-ad").value.trim();
      d.getElementById("onay-kod").textContent = kod;
      d.getElementById("onay-metin").textContent = s.ad + ", " + oda(s.oda).ad + " için " + T.yaz(s.giris) + " – " + T.yaz(s.cikis) + " tarihli talebiniz (simülasyon) kaydedildi. Toplam " + A.tl(h.toplam) + "; ek vergi veya sürpriz ücret yoktur.";
      git(5); taslak({ adim: 1, oda: null, kod: kod });
    });
    d.getElementById("yeni-rez").addEventListener("click", function () { A.depo.sil(TASLAK); s = { kisi: 2, ekstralar: [] }; takvim.ayarla(null, null); kisiSec.value = "2"; git(1); });
    git(adim); kullanici = true;
  }

  function basla() {
    d.querySelectorAll("[data-oda-link]").forEach(function (a) { a.addEventListener("click", function () { taslak({ oda: a.getAttribute("data-oda-link") }); }); });
    anaSayfa(); fiyatEtiketleri(); odaSayfasi(); rezervasyon(); }
  w.Nova = { ODALAR: ODALAR, oda: oda, fiyat: fiyat, hesapla: hesapla, resim: resim, alt: alt, IMG: IMG, boyut: boyut, secili: function () { return seciliOda; }, enYakinAralik: enYakinAralik };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", basla); else basla();
})(window, document);
