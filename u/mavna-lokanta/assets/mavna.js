/* Mavna Lokanta — menü, alerjen filtreleri, sepet, gel-al saati, masa rezervasyonu (kurgusal, statik prototip). */
(function (w, d) {
  "use strict";
  var A = w.Ajans, T = A.tarih, G = w.AJANS_GORSEL || {};
  function resim(ad, boyut, sinif) {
    var g = G[ad]; if (!g) return null; var en = g.g[g.g.length - 1];
    return A.el("img", { src: "assets/img/" + ad + "-" + g.g[0] + ".webp", srcset: g.g.map(function (x) { return "assets/img/" + ad + "-" + x + ".webp " + x + "w"; }).join(", "),
      sizes: boyut || "140px", alt: g.alt, loading: "lazy", decoding: "async", width: en, height: Math.round(en / g.o), "class": sinif || null });
  }
  var AL = { gluten: "Gluten", sut: "Süt", kabuklu: "Kabuklu deniz ürünü", balik: "Balık", yumurta: "Yumurta", susam: "Susam", kuruyemis: "Kuruyemiş", sulfit: "Sülfit", yumusakca: "Yumuşakça", kereviz: "Kereviz", hardal: "Hardal" };
  var KATEGORI = [["mezeler", "Soğuk mezeler"], ["ara", "Ara sıcaklar"], ["deniz", "Denizden"], ["tatli", "Tatlılar"], ["icecek", "İçecekler"]];
  var MENU = [
    { id: "biber", k: "mezeler", ad: "Közlenmiş biber, Ezine peyniri", f: 260, foto: "biber-peynir", acik: "Odun ateşinde közlenmiş kapya, sızma zeytinyağı, kekik.", al: ["sut"], et: ["vejetaryen", "glutensiz"] },
    { id: "zeytin", k: "mezeler", ad: "Ayvalık zeytinleri ve peynir", f: 220, foto: "zeytin", acik: "Edremit yeşili, kırma zeytin, eski kaşar.", al: ["sut"], et: ["vejetaryen", "glutensiz"] },
    { id: "atom", k: "mezeler", ad: "Atom ve köz ekmek", f: 210, foto: "ezme-ekmek", acik: "Süzme yoğurt, kurutulmuş acı biber, tereyağı; odun fırını ekmeği.", al: ["sut", "gluten"], et: ["vejetaryen"] },
    { id: "fava", k: "mezeler", ad: "Fava, kırmızı soğan", f: 190, acik: "Bakla püresi, zeytinyağı, dereotu.", al: [], et: ["vegan", "glutensiz"] },
    { id: "borulce", k: "mezeler", ad: "Deniz börülcesi", f: 230, acik: "Sarımsaklı zeytinyağı, limon. Mevsiminde.", al: [], et: ["vegan", "glutensiz", "mevsim"] },
    { id: "peynir", k: "mezeler", ad: "Ege peynir tahtası", f: 480, foto: "peynir-tabagi", acik: "Tulum, keçi, ezine; üzüm, ceviz, kıtır ekmek. İki kişilik.", al: ["sut", "gluten", "kuruyemis"], et: ["vejetaryen"] },
    { id: "roka", k: "mezeler", ad: "Roka, keçi peyniri, nar ekşisi", f: 290, foto: "roka", acik: "Kıtır ekmek ve kavrulmuş ceviz.", al: ["sut", "gluten", "kuruyemis"], et: ["vejetaryen"] },
    { id: "karides", k: "ara", ad: "Tereyağlı karides, ince erişte", f: 520, foto: "karides", acik: "Sarımsak, pul biber, taze soğan.", al: ["kabuklu", "gluten", "sut"], et: [] },
    { id: "citir", k: "ara", ad: "Çıtır levrek, tarator", f: 440, foto: "citir-levrek", acik: "Mısır unu kaplama, cevizli tarator, limon.", al: ["balik", "kuruyemis", "gluten"], et: [] },
    { id: "guvec", k: "ara", ad: "Deniz mahsulü güveç", f: 610, foto: "guvec", acik: "Midye, karides, levrek; rezene, domates, köz ekmek.", al: ["kabuklu", "balik", "gluten"], et: [] },
    { id: "kalamar", k: "ara", ad: "Kalamar tava", f: 470, acik: "Halka kalamar, limonlu aioli.", al: ["yumusakca", "yumurta", "gluten"], et: [] },
    { id: "somon", k: "deniz", ad: "Fırın somon, köz biber", f: 760, foto: "somon", acik: "Yoğurtlu sos, közlenmiş kapya ve kabak.", al: ["balik", "sut"], et: ["glutensiz"] },
    { id: "somon-izgara", k: "deniz", ad: "Izgara somon, roka ve avokado", f: 790, foto: "somon-izgara", acik: "Limonlu zeytinyağı, cherry domates.", al: ["balik"], et: ["glutensiz"] },
    { id: "levrek", k: "deniz", ad: "Tereyağında levrek fileto", f: 720, foto: "levrek", acik: "Yeşil fasulye, limonlu beurre blanc.", al: ["balik", "sut"], et: ["glutensiz"] },
    { id: "sardalya", k: "deniz", ad: "Izgara sardalya", f: 420, foto: "sardalya", acik: "Mevsiminde; roka, kırmızı soğan, limon.", al: ["balik"], et: ["glutensiz", "mevsim"] },
    { id: "gunun", k: "deniz", ad: "Günün tezgâhı (kg)", f: 1900, foto: "tezgah", acik: "Sabah halinden gelen balık; tartıya göre ücretlendirilir, ızgara ya da buğulama.", al: ["balik"], et: ["glutensiz", "mevsim"], kg: true },
    { id: "irmik", k: "tatli", ad: "Portakallı irmik keki", f: 240, foto: "portakalli", acik: "Ilık servis, kaymak.", al: ["gluten", "sut", "yumurta"], et: ["vejetaryen"] },
    { id: "sef-tatli", k: "tatli", ad: "Şefin tatlı tabağı", f: 280, foto: "tatli-servis", acik: "Günün seçkisi; garsonumuza sorun.", al: ["gluten", "sut", "yumurta"], et: ["vejetaryen"] },
    { id: "cay", k: "icecek", ad: "İnce belli çay", f: 45, foto: "cay", acik: "Rize, demlik.", al: [], et: ["vegan", "glutensiz"] },
    { id: "limonata", k: "icecek", ad: "Naneli limonata", f: 140, foto: "limonata", acik: "Ev yapımı, az şekerli.", al: [], et: ["vegan", "glutensiz"] },
    { id: "beyaz", k: "icecek", ad: "Ege beyazı (kadeh)", f: 330, foto: "deniz-kadeh", acik: "Urla bölgesinden, mevsimine göre değişir. 18 yaş üstü.", al: ["sulfit"], et: ["glutensiz"] }
  ];
  var SECENEK = { deniz: [{ id: "tek", ad: "Tek porsiyon", f: 0 }, { id: "pay", ad: "Paylaşımlık (2 kişi)", f: 0.8 }],
    mezeler: [{ id: "tek", ad: "Tek kâse", f: 0 }, { id: "buyuk", ad: "Büyük kâse", f: 0.6 }] };
  var EKLER = { deniz: [{ id: "salata", ad: "Mevsim salatası", f: 120 }, { id: "patates", ad: "Fırın patates", f: 110 }], ara: [{ id: "ekmek", ad: "Ek köz ekmek", f: 40 }] };
  // Haftalık saatler (0 = pazar)
  var SAAT = { 0: ["12:00", "23:00"], 1: null, 2: ["17:00", "23:30"], 3: ["17:00", "23:30"], 4: ["17:00", "23:30"], 5: ["12:00", "00:30"], 6: ["12:00", "00:30"] };
  var GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var GUN_K = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
  function dk(s) { var p = s.split(":"); var x = +p[0] * 60 + +p[1]; return x < 360 ? x + 1440 : x; }
  function karma(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 100; }
  var sepet = A.Sepet("mavna-sepet");

  // Restoran saatleri İstanbul saatine göredir (ziyaretçinin saat diliminden bağımsız)
  function istanbul() {
    var p = {}; new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return new Date(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
  }
  function acikMi(t) {
    var g = t.getDay(), s = SAAT[g], n = t.getHours() * 60 + t.getMinutes(), dun = SAAT[(g + 6) % 7];
    if (dun && dk(dun[1]) > 1440 && n + 1440 < dk(dun[1])) return { acik: true, kapanis: dun[1] };
    if (!s) return { acik: false };
    return { acik: n >= dk(s[0]) && n < dk(s[1]), acilis: s[0], kapanis: s[1] };
  }
  function durumYaz() {
    d.querySelectorAll("[data-durum]").forEach(function (e) {
      var x = acikMi(istanbul()), sonraki = "";
      if (!x.acik) { for (var i = 0; i < 7; i++) { var t = istanbul(); t.setDate(t.getDate() + i); var s = SAAT[t.getDay()];
        if (s && (i > 0 || t.getHours() * 60 + t.getMinutes() < dk(s[0]))) { sonraki = (i === 0 ? "bugün " : i === 1 ? "yarın " : GUN[t.getDay()] + " ") + s[0]; break; } } }
      e.textContent = x.acik ? "Şu an açık · " + x.kapanis + "'e kadar" : "Şu an kapalı · " + sonraki + " açılıyor";
      e.classList.toggle("acik", x.acik);
    });
    var tb = d.getElementById("saat-tablo"); if (tb) {
      tb.replaceChildren();
      [1, 2, 3, 4, 5, 6, 0].forEach(function (g) {
        tb.appendChild(A.el("tr", { "class": g === istanbul().getDay() ? "bugun" : null }, [A.el("th", { scope: "row", metin: GUN[g] }), A.el("td", { metin: SAAT[g] ? SAAT[g][0] + " – " + SAAT[g][1] : "Kapalı" })]));
      });
    }
  }
  function sepetRozet() {
    sepet.dinle(function () {
      d.querySelectorAll("[data-sepet-sayi]").forEach(function (e) { e.textContent = sepet.sayi(); });
      var c = d.getElementById("sepet-cubuk");
      if (c) { c.classList.toggle("goster", sepet.sayi() > 0); d.getElementById("sepet-ozet").textContent = sepet.sayi() + " ürün · " + A.tl(sepet.toplam()); }
    });
  }

  /* ---------- Menü ---------- */
  function menuSayfasi() {
    var kap = d.getElementById("menu"); if (!kap) return;
    var filtre = [], haric = [], q = "";
    function uygun(y) {
      if (filtre.some(function (f) { return y.et.indexOf(f) < 0; })) return false;
      if (haric.some(function (a) { return y.al.indexOf(a) >= 0; })) return false;
      return !q || (y.ad + " " + y.acik).toLocaleLowerCase("tr").indexOf(q) >= 0;
    }
    function ciz() {
      kap.replaceChildren(); var toplam = 0;
      KATEGORI.forEach(function (k) {
        var liste = MENU.filter(function (y) { return y.k === k[0] && uygun(y); }); toplam += liste.length;
        if (!liste.length) return;
        var b = A.el("section", { "class": "kategori", id: k[0], "aria-labelledby": "k-" + k[0] }, [A.el("h2", { id: "k-" + k[0] }, [k[1], A.el("small", { metin: liste.length + " çeşit" })])]);
        var iz = A.el("div", { "class": "yemekler" });
        liste.forEach(function (y) {
          var rozet = y.et.filter(function (e) { return e !== "glutensiz" || true; }).map(function (e) { return A.el("span", { "class": "rozet" + (e === "mevsim" ? " mevsim" : ""), metin: { vejetaryen: "Vejetaryen", vegan: "Vegan", glutensiz: "Glutensiz", mevsim: "Mevsim" }[e] }); });
          iz.appendChild(A.el("button", { type: "button", "class": "yemek" + (y.foto ? "" : " fotosuz"), "data-testid": "yemek-" + y.id, "aria-haspopup": "dialog", onclick: function () { detay(y); } }, [
            A.el("span", {}, [A.el("b", { metin: y.ad }), A.el("p", { metin: y.acik }), A.el("span", { "class": "alt" }, [A.el("span", { "class": "fiyat", metin: A.tl(y.f) + (y.kg ? " / kg" : "") })].concat(rozet))]),
            y.foto ? resim(y.foto, "132px") : null]));
        });
        b.appendChild(iz); kap.appendChild(b);
      });
      if (!toplam) kap.appendChild(A.el("p", { "class": "yok", "data-testid": "sonuc-yok", metin: "Seçtiğiniz filtrelere uyan yemek yok. Filtreleri azaltmayı deneyin." }));
      d.getElementById("sonuc-sayi").textContent = toplam + " yemek";
    }
    d.querySelectorAll("[data-et]").forEach(function (b) { b.addEventListener("click", function () {
      var v = b.getAttribute("data-et"), on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on));
      filtre = filtre.filter(function (x) { return x !== v; }); if (on) filtre.push(v); ciz(); }); });
    d.querySelectorAll("[data-haric]").forEach(function (b) { b.addEventListener("click", function () {
      var v = b.getAttribute("data-haric"), on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on));
      haric = haric.filter(function (x) { return x !== v; }); if (on) haric.push(v); ciz(); }); });
    d.getElementById("ara").addEventListener("input", function (e) { q = e.target.value.trim().toLocaleLowerCase("tr"); ciz(); });
    ciz();
    // Kaydırırken etkin kategori
    var linkler = d.querySelectorAll(".kategoriler a");
    linkler.forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); var h = d.getElementById(a.getAttribute("href").slice(1)); if (h) h.scrollIntoView({ behavior: "smooth" }); }); });
    w.addEventListener("scroll", function () {
      var ak = null; KATEGORI.forEach(function (k) { var e = d.getElementById(k[0]); if (e && e.getBoundingClientRect().top < 240) ak = k[0]; });
      linkler.forEach(function (a) { a.classList.toggle("aktif", a.getAttribute("href") === "#" + ak); });
    }, { passive: true });
    if (A.hash()) setTimeout(function () { var y = MENU.filter(function (m) { return m.id === A.hash(); })[0]; if (y) detay(y); }, 60);
  }

  function detay(y) {
    var donus = d.activeElement, dlg = A.el("dialog", { "class": "detay", "aria-labelledby": "dt-ad", "data-testid": "yemek-detay" }), adet = 1;
    var sec = SECENEK[y.k] && !y.kg ? SECENEK[y.k] : null, ekler = EKLER[y.k] || [], secili = sec ? sec[0].id : null, ekSecili = [];
    var tutarEl = A.el("span");
    function birim() { var s = sec ? sec.filter(function (x) { return x.id === secili; })[0] : null;
      return Math.round(y.f * (1 + (s ? s.f : 0))) + ekSecili.reduce(function (t, e) { return t + ekler.filter(function (x) { return x.id === e; })[0].f; }, 0); }
    function yaz() { tutarEl.textContent = "Sepete ekle · " + A.tl(birim() * adet); out.value = adet; }
    var out = A.el("output", { "aria-live": "polite", metin: "1" });
    var ic = A.el("div", { "class": "ic" }, [
      A.el("h2", { id: "dt-ad", style: "font-size:2rem", metin: y.ad }), A.el("p", { "class": "soluk", metin: y.acik }),
      y.al.length ? A.el("div", {}, [A.el("p", { style: "font-weight:700;margin-bottom:8px", metin: "Alerjenler" }), A.el("div", { "class": "alerjen" }, y.al.map(function (a) { return A.el("span", { metin: AL[a] }); }))])
        : A.el("p", { "class": "soluk", metin: "Bilinen ana alerjen içermez. Çapraz bulaşma için mutfağımıza danışın." })]);
    if (sec) {
      var fs = A.el("fieldset", {}, [A.el("legend", { metin: "Porsiyon" })]);
      sec.forEach(function (s, i) { var g = A.el("input", { type: "radio", name: "porsiyon", value: s.id, "data-testid": "porsiyon-" + s.id });
        g.checked = i === 0; g.addEventListener("change", function () { secili = s.id; yaz(); });
        fs.appendChild(A.el("label", { "class": "secenek" }, [g, A.el("span", { metin: s.ad }), A.el("em", { metin: s.f ? "+" + A.tl(y.f * s.f) : "" })])); });
      ic.appendChild(fs);
    }
    if (ekler.length && !y.kg) {
      var fe = A.el("fieldset", {}, [A.el("legend", { metin: "Yanına" })]);
      ekler.forEach(function (e) { var g = A.el("input", { type: "checkbox", value: e.id, "data-testid": "ek-" + e.id });
        g.addEventListener("change", function () { ekSecili = ekSecili.filter(function (x) { return x !== e.id; }); if (g.checked) ekSecili.push(e.id); yaz(); });
        fe.appendChild(A.el("label", { "class": "secenek" }, [g, A.el("span", { metin: e.ad }), A.el("em", { metin: "+" + A.tl(e.f) })])); });
      ic.appendChild(fe);
    }
    var not = A.el("textarea", { id: "dt-not", maxlength: "160", placeholder: "Örn. az tuzlu, sos ayrı", rows: "2" });
    ic.appendChild(A.el("div", { "class": "a-alan" }, [A.el("label", { "for": "dt-not", metin: "Mutfağa not" }), not]));
    var ekle = A.el("button", { type: "button", "class": "dugme", "data-testid": "sepete-ekle" }, [tutarEl]);
    if (y.kg) { ekle.disabled = true; tutarEl.textContent = "Tartıya göre · restoranda sipariş"; }
    ic.appendChild(A.el("div", { "class": "alt-cubuk" }, [A.el("div", { "class": "adet" }, [
      A.el("button", { type: "button", "aria-label": "Azalt", onclick: function () { adet = Math.max(1, adet - 1); yaz(); } , metin: "−" }), out,
      A.el("button", { type: "button", "aria-label": "Artır", "data-testid": "adet-artir", onclick: function () { adet = Math.min(20, adet + 1); yaz(); }, metin: "+" })]), ekle]));
    ekle.addEventListener("click", function () {
      var s = sec ? sec.filter(function (x) { return x.id === secili; })[0] : null;
      sepet.ekle({ id: y.id, ad: y.ad, foto: y.foto || null, birim: birim(), adet: adet, not: not.value.trim(),
        secenekler: [s && s.f ? s.ad : null].concat(ekSecili.map(function (e) { return ekler.filter(function (x) { return x.id === e; })[0].ad; })).filter(Boolean) });
      dlg.close(); A.toast(adet + " × " + y.ad + " sepete eklendi");
    });
    var kapat = A.el("button", { type: "button", "class": "kapat", "aria-label": "Kapat", "data-testid": "detay-kapat", metin: "✕", onclick: function () { dlg.close(); } });
    dlg.append(kapat, y.foto ? resim(y.foto, "560px") : null, ic);
    dlg.addEventListener("close", function () { dlg.remove(); if (donus && donus.focus) donus.focus(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    d.body.appendChild(dlg); if (!y.kg) yaz(); dlg.showModal();
  }

  /* ---------- Sipariş (sepet + gel-al saati) ---------- */
  function dilimler(tarih, adim, bas, son) { var x = []; for (var m = dk(bas); m <= dk(son) - 45; m += adim) x.push(String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0")); return x; }
  function siparisSayfasi() {
    var kap = d.getElementById("sepet-liste"); if (!kap) return;
    var ist = istanbul(), slot = null, bugun = T.iso(ist), saatler = SAAT[ist.getDay()];
    var simdi = ist.getHours() * 60 + ist.getMinutes();
    var liste = saatler ? dilimler(bugun, 15, saatler[0], saatler[1]).filter(function (s) { return dk(s) >= simdi + 30; }) : [];
    function ciz() {
      kap.replaceChildren();
      var o = sepet.ogeler();
      if (!o.length) { kap.appendChild(A.el("div", { "class": "yok" }, [A.el("p", { metin: "Sepetiniz boş." }), A.el("p", { style: "margin-top:12px" }, [A.el("a", { "class": "dugme", href: "menu.html", metin: "Menüye göz atın" })])])); }
      o.forEach(function (x) {
        kap.appendChild(A.el("div", { "class": "satir-urun", "data-testid": "sepet-satir" }, [
          x.foto ? resim(x.foto, "64px") : A.el("span", { "class": "yer", "aria-hidden": "true" }),
          A.el("span", {}, [A.el("b", { metin: x.ad }), A.el("small", { metin: [A.tl(x.birim)].concat(x.secenekler || []).concat(x.not ? ["Not: " + x.not] : []).join(" · ") })]),
          A.el("span", { "class": "adet" }, [A.el("button", { type: "button", "aria-label": x.ad + " azalt", metin: "−", onclick: function () { sepet.adet(x.k, -1); } }),
            A.el("output", { metin: String(x.adet) }), A.el("button", { type: "button", "aria-label": x.ad + " artır", metin: "+", onclick: function () { sepet.adet(x.k, 1); } })])]));
      });
      var ara = sepet.toplam(), hizmet = 0;
      var dk2 = d.getElementById("s-dokum"); dk2.replaceChildren();
      [["Ara toplam", ara], ["Paketleme", o.length ? 25 : 0]].forEach(function (r) { dk2.appendChild(A.el("div", { "class": "a-dk-satir" }, [A.el("span", { metin: r[0] }), A.el("b", { metin: A.tl(r[1]) })])); });
      dk2.appendChild(A.el("div", { "class": "a-dk-satir toplam" }, [A.el("span", { metin: "Toplam" }), A.el("b", { "data-testid": "siparis-toplam", metin: A.tl(ara + (o.length ? 25 : 0) + hizmet) })]));
      d.getElementById("s-gonder").disabled = !o.length;
    }
    sepet.dinle(ciz);
    var sk = d.getElementById("s-slotlar");
    if (!liste.length) sk.appendChild(A.el("p", { "class": "yok", metin: saatler ? "Bugün için gel-al saatleri doldu. Yarın tekrar deneyin." : "Bugün kapalıyız; gel-al siparişi alınmıyor." }));
    else A.slot(sk, { etiket: "Teslim alma saati", dilimler: liste.slice(0, 16), durum: function (s) { var k = karma(bugun + s); return k < 18 ? "dolu" : k < 34 ? "az" : "bos"; }, degisti: function (s) { slot = s; } });
    d.getElementById("siparis-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!sepet.sayi()) return;
      if (!slot) { A.toast("Bir teslim alma saati seçin"); sk.scrollIntoView({ block: "center" }); return; }
      if (!A.dogrula(e.target)) return;
      var kod = "MV-" + String(1000 + (crypto.getRandomValues(new Uint16Array(1))[0] % 9000));
      d.getElementById("s-kod").textContent = kod;
      d.getElementById("s-onay-metin").textContent = "Bugün " + slot + " için hazırlanacak · " + sepet.sayi() + " ürün · " + A.tl(sepet.toplam() + 25);
      d.getElementById("siparis-akisi").hidden = true; d.getElementById("siparis-onay").hidden = false;
      sepet.bosalt(); w.scrollTo(0, 0);
    });
  }

  /* ---------- Masa rezervasyonu ---------- */
  function rezervasyonSayfasi() {
    var kok = d.getElementById("masa"); if (!kok) return;
    var kisi = 2, tarih = null, saat = null, alan = "salon";
    var out = d.getElementById("m-kisi");
    function kisiYaz() { out.value = kisi; out.textContent = kisi; d.getElementById("m-kalabalik").hidden = kisi <= 8; slotlar(); ozet(); }
    d.getElementById("m-azalt").onclick = function () { kisi = Math.max(1, kisi - 1); kisiYaz(); };
    d.getElementById("m-artir").onclick = function () { kisi = Math.min(12, kisi + 1); kisiYaz(); };
    var gunler = d.getElementById("m-gunler");
    for (var i = 0; i < 21; i++) (function (iso) {
      var g = T.ayr(iso).getDay(), kapali = !SAAT[g];
      var b = A.el("button", { type: "button", "aria-pressed": "false", "data-testid": "gun-" + i, "data-tarih": iso },
        [A.el("span", { metin: i === 0 ? "Bugün" : i === 1 ? "Yarın" : GUN_K[g] }), A.el("small", { metin: kapali ? "Kapalı" : T.yaz(iso, { day: "numeric", month: "short" }) })]);
      b.disabled = kapali;
      b.onclick = function () { tarih = iso; gunler.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); terasGuncelle(); slotlar(); ozet(); };
      gunler.appendChild(b);
    })(T.ekle(T.iso(istanbul()), i));
    var sk = d.getElementById("m-slotlar"), sb = null;
    function durum(s) {
      if (!tarih) return "dolu";
      var ist = istanbul(); if (tarih === T.iso(ist) && dk(s) < ist.getHours() * 60 + ist.getMinutes() + 60) return "dolu";
      var k = karma(tarih + s + alan), esik = kisi > 6 ? 45 : kisi > 4 ? 30 : 18;
      return k < esik ? "dolu" : k < esik + 18 ? "az" : "bos";
    }
    function slotlar() {
      if (!tarih) { sk.replaceChildren(A.el("p", { "class": "soluk", metin: "Önce bir gün seçin." })); return; }
      var s = SAAT[T.ayr(tarih).getDay()], liste = dilimler(tarih, 30, s[0], s[1]);
      if (saat && durum(saat) === "dolu") saat = null;
      sb = A.slot(sk, { etiket: "Masa saati", dilimler: liste, durum: durum, secili: saat, degisti: function (x) { saat = x; ozet(); } });
    }
    var teras = d.getElementById("alan-teras");
    function terasGuncelle() {   // teras, seçilen günün ayına göre (mayıs–ekim) açık
      var kis = tarih && [10, 11, 0, 1, 2, 3].indexOf(T.ayr(tarih).getMonth()) >= 0;
      teras.disabled = !!kis; teras.querySelector("small").textContent = kis ? "Bu tarihte kapalı (kış)" : "Mayıs–ekim";
      if (kis && alan === "teras") { alan = "salon"; d.querySelectorAll("[data-alan]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.getAttribute("data-alan") === "salon")); }); }
    }
    d.querySelectorAll("[data-alan]").forEach(function (b) { b.onclick = function () { alan = b.getAttribute("data-alan");
      d.querySelectorAll("[data-alan]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); slotlar(); ozet(); }; });
    function ozet() {
      d.getElementById("m-ozet").textContent = kisi + " kişi · " + (tarih ? T.yaz(tarih, { weekday: "long", day: "numeric", month: "long" }) : "gün seçilmedi") + " · " + (saat || "saat seçilmedi") + " · " +
        ({ salon: "Salon", pencere: "Pencere kenarı", teras: "Teras" })[alan];
    }
    terasGuncelle(); kisiYaz();
    d.getElementById("masa-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (kisi > 8) { A.toast("8 kişiden kalabalık gruplar için lütfen arayın"); return; }
      if (!tarih || !saat) { A.toast("Gün ve saat seçin"); return; }
      if (!A.dogrula(e.target)) return;
      var kod = "MV-R" + String(100 + (crypto.getRandomValues(new Uint16Array(1))[0] % 900));
      d.getElementById("m-kod").textContent = kod;
      d.getElementById("m-onay-metin").textContent = d.getElementById("m-ozet").textContent + ". Masanız 15 dakika tutulur.";
      d.getElementById("masa-akisi").hidden = true; d.getElementById("masa-onay").hidden = false; w.scrollTo(0, 0);
    });
  }

  function basla() { durumYaz(); sepetRozet(); menuSayfasi(); siparisSayfasi(); rezervasyonSayfasi(); }
  w.Mavna = { MENU: MENU, acikMi: acikMi };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", basla); else basla();
})(window, document);
