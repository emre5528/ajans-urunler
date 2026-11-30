/* Nova Pera 3D Otel — housekeeping dijital ikizi (SİMÜLASYON, kurgusal işletme).
   AjansSim ayrık olay benzetimi: tohumlu ve tekrarlanabilir. Sayılar yalnızca bu benzetimin ölçümüdür. */
(function (w, d) {
  "use strict";
  var A = w.Ajans, S = w.AjansSim, kok = d.querySelector("[data-simulasyon]");
  if (!S || !kok) return;
  var VARDIYA = 480;   // 08:00–16:00
  var $ = function (id) { return d.getElementById(id); };
  S.etiketle(kok, "Simülasyon — temsili verilerle çalışır; gerçek PMS, kapı kilidi veya personel sistemi bağlantısı yoktur.");

  function oku() {
    return { cikis: +$("p-cikis").value, kal: +$("p-kal").value, sure: +$("p-sure").value, vip: +$("p-vip").value, tohum: +$("p-tohum").value,
      mPer: +$("m-personel").value, oPer: +$("o-personel").value, oOnc: $("o-oncelik").checked };
  }
  /* Senaryo ayarı: mevcut = herkes sırayla (FIFO); önerilen = çıkış/VIP öncelikli + seçilen personel sayısı */
  function ayar(p, onerilen) {
    var per = onerilen ? p.oPer : p.mPer, onc = onerilen && p.oOnc, g = [];
    if (p.cikis > 0) g.push({ tur: "cikis", aralik: VARDIYA / p.cikis, oncelik: onc ? 2 : 0 });
    if (p.kal > 0) g.push({ tur: "kal", aralik: VARDIYA / p.kal, oncelik: 0 });
    if (p.vip > 0) g.push({ tur: "vip", aralik: VARDIYA / p.vip, oncelik: onc ? 3 : 0 });
    var s = p.sure;
    return { tohum: p.tohum, sure: VARDIYA, ornekleme: 10, kaynaklar: { personel: per }, gelisler: g,
      hizmet: { cikis: { kaynak: "personel", sure: [s * 0.75, s * 1.4, s] }, kal: { kaynak: "personel", sure: [s * 0.4, s * 0.8, s * 0.55] }, vip: { kaynak: "personel", sure: [s * 0.6, s * 1.1, s * 0.8] } },
      kesintiler: per > 1 ? [{ t: 240, kaynak: "personel", fark: -1 }, { t: 270, kaynak: "personel", fark: 1 }] : [] };
  }
  var kopya = function (o) { return JSON.parse(JSON.stringify(o)); };
  var f1 = function (x) { return new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(x); };
  var saatYaz = function (dk) { var t = 8 * 60 + Math.round(dk); return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); };

  /* ---------- Karşılaştırma ---------- */
  function cubuk(el, seri, azami, sinif) {
    el.replaceChildren(); el.className = "cubuklar " + (sinif || "");
    seri.forEach(function (x) { var q = x.kuyruk.personel; el.appendChild(A.el("i", { style: "height:" + Math.max(2, Math.round(q / Math.max(1, azami) * 100)) + "%", title: saatYaz(x.t) + " · kuyruk " + q })); });
  }
  function karsilastir() {
    var p = oku(), m = ayar(p, false), o = ayar(p, true);
    var r = S.karsilastir(m, o), a = S.olustur(kopya(m)).calistir(), b = S.olustur(kopya(o)).calistir();
    var M = r.mevcut, O = r.onerilen, F = r.fark;
    var satir = function (ad, x, y, fark, dusukIyi, birim) {
      var iyi = fark === null || fark === 0 ? "" : ((fark < 0) === dusukIyi ? "iyi" : "kotu");
      return A.el("tr", {}, [A.el("td", { metin: ad }), A.el("td", { metin: x + (birim || "") }), A.el("td", { metin: y + (birim || "") }),
        A.el("td", { "class": iyi, metin: fark === null ? "—" : (fark > 0 ? "+" : "") + f1(fark).replace(".", ",") + " %" })]);
    };
    var tb = $("sonuc-govde"); tb.replaceChildren(
      satir("Tamamlanan oda", M.tamamlanan, O.tamamlanan, F.tamamlanan, false),
      satir("Ortalama bekleme", f1(M.ortBekleme), f1(O.ortBekleme), F.ortBekleme, true, " dk"),
      satir("%90'lık bekleme", f1(M.p90Bekleme), f1(O.p90Bekleme), F.p90Bekleme, true, " dk"),
      satir("Ortalama toplam süre", f1(M.ortToplamSure), f1(O.ortToplamSure), F.ortToplamSure, true, " dk"),
      A.el("tr", {}, [A.el("td", { metin: "Vardiya sonunda bekleyen" }), A.el("td", { metin: String(M.bekleyen) }), A.el("td", { metin: String(O.bekleyen) }),
        A.el("td", { "class": O.bekleyen < M.bekleyen ? "iyi" : O.bekleyen > M.bekleyen ? "kotu" : "", metin: (O.bekleyen - M.bekleyen > 0 ? "+" : "") + (O.bekleyen - M.bekleyen) + " oda" })]),
      A.el("tr", {}, [A.el("td", { metin: "Personel kullanımı" }), A.el("td", { metin: "%" + Math.round(M.kullanim.personel * 100) }), A.el("td", { metin: "%" + Math.round(O.kullanim.personel * 100) }), A.el("td", { metin: "—" })]));
    var yon = F.ortBekleme === null ? "değişmez" : F.ortBekleme < 0 ? "azalır" : F.ortBekleme > 0 ? "artar" : "değişmez";
    $("sonuc-metin").textContent = "Bu benzetimde ortalama bekleme " + f1(M.ortBekleme) + " dk'dan " + f1(O.ortBekleme) + " dk'ya " + yon + "; vardiya sonunda bekleyen oda " + M.bekleyen + " → " + O.bekleyen +
      ", tamamlanan oda " + M.tamamlanan + " → " + O.tamamlanan + ". Aynı ayarlar aynı sonucu verir (tohum " + p.tohum + ").";
    var azami = Math.max.apply(null, a.zamanSerisi.concat(b.zamanSerisi).map(function (x) { return x.kuyruk.personel; }).concat([1]));
    cubuk($("grafik-mevcut"), a.zamanSerisi, azami, "b"); cubuk($("grafik-onerilen"), b.zamanSerisi, azami, "");
    $("grafik-azami").textContent = "En yüksek kuyruk: " + azami + " oda";
    return r;
  }

  /* ---------- Canlı akış (dijital ikiz panosu) ---------- */
  var izle = "onerilen", sim = null, zamanlayici = 0, say = 0;
  var kutular = { kuyruk: $("pano-kuyruk"), temiz: $("pano-temiz"), hazir: $("pano-hazir") };
  var isler = {};   // id → {etiket, tur, durum}
  function cipCiz() {
    var gruplar = { kuyruk: [], temiz: [], hazir: [] };
    Object.keys(isler).forEach(function (k) { gruplar[isler[k].durum].push(isler[k]); });
    Object.keys(gruplar).forEach(function (g) {
      var liste = gruplar[g], goster = g === "hazir" ? liste.slice(-18) : liste.slice(0, 30);
      kutular[g].replaceChildren.apply(kutular[g], goster.map(function (j) {
        return A.el("span", { "class": "oda-cip " + (g === "kuyruk" ? "kirli" : g === "temiz" ? "temiz-s" : "hazir") + (j.tur === "vip" ? " vip" : ""), title: j.tur === "vip" ? "VIP hazırlık" : j.tur === "cikis" ? "Çıkış temizliği" : "Konaklayan oda", metin: String(j.etiket) });
      }));
      if (liste.length > goster.length) kutular[g].appendChild(A.el("span", { "class": "soluk", metin: "+" + (liste.length - goster.length) }));
      $("say-" + g).textContent = String(liste.length);
    });
  }
  function sifirla() {
    durdur(); isler = {}; say = 0;
    var p = oku(); sim = S.olustur(kopya(ayar(p, izle === "onerilen")));
    sim.dinle(function (tip, is) {
      if (tip === "geldi") { is.etiket = 100 * (1 + say % 5) + 1 + Math.floor(say / 5) % 24; say++; isler[is.id] = { etiket: is.etiket, tur: is.tur, durum: "kuyruk" }; }
      else if (tip === "basladi" && isler[is.id]) isler[is.id].durum = "temiz";
      else if (tip === "bitti" && isler[is.id]) isler[is.id].durum = "hazir";
    });
    saatCiz(); cipCiz();
  }
  function saatCiz() {
    var t = sim.saat(); $("ikiz-saat").textContent = saatYaz(t); $("ikiz-ilerleme").style.width = Math.round(t / VARDIYA * 100) + "%";
    $("ikiz-durum").textContent = t >= VARDIYA ? "Vardiya bitti · 16:00" : "Vardiya devam ediyor";
    var o = sim.olcumler(); $("ikiz-ozet").textContent = "Tamamlanan " + o.tamamlanan + " · bekleyen " + o.bekleyen + " · ortalama bekleme " + f1(o.ortBekleme) + " dk (simülasyon ölçümü)";
  }
  function ilerle(dk) { if (sim.saat() >= VARDIYA) return; sim.ilerle(dk); saatCiz(); cipCiz(); if (sim.saat() >= VARDIYA) durdur(); }
  function durdur() { if (zamanlayici) { clearInterval(zamanlayici); zamanlayici = 0; } var b = $("ikiz-oynat"); if (b) { b.textContent = "▶ Oynat"; b.setAttribute("aria-pressed", "false"); } }
  function oynat() {
    if (zamanlayici) { durdur(); return; }
    if (sim.saat() >= VARDIYA) sifirla();
    $("ikiz-oynat").textContent = "❚❚ Duraklat"; $("ikiz-oynat").setAttribute("aria-pressed", "true");
    zamanlayici = setInterval(function () { ilerle(10); }, 350);
  }

  /* ---------- Bağlama ---------- */
  var bekle = 0;
  function degisti() {
    ["p-cikis", "p-kal", "p-sure", "p-vip", "m-personel", "o-personel"].forEach(function (id) { var e = $(id), c = $(id + "-c"); if (c) c.textContent = e.value; });
    clearTimeout(bekle); bekle = setTimeout(function () { karsilastir(); sifirla(); }, 120);
  }
  d.querySelectorAll("#ikiz-form input, #ikiz-form select").forEach(function (e) { e.addEventListener("input", degisti); e.addEventListener("change", degisti); });
  $("ikiz-form").addEventListener("submit", function (e) { e.preventDefault(); karsilastir(); sifirla(); A.toast("Karşılaştırma yenilendi"); });
  $("ikiz-oynat").addEventListener("click", oynat);
  $("ikiz-adim").addEventListener("click", function () { durdur(); ilerle(30); });
  $("ikiz-sifirla").addEventListener("click", function () { sifirla(); A.toast("Pano 08:00'e sıfırlandı"); });
  d.querySelectorAll("[data-izle]").forEach(function (b) { b.addEventListener("click", function () {
    izle = b.getAttribute("data-izle"); d.querySelectorAll("[data-izle]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); sifirla(); }); });
  d.querySelectorAll("[data-ornek]").forEach(function (b) { b.addEventListener("click", function () {
    var v = b.getAttribute("data-ornek").split(","); ["p-cikis", "p-kal", "p-sure", "p-vip", "m-personel", "o-personel"].forEach(function (id, i) { $(id).value = v[i]; });
    $("o-oncelik").checked = true; degisti(); A.toast("Örnek talep yüklendi"); }); });
  degisti();
})(window, document);
