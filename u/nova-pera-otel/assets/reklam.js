/* Nova Pera 3D Otel — şeffaf reklam analitiği paneli (SİMÜLASYON, kurgusal işletme).
   Veriler AjansSim.rastgele ile tohumlu üretilir; gerçek reklam hesabı, piksel veya çerez yoktur. */
(function (w, d) {
  "use strict";
  var A = w.Ajans, S = w.AjansSim, T = A.tarih, kok = d.querySelector("[data-simulasyon]");
  if (!S || !kok) return;
  S.etiketle(kok, "Simülasyon — reklam verileri tohumlu rastgele örnektir; gerçek reklam hesabı, piksel veya çerez bağlantısı yoktur.");
  var $ = function (id) { return d.getElementById(id); };
  var GUN = 30, ORT_SEPET = 14800, IPTAL = 0.12, AJANS_ORAN = 0.12, ARAC = 1500;
  var KANALLAR = [
    { id: "arama", ad: "Arama reklamı", gunluk: 1100, cpc: 14, cvr: 0.024, renk: "#d6b270" },
    { id: "sosyal", ad: "Sosyal medya", gunluk: 650, cpc: 6.5, cvr: 0.009, renk: "#8fa3c7" },
    { id: "yerel", ad: "Harita / yerel arama", gunluk: 300, cpc: 4.8, cvr: 0.016, renk: "#86d9a3" },
    { id: "eposta", ad: "E-posta (eski misafirler)", gunluk: 80, cpc: 2.2, cvr: 0.032, renk: "#e8a0b4" }
  ];
  var bugun = T.bugun(), gunler = []; for (var i = GUN - 1; i >= 0; i--) gunler.push(T.ekle(bugun, -i));

  /* Tohumlu veri üretimi: harcama × hafta sonu etkisi × gürültü; tıklama = harcama / TBM; rezervasyon = tıklama × dönüşüm (olasılıksal yuvarlama) */
  var rnd = S.rastgele(2026), veri = {};
  KANALLAR.forEach(function (k) {
    veri[k.id] = gunler.map(function (iso) {
      var hs = T.haftaSonu(iso) ? (k.id === "sosyal" ? 1.25 : 0.9) : 1, h = k.gunluk * hs * (0.85 + rnd() * 0.3);
      var t = Math.round(h / (k.cpc * (0.9 + rnd() * 0.2))), ham = t * k.cvr * (0.7 + rnd() * 0.6), r = Math.floor(ham) + (rnd() < ham - Math.floor(ham) ? 1 : 0);
      var sepet = r * ORT_SEPET * (0.9 + rnd() * 0.2);
      return { iso: iso, h: Math.round(h), t: t, r: r, g: Math.round(sepet), n: Math.round(sepet * (1 - IPTAL)) };
    });
  });
  function topla(kanal, donem) {
    var x = { h: 0, t: 0, r: 0, g: 0, n: 0 };
    KANALLAR.forEach(function (k) { if (kanal !== "hepsi" && kanal !== k.id) return; veri[k.id].slice(-donem).forEach(function (g) { x.h += g.h; x.t += g.t; x.r += g.r; x.g += g.g; x.n += g.n; }); });
    return x;
  }
  var tl = A.tl, say = function (n) { return new Intl.NumberFormat("tr-TR").format(Math.round(n)); };
  var oran = function (n) { return new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n); };

  function ciz() {
    var kanal = $("r-kanal").value, donem = +$("r-donem").value, metrik = $("r-metrik").value;
    var x = topla(kanal, donem), kanalAd = kanal === "hepsi" ? "Tüm kanallar" : KANALLAR.filter(function (k) { return k.id === kanal; })[0].ad;
    $("kpi-harcama").textContent = tl(x.h);
    $("kpi-rez").textContent = say(x.r);
    $("kpi-gelir").textContent = tl(x.n);
    $("kpi-roas").textContent = x.h ? oran(x.n / x.h).replace(",", ",") + "×" : "—";
    $("kpi-cpa").textContent = x.r ? tl(x.h / x.r) : "—";
    $("kpi-tbm").textContent = x.t ? "Tıklama başı " + oran(x.h / x.t) + " ₺ · " + say(x.t) + " tıklama" : "";
    // Günlük grafik
    var seri = gunler.slice(-donem).map(function (iso, i) {
      var v = 0; KANALLAR.forEach(function (k) { if (kanal !== "hepsi" && kanal !== k.id) return; var g = veri[k.id][GUN - donem + i]; v += metrik === "h" ? g.h : metrik === "t" ? g.t : metrik === "r" ? g.r : g.n; });
      return { iso: iso, v: v };
    });
    var azami = Math.max.apply(null, seri.map(function (s) { return s.v; }).concat([1]));
    var kap = $("r-grafik"); kap.replaceChildren();
    var ad = { h: "Harcama (₺)", t: "Tıklama", r: "Rezervasyon", n: "Net gelir (₺)" }[metrik];
    seri.forEach(function (s) { kap.appendChild(A.el("i", { style: "height:" + Math.max(2, Math.round(s.v / azami * 100)) + "%", title: T.yaz(s.iso) + " · " + say(s.v) })); });
    $("r-grafik-etiket").textContent = T.yaz(seri[0].iso) + " → " + T.yaz(seri[seri.length - 1].iso) + " · " + ad + " · en yüksek gün " + say(azami);
    // Kanal tablosu
    var tb = $("r-tablo-govde"); tb.replaceChildren();
    KANALLAR.slice().map(function (k) { return { k: k, x: topla(k.id, donem) }; }).sort(function (a, b) { return b.x.n - a.x.n; }).forEach(function (s) {
      tb.appendChild(A.el("tr", { "class": kanal === s.k.id ? "secili-satir" : "" }, [A.el("td", { metin: s.k.ad }), A.el("td", { metin: tl(s.x.h) }), A.el("td", { metin: say(s.x.t) }), A.el("td", { metin: say(s.x.r) }),
        A.el("td", { metin: s.x.r ? tl(s.x.h / s.x.r) : "—" }), A.el("td", { metin: s.x.h ? oran(s.x.n / s.x.h) + "×" : "—" }), A.el("td", { metin: tl(s.x.n) })]));
    });
    // Özet metin (ölçümden)
    var tum = KANALLAR.map(function (k) { return { k: k, x: topla(k.id, donem) }; }).filter(function (s) { return s.x.r > 0; }).sort(function (a, b) { return a.x.h / a.x.r - b.x.h / b.x.r; });
    $("r-ozet-metin").textContent = kanalAd + ", son " + donem + " günde " + tl(x.h) + " harcadı ve " + say(x.r) + " rezervasyon getirdi (iptaller düşüldükten sonra net gelir " + tl(x.n) + "). " +
      (tum.length ? "Rezervasyon başına maliyeti en düşük kanal: " + tum[0].k.ad + " (" + tl(tum[0].x.h / tum[0].x.r) + "); en yüksek: " + tum[tum.length - 1].k.ad + " (" + tl(tum[tum.length - 1].x.h / tum[tum.length - 1].x.r) + ")." : "");
    tahmin();
  }

  /* Bütçe → tahmin (varsayım: azalan verim, rezervasyon ∝ bütçe^0.75) + ücretlerin açık dökümü */
  function tahmin() {
    var B = +$("r-butce").value; $("r-butce-c").textContent = tl(B);
    var x = topla("hepsi", GUN), rez = x.r * Math.pow(B / x.h, 0.75), net = rez * ORT_SEPET * (1 - IPTAL);
    var ajans = B * AJANS_ORAN, toplam = B + ajans + ARAC;
    var parcalar = [["Medya harcaması", B, "#d6b270"], ["Ajans yönetim ücreti (%12)", ajans, "#8fa3c7"], ["Raporlama aracı (sabit)", ARAC, "#86d9a3"]];
    var dag = $("r-dagilim"), lej = $("r-lejant"); dag.replaceChildren(); lej.replaceChildren();
    parcalar.forEach(function (p) {
      dag.appendChild(A.el("i", { style: "width:" + (p[1] / toplam * 100).toFixed(2) + "%;background:" + p[2], title: p[0] }));
      lej.appendChild(A.el("span", { style: "--r:" + p[2], metin: p[0] + ": " + tl(p[1]) + " (%" + oran(p[1] / toplam * 100) + ")" }));
    });
    $("r-tahmin").textContent = "Aylık medya bütçesi " + tl(B) + " olursa model " + say(rez) + " rezervasyon ve " + tl(net) + " net gelir öngörür. Tüm maliyetler dahil toplam " + tl(toplam) +
      "; medya CPA " + tl(B / rez) + ", ücretler dahil CPA " + tl(toplam / rez) + ".";
  }
  ["r-kanal", "r-donem", "r-metrik", "r-butce"].forEach(function (id) { $(id).addEventListener("input", ciz); $(id).addEventListener("change", ciz); });
  ciz();
})(window, document);
