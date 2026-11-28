/* Valens Pera — oda verisi, fiyat/müsaitlik modeli ve sayfa davranışları (kurgusal, statik prototip). */
(function (w, d) {
  "use strict";
  var A = w.Ajans, T = A.tarih;
  var IMG = function (ad, gen) { return "assets/img/" + ad + "-" + gen + ".webp"; };

  var ODALAR = [
    { id: "klasik", ad: "Pera Klasik", m2: 22, kisi: 2, yatak: "Çift kişilik · 160 cm", manzara: "Sakin ara sokak", taban: 4200, doluluk: 22,
      foto: ["klasik", "carsaf", "lavabo"], ozet: "Mor kadife perdeler, yüksek tavan ve gün ışığı. Şehre dönmeden önce iyi bir uyku için tasarlandı.",
      olanak: ["Yağmur duşu", "Yerel kahve seti", "Blackout perde", "Çalışma masası", "Sessiz mini buzdolabı", "Hızlı Wi-Fi"] },
    { id: "edebiyat", ad: "Edebiyat Odası", m2: 26, kisi: 2, yatak: "King · 180 cm", manzara: "İç avlu", taban: 5300, doluluk: 28,
      foto: ["edebiyat", "sabah", "banyo-yesil"], ozet: "Pera yazarlarından seçilmiş küçük bir kitaplık, kapitoneli başlık ve avluya bakan sessiz pencere.",
      olanak: ["Seçilmiş kitaplık", "Plak çalar", "Yağmur duşu", "Bornoz ve terlik", "Nespresso", "Yastık menüsü"] },
    { id: "atolye", ad: "Atölye Süit", m2: 38, kisi: 3, yatak: "King + kanepe yatak", manzara: "Pera çatıları", taban: 7100, doluluk: 32,
      foto: ["atolye", "salon-kose", "gece"], ozet: "Ahşap bölmeyle ayrılmış oturma alanı, uzun kalanlar için geniş masa ve üç kişiye kadar konaklama.",
      olanak: ["Ayrı oturma alanı", "Geniş çalışma masası", "Kanepe yatak", "Akıllı TV", "Kokteyl seti", "Geç çıkış önceliği"] },
    { id: "kubbe", ad: "Kubbe Süit", m2: 46, kisi: 2, yatak: "King · 200 cm", manzara: "Kısmi Haliç", taban: 9200, doluluk: 38,
      foto: ["kubbe", "carsaf", "lavabo"], ozet: "Binanın en üst katında, ahşap kaplı ve gizli ışıkla yumuşatılmış bir sığınak. Akşamları Haliç'in ışıkları.",
      olanak: ["Gizli LED aydınlatma", "Serbest küvet", "Karşılama şarabı", "Kahvaltı dahil", "Butler hizmeti", "Teras önceliği"] }
  ];
  var EKSTRALAR = [
    { id: "kahvalti", ad: "Mahalle kahvaltısı", acik: "Teras katında, yerel üreticilerden", tutar: 650, birim: "kisi-gece" },
    { id: "transfer", ad: "Havalimanı karşılama", acik: "İST'den özel araç, tek yön", tutar: 2400, birim: "konaklama" },
    { id: "gec", ad: "Geç çıkış (16:00)", acik: "Müsaitliğe bağlı onaylanır", tutar: 1200, birim: "konaklama" },
    { id: "karsilama", ad: "Odada karşılama", acik: "Yerel şarap ve meze tabağı", tutar: 1500, birim: "konaklama" }
  ];
  var SEZON = [0.86, 0.84, 0.92, 1.08, 1.12, 1.22, 1.26, 1.26, 1.18, 1.1, 0.96, 1.06];
  function karma(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15; return (h >>> 0) % 100; }
  function oda(id) { return ODALAR.filter(function (o) { return o.id === id; })[0] || ODALAR[0]; }
  // Gecelik fiyat (KDV dahil) ya da null = dolu. Sezon × hafta sonu × özel günler; doluluk deterministik örnek veri.
  function fiyat(o, iso) {
    if (karma(o.id + iso) < o.doluluk) return null;
    var t = T.ayr(iso), k = SEZON[t.getMonth()] * (T.haftaSonu(iso) ? 1.18 : 1);
    if (iso.slice(5) >= "12-29" || iso.slice(5) <= "01-01") k *= 1.55;
    return Math.round(o.taban * k / 50) * 50;
  }
  function enDusuk(o, gun) { var m = Infinity; for (var i = 0; i < (gun || 30); i++) { var f = fiyat(o, T.ekle(T.bugun(), i)); if (f && f < m) m = f; } return m; }
  function geceler(o, giris, cikis) { var x = [], f; for (var t = giris; t < cikis; t = T.ekle(t, 1)) { f = fiyat(o, t); if (f === null) return null; x.push({ tarih: t, fiyat: f }); } return x; }
  function hesapla(o, giris, cikis, kisi, secili) {
    var g = geceler(o, giris, cikis); if (!g) return null;
    return A.fiyat({ geceler: g, kisi: kisi, kdv: 0.10, konaklamaVergisi: 0.02,
      kademeler: [{ gece: 3, oran: 0.08, ad: "3+ gece indirimi (%8)" }, { gece: 7, oran: 0.15, ad: "Haftalık konaklama (%15)" }],
      ekstralar: EKSTRALAR.filter(function (e) { return secili && secili.indexOf(e.id) >= 0 && !(e.id === "kahvalti" && o.id === "kubbe"); }) });
  }
  var TASLAK = "valens-taslak";
  function taslak(v) { if (v) A.depo.yaz(TASLAK, Object.assign(A.depo.al(TASLAK, {}), v)); return A.depo.al(TASLAK, {}); }
  var G = w.AJANS_GORSEL || {};
  function resim(ad, alt, sinif, boyut) {   // genişlikler ve alt metin lisans kaydından üretilen manifestten
    var g = (G[ad] || { g: [480], o: 1.333, alt: "" }), en = g.g[g.g.length - 1];
    return A.el("img", { src: IMG(ad, g.g[0]), srcset: g.g.map(function (x) { return IMG(ad, x) + " " + x + "w"; }).join(", "),
      sizes: boyut || "(max-width: 760px) 100vw, 50vw", alt: alt || g.alt, loading: "lazy", decoding: "async", "class": sinif || null,
      width: en, height: Math.round(en / g.o) });
  }
  function foto(ad) { var g = (G[ad] || { g: [480] }).g; return g[g.length - 1]; }
  var ALT = {};
  Object.keys(G).forEach(function (k) { ALT[k] = G[k].alt; });

  /* ---------- Ana sayfa ---------- */
  function anaSayfa() {
    var f = d.getElementById("hizli"); if (!f) return;
    var gi = d.getElementById("h-giris"), ci = d.getElementById("h-cikis");
    gi.min = T.bugun(); gi.value = T.ekle(T.bugun(), 7); ci.value = T.ekle(T.bugun(), 9); ci.min = T.ekle(gi.value, 1);
    gi.addEventListener("change", function () { ci.min = T.ekle(gi.value, 1); if (ci.value <= gi.value) ci.value = T.ekle(gi.value, 2); });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!gi.value || !ci.value || ci.value <= gi.value) { A.toast("Çıkış tarihi girişten sonra olmalı"); return; }
      taslak({ giris: gi.value, cikis: ci.value, kisi: +d.getElementById("h-kisi").value, oda: null, adim: 2 });
      d.getElementById("hizli-git").click();
    });
    d.querySelectorAll("[data-oda-fiyat]").forEach(function (e) { e.textContent = A.tl(enDusuk(oda(e.getAttribute("data-oda-fiyat")))); });
  }

  /* ---------- Odalar (galeri + filtre) ---------- */
  function odalarSayfasi() {
    var kap = d.getElementById("oda-listesi"); if (!kap) return;
    var filtre = "hepsi";
    function ciz() {
      kap.replaceChildren();
      ODALAR.filter(function (o) { return filtre === "hepsi" || (filtre === "uc" ? o.kisi >= 3 : filtre === "suit" ? o.m2 >= 35 : o.taban < 6000); })
        .forEach(function (o) {
          var galeri = A.el("div", { "class": "mini-galeri", "data-galeri": o.id });
          o.foto.forEach(function (p, i) {
            galeri.appendChild(A.el("button", { type: "button", "data-buyuk": IMG(p, foto(p)), "data-aciklama": o.ad + " · Temsili görsel", "aria-label": o.ad + " fotoğraf " + (i + 1) + " büyüt", "data-testid": i === 0 ? "galeri-" + o.id : null },
              [resim(p, ALT[p] || o.ad, null, "160px")]));
          });
          var kart = A.el("article", { "class": "oda-kart", "data-goster": "" }, [
            A.el("div", { "class": "foto" }, [resim(o.foto[0], ALT[o.foto[0]] || o.ad), A.el("span", { "class": "etiket", metin: "Temsili görsel" })]),
            galeri,
            A.el("div", { "class": "govde" }, [
              A.el("h2", { style: "font-size:1.8rem", metin: o.ad }),
              A.el("div", { "class": "ozellik" }, [A.el("span", { metin: o.m2 + " m²" }), A.el("span", { metin: o.yatak }), A.el("span", { metin: "En fazla " + o.kisi + " kişi" }), A.el("span", { metin: o.manzara })]),
              A.el("p", { "class": "soluk", style: "color:var(--a-soluk)", metin: o.ozet }),
              A.el("div", { "class": "fiyat-satir" }, [
                A.el("div", {}, [A.el("b", { metin: A.tl(enDusuk(o)) }), A.el("small", { metin: "gecelik başlangıç · KDV dahil" })]),
                A.el("a", { "class": "ok-baglanti", href: "oda.html#" + o.id, "data-testid": "detay-" + o.id, metin: "Odayı incele" })])])]);
          kap.appendChild(kart);
        });
      A.goster(kap); A.galeri(kap);
    }
    d.querySelectorAll("[data-filtre]").forEach(function (b) {
      b.addEventListener("click", function () {
        filtre = b.getAttribute("data-filtre");
        d.querySelectorAll("[data-filtre]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        ciz();
      });
    });
    ciz();
  }

  /* ---------- Oda detayı (galeri, müsaitlik, fiyat dökümü) ---------- */
  function odaSayfasi() {
    var kok = d.getElementById("oda-detay"); if (!kok) return;
    var o = oda(A.hash() || taslak().oda || "kubbe"), s = taslak();
    d.title = o.ad + " · Valens Pera";
    d.getElementById("o-ad").textContent = o.ad;
    d.getElementById("o-ozet").textContent = o.ozet;
    d.getElementById("o-ozellik").replaceChildren(A.el("span", { metin: o.m2 + " m²" }), A.el("span", { metin: o.yatak }), A.el("span", { metin: "En fazla " + o.kisi + " kişi" }), A.el("span", { metin: o.manzara }));
    var olanak = d.getElementById("o-olanak"); olanak.replaceChildren(); o.olanak.forEach(function (x) { olanak.appendChild(A.el("li", { metin: x })); });
    d.querySelectorAll("[data-oda-sekme]").forEach(function (a) { a.setAttribute("aria-current", String(a.getAttribute("data-oda-sekme") === o.id)); });
    var moz = d.getElementById("mozaik"); moz.replaceChildren();
    o.foto.forEach(function (p, i) {
      var b = A.el("button", { type: "button", "data-buyuk": IMG(p, foto(p)), "data-aciklama": o.ad + " · Temsili görsel", "aria-label": "Fotoğrafı tam ekran aç: " + (ALT[p] || o.ad), "data-testid": i === 0 ? "mozaik-ana" : null },
        [resim(p, ALT[p] || o.ad, null, i === 0 ? "(max-width: 700px) 100vw, 66vw" : "33vw")]);
      if (i === 0) b.appendChild(A.el("span", { "class": "tumu", metin: "Galeriyi aç · " + o.foto.length + " fotoğraf" }));
      moz.appendChild(b);
    });
    A.galeri(kok);
    var kisi = d.getElementById("o-kisi"); kisi.replaceChildren();
    for (var k = 1; k <= o.kisi; k++) kisi.appendChild(A.el("option", { value: k, metin: k + " yetişkin" }));
    kisi.value = Math.min(s.kisi || 2, o.kisi);
    var dokum = d.getElementById("o-dokum"), devam = d.getElementById("o-devam");
    var giris = s.giris && s.giris >= T.bugun() ? s.giris : null, cikis = giris ? s.cikis : null;
    function guncelle(a, b) {
      giris = a; cikis = b;
      var h = a && b ? hesapla(o, a, b, +kisi.value, []) : null;
      if (h) { A.dokum(dokum, h); devam.removeAttribute("aria-disabled"); }
      else { dokum.replaceChildren(A.el("p", { "class": "a-dk-not", metin: a && b ? "Seçilen aralıkta bu oda dolu. Farklı tarih deneyin." : "Fiyat dökümü için takvimden giriş ve çıkış seçin." })); devam.setAttribute("aria-disabled", "true"); }
    }
    var tk = A.takvim(d.getElementById("o-takvim"), { fiyat: function (iso) { return fiyat(o, iso); }, minGece: 1, giris: giris, cikis: cikis, ucuz: o.taban * 0.9, degisti: guncelle });
    if (giris && cikis && !geceler(o, giris, cikis)) { giris = cikis = null; tk.ayarla(null, null); }
    guncelle(giris, cikis);
    kisi.addEventListener("change", function () { guncelle(giris, cikis); });
    devam.addEventListener("click", function (e) {
      if (!giris || !cikis) { e.preventDefault(); A.toast("Önce takvimden tarih seçin"); return; }
      taslak({ giris: giris, cikis: cikis, kisi: +kisi.value, oda: o.id, adim: 3 });
    });
  }

  /* ---------- Rezervasyon sihirbazı ---------- */
  function rezervasyon() {
    var kok = d.getElementById("rezervasyon"); if (!kok) return;
    var s = taslak(), adim = 1;
    if (!(s.giris >= T.bugun())) { s.giris = null; s.cikis = null; }
    if (s.giris && s.cikis) adim = s.oda ? 3 : 2;
    s.kisi = s.kisi || 2; s.ekstralar = s.ekstralar || [];
    var paneller = kok.querySelectorAll(".adim-panel"), basliklar = kok.querySelectorAll(".adimlar li");
    var ozet = d.getElementById("r-ozet");
    function ozetCiz() {
      var o = s.oda ? oda(s.oda) : null, h = o && s.giris && s.cikis ? hesapla(o, s.giris, s.cikis, s.kisi, s.ekstralar) : null;
      d.getElementById("r-ozet-tarih").textContent = s.giris && s.cikis ? T.yaz(s.giris) + " → " + T.yaz(s.cikis) + " · " + T.fark(s.giris, s.cikis) + " gece · " + s.kisi + " kişi" : "Tarih seçilmedi";
      d.getElementById("r-ozet-oda").textContent = o ? o.ad : "Oda seçilmedi";
      if (h) A.dokum(ozet, h); else ozet.replaceChildren(A.el("p", { "class": "a-dk-not", metin: "Tarih ve oda seçince döküm burada oluşur." }));
      return h;
    }
    function git(n) {
      adim = n;
      paneller.forEach(function (p, i) { p.classList.toggle("aktif", i === n - 1); });
      basliklar.forEach(function (b, i) { b.classList.toggle("aktif", i === n - 1); b.classList.toggle("tamam", i < n - 1); if (i === n - 1) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      if (n === 2) odaListesi();
      if (n === 3) ekstraListesi();
      var bas = paneller[n - 1].querySelector("h2"); if (bas) { bas.setAttribute("tabindex", "-1"); bas.focus({ preventScroll: true }); }
      taslak(Object.assign({}, s, { adim: n })); ozetCiz();
      kok.scrollIntoView({ block: "start" });
    }
    // 1: tarih
    var kisiSec = d.getElementById("r-kisi"); kisiSec.value = s.kisi;
    kisiSec.addEventListener("change", function () { s.kisi = +kisiSec.value; ozetCiz(); });
    var takvim = A.takvim(d.getElementById("r-takvim"), { fiyat: function (iso) { var m = null; ODALAR.forEach(function (o) { var f = fiyat(o, iso); if (f !== null && (m === null || f < m)) m = f; }); return m; },
      minGece: 1, giris: s.giris, cikis: s.cikis, degisti: function (a, b) { s.giris = a; s.cikis = b; ozetCiz(); } });
    d.getElementById("ileri-1").addEventListener("click", function () {
      if (!s.giris || !s.cikis) { A.toast("Giriş ve çıkış tarihlerini seçin"); return; }
      git(2);
    });
    // 2: oda
    function odaListesi() {
      var kap = d.getElementById("r-odalar"); kap.replaceChildren();
      ODALAR.forEach(function (o) {
        var h = hesapla(o, s.giris, s.cikis, s.kisi, []), uygun = h && o.kisi >= s.kisi;
        var b = A.el("button", { type: "button", "class": "secim-kart", "aria-pressed": String(s.oda === o.id), "data-testid": "oda-" + o.id }, [
          resim(o.foto[0], ALT[o.foto[0]] || o.ad, null, "160px"),
          A.el("span", {}, [A.el("b", { style: "font:500 1.3rem/1.2 var(--a-font-baslik)", metin: o.ad }),
            A.el("span", { "class": "ozellik", style: "margin-top:6px" }, [A.el("span", { metin: o.m2 + " m²" }), A.el("span", { metin: o.yatak })]),
            !uygun ? A.el("span", { "class": "tukendi", metin: !h ? "Seçilen tarihlerde dolu" : o.kisi + " kişiye kadar" }) : null]),
          A.el("span", { "class": "sag", style: "text-align:right" }, [A.el("b", { style: "font:500 1.35rem/1 var(--a-font-baslik)", metin: h ? A.tl(h.toplam) : "—" }), A.el("small", { style: "display:block;color:var(--a-soluk)", metin: h ? h.gece + " gece toplam" : "" })])]);
        b.disabled = !uygun;
        b.addEventListener("click", function () { s.oda = o.id; odaListesi(); ozetCiz(); });
        kap.appendChild(b);
      });
      if (s.oda && (!hesapla(oda(s.oda), s.giris, s.cikis, s.kisi, []) || oda(s.oda).kisi < s.kisi)) { s.oda = null; odaListesi(); return; }
      var bos = ODALAR.every(function (o) { return !hesapla(o, s.giris, s.cikis, s.kisi, []) || o.kisi < s.kisi; });
      if (bos) {   // tüm odalar doluysa aynı gece sayısıyla en yakın müsait aralığı öner
        var n = T.fark(s.giris, s.cikis), oneri = null;
        for (var k = 1; k <= 45 && !oneri; k++) [k, -k].forEach(function (x) {
          var g = T.ekle(s.giris, x); if (oneri || g < T.bugun()) return;
          if (ODALAR.some(function (o) { return o.kisi >= s.kisi && hesapla(o, g, T.ekle(g, n), s.kisi, []); })) oneri = g; });
        var kutu = A.el("div", { "class": "kutu", style: "margin-bottom:14px" }, [A.el("p", { style: "font-weight:700", metin: "Seçtiğiniz tarihlerde tüm odalarımız dolu." })]);
        if (oneri) kutu.appendChild(A.el("button", { type: "button", "class": "dugme", style: "margin-top:12px", "data-testid": "alternatif",
          metin: T.yaz(oneri) + " – " + T.yaz(T.ekle(oneri, n)) + " tarihlerine geç",
          onclick: function () { s.giris = oneri; s.cikis = T.ekle(oneri, n); takvim.ayarla(s.giris, s.cikis); odaListesi(); ozetCiz(); } }));
        kap.prepend(kutu);
      }
    }
    d.getElementById("geri-2").addEventListener("click", function () { git(1); });
    d.getElementById("ileri-2").addEventListener("click", function () { if (!s.oda || oda(s.oda).kisi < s.kisi) { s.oda = null; odaListesi(); A.toast("Misafir sayısına uygun bir oda seçin"); return; } git(3); });
    // 3: ekstralar
    function ekstraListesi() {
      var kap = d.getElementById("r-ekstralar"); kap.replaceChildren();
      EKSTRALAR.forEach(function (e) {
        var dahil = e.id === "kahvalti" && s.oda === "kubbe";
        var g = A.el("input", { type: "checkbox", id: "ek-" + e.id, "data-testid": "ekstra-" + e.id });
        g.checked = dahil || s.ekstralar.indexOf(e.id) >= 0; g.disabled = dahil;
        g.addEventListener("change", function () { s.ekstralar = s.ekstralar.filter(function (x) { return x !== e.id; }); if (g.checked) s.ekstralar.push(e.id); ozetCiz(); });
        kap.appendChild(A.el("label", { "class": "ekstra", "for": "ek-" + e.id }, [g, A.el("span", {}, [A.el("b", { metin: e.ad }), A.el("small", { metin: e.acik })]),
          A.el("span", { "class": "tutar", metin: dahil ? "Süite dahil" : A.tl(e.tutar) + (e.birim === "kisi-gece" ? " / kişi-gece" : "") })]));
      });
    }
    d.getElementById("geri-3").addEventListener("click", function () { git(2); });
    d.getElementById("ileri-3").addEventListener("click", function () { git(4); });
    // 4: misafir
    d.getElementById("geri-4").addEventListener("click", function () { git(3); });
    d.getElementById("misafir-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!A.dogrula(e.target)) return;
      var h = ozetCiz(); if (!h || oda(s.oda).kisi < s.kisi) { A.toast("Seçtiğiniz oda bu tarih veya kişi sayısı için uygun değil"); s.oda = null; git(2); return; }
      var kod = "VP-" + Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(3)), function (x) { return x.toString(16).padStart(2, "0"); }).join("").toUpperCase();
      s.kod = kod; s.ad = d.getElementById("r-ad").value.trim();
      d.getElementById("onay-kod").textContent = kod;
      d.getElementById("onay-metin").textContent = s.ad + ", " + oda(s.oda).ad + " için " + T.yaz(s.giris) + " – " + T.yaz(s.cikis) + " talebiniz alındı. Toplam " + A.tl(h.toplam) + ".";
      var ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Valens Pera (kurgusal)//TR", "BEGIN:VEVENT", "UID:" + kod + "@valens-pera.example",
        "DTSTART;VALUE=DATE:" + s.giris.replace(/-/g, ""), "DTEND;VALUE=DATE:" + s.cikis.replace(/-/g, ""), "SUMMARY:Valens Pera · " + oda(s.oda).ad + " (" + kod + ")",
        "DESCRIPTION:Örnek rezervasyon talebi - prototip", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      var a = d.getElementById("onay-ics"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "valens-" + kod + ".ics";
      git(5); taslak({ adim: 1, oda: null, kod: kod });
    });
    d.getElementById("yeni-rez").addEventListener("click", function () { A.depo.sil(TASLAK); s = { kisi: 2, ekstralar: [] }; git(1); });
    git(adim);
  }

  function basla() { anaSayfa(); odalarSayfasi(); odaSayfasi(); rezervasyon(); }
  w.Valens = { ODALAR: ODALAR, fiyat: fiyat, hesapla: hesapla };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", basla); else basla();
})(window, document);
