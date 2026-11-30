/* Nova Pera 3D Otel — oda yerleşimi 3D sahnesi (kurgusal işletme · statik prototip).
   Sahne ODA YERLEŞİMİNİ anlatır: ölçülü kutu modeller, doku yok, toplam < 3 bin üçgen.
   Alternatifler: fotoğraf turu ve yerleşim listesi (metin karşılığı). */
(function (w, d) {
  "use strict";
  var N = w.Nova, kap = d.querySelector("[data-3d-kap]"), tuval = d.querySelector("canvas[data-3d]");
  if (!N || !kap || !tuval) return;

  /* Oda geometri tanımları (metre) — metin karşılığı Nova.ODALAR[].yerlesim ile aynı bilgiyi verir */
  var MODEL = {
    "pera-oda": { w: 4.8, d: 5.0, yatak: { x: -0.7, z: -1.3, g: 1.8, u: 2.0 }, masa: { x: 1.55, z: -2.0, g: 1.2 }, dolap: true, banyo: true, pencere: { x: 1.2, g: 2.0 } },
    "calisma-suit": { w: 6.0, d: 6.0, yatak: { x: -1.2, z: -2.0, g: 1.8, u: 2.0 }, bolme: { z: -0.3, g: 3.4 }, masa: { x: 1.5, z: 0.35, g: 1.6, yon: 1 }, kanepe: { x: 0.5, z: 2.0, rot: Math.PI }, tv: true, banyo: true, pencere: { x: 0, g: 3.4 } },
    "balkon-suit": { w: 6.4, d: 7.5, yatak: { x: -1.6, z: -2.3, g: 2.0, u: 2.0 }, kanepe: { x: 0.2, z: 1.2, rot: Math.PI }, balkon: true, banyo: true, pencere: { x: 0.8, g: 3.6 }, orkide: true }
  };
  var RENK = { zemin: 0x3a3a3f, duvar: 0x55555c, ahsap: 0x7a5232, ahsapAcik: 0xa77b4d, yatak: 0xe9e4d8, altin: 0xd6b270, yesil: 0x23483c, demir: 0x1d1d20, cam: 0x9fc4d8 };
  var durum = null, grup = null, isiklar = {}, mod = "gun", hedefDon = 0, hedefYakin = 1, yakin = 1, don = 0;

  function mat(r, o) { return new N3.THREE.MeshStandardMaterial(Object.assign({ color: r, roughness: 0.75, metalness: 0.05 }, o || {})); }
  var N3 = { THREE: null };

  function kutu(g, x, y, z, gen, yuk, der, m, ad) {
    var T = N3.THREE, k = new T.Mesh(new T.BoxGeometry(gen, yuk, der), m); k.position.set(x, y, z); if (ad) k.userData.katman = ad; g.add(k); return k;
  }
  function kur(g, c) {
    var T = N3.THREE, mob = new T.Group(), duv = new T.Group(), isik = new T.Group();
    mob.name = "mobilya"; duv.name = "duvar"; isik.name = "isik"; g.add(duv, mob, isik);
    var W = c.w, D = c.d, H = 2.7, mZ = mat(RENK.zemin, { roughness: 0.4, metalness: 0.2 }), mD = mat(RENK.duvar), mA = mat(RENK.ahsap), mAA = mat(RENK.ahsapAcik), mY = mat(RENK.yatak);
    // Zemin ve iki duvar (diğer iki duvar kesit için açık bırakıldı)
    kutu(g, 0, -0.05, 0, W, 0.1, D, mZ);
    kutu(duv, 0, H / 2, -D / 2 - 0.05, W + 0.2, H, 0.1, mD);
    kutu(duv, -W / 2 - 0.05, H / 2, 0, 0.1, H, D, mD);
    // Ahşap panel şeritleri (arka duvar) ve gizli şerit aydınlatma
    for (var i = 0; i < 6; i++) kutu(duv, -W / 2 + 0.6 + i * (W - 1.2) / 5, 1.1, -D / 2 + 0.03, 0.34, 2.2, 0.06, mA);
    var seritM = new T.MeshStandardMaterial({ color: 0x2a2110, emissive: RENK.altin, emissiveIntensity: 0.6 });
    kutu(isik, 0, H - 0.08, -D / 2 + 0.05, W - 0.2, 0.05, 0.05, seritM); isiklar.serit = seritM;
    // Pencere (arka duvar önünde parlayan yüzey)
    var p = c.pencere, pM = new T.MeshStandardMaterial({ color: 0xcfe3ff, emissive: 0xcfe3ff, emissiveIntensity: 0.9, transparent: true, opacity: 0.9 }); isiklar.pencere = pM;
    kutu(duv, p.x, 1.35, -D / 2 + 0.09, p.g, 1.9, 0.03, pM);
    kutu(duv, p.x, 0.35, -D / 2 + 0.08, p.g + 0.1, 0.06, 0.08, mat(RENK.demir));
    // Halı
    kutu(mob, c.yatak.x, 0.015, c.yatak.z + 0.9, c.yatak.g + 1.2, 0.03, 2.2, mat(0x4a4a50));
    // Yatak
    var y = c.yatak;
    kutu(mob, y.x, 0.2, y.z, y.g, 0.4, y.u, mA);
    kutu(mob, y.x, 0.5, y.z + 0.02, y.g - 0.08, 0.22, y.u - 0.08, mY);
    kutu(mob, y.x, 0.8, y.z - y.u / 2 - 0.02, y.g + 0.2, 1.0, 0.08, mA);
    kutu(mob, y.x - y.g / 4, 0.68, y.z - y.u / 2 + 0.3, y.g / 2 - 0.15, 0.14, 0.4, mY);
    kutu(mob, y.x + y.g / 4, 0.68, y.z - y.u / 2 + 0.3, y.g / 2 - 0.15, 0.14, 0.4, mY);
    kutu(mob, y.x, 0.63, y.z + y.u / 2 - 0.35, y.g - 0.1, 0.05, 0.5, mat(RENK.altin, { roughness: 0.5 }));
    // Komodinler + abajurlar
    var lambaM = new T.MeshStandardMaterial({ color: 0xfff1cf, emissive: 0xffc875, emissiveIntensity: 0.8 }); isiklar.lamba = lambaM;
    [-1, 1].forEach(function (s) {
      var x = y.x + s * (y.g / 2 + 0.38), z = y.z - y.u / 2 + 0.25;
      kutu(mob, x, 0.27, z, 0.45, 0.54, 0.4, mA);
      var l = new T.Mesh(new T.CylinderGeometry(0.1, 0.16, 0.26, 10), lambaM); l.position.set(x, 0.67, z); isik.add(l);
    });
    var pl = new T.PointLight(0xffc875, 0.9, 5, 2); pl.position.set(y.x + y.g / 2 + 0.38, 0.9, y.z - y.u / 2 + 0.25); isik.add(pl); isiklar.nokta = pl;
    // Çalışma masası + sandalye
    if (c.masa) {
      var m = c.masa, yon = m.yon ? 1 : -1;
      kutu(mob, m.x, 0.74, m.z, m.g, 0.05, 0.65, mAA);
      [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { kutu(mob, m.x + a * (m.g / 2 - 0.06), 0.36, m.z + b * 0.27, 0.05, 0.72, 0.05, mat(RENK.demir)); }); });
      kutu(mob, m.x, 0.46, m.z + yon * 0.7, 0.46, 0.06, 0.46, mat(RENK.demir)); kutu(mob, m.x, 0.78, m.z + yon * 0.9, 0.46, 0.7, 0.06, mat(RENK.demir));
    }
    // Ahşap bölme + televizyon
    if (c.bolme) {
      var b = c.bolme;
      for (var j = 0; j < 9; j++) kutu(mob, -b.g / 2 - 0.2 + j * (b.g / 8) + 0.0, 1.2, b.z, 0.28, 2.4, 0.1, j % 2 ? mA : mAA);
      if (c.tv) kutu(mob, 0.3, 1.35, b.z + 0.08, 1.2, 0.7, 0.04, mat(0x050506, { roughness: 0.2 }));
    }
    // Kanepe + oval sehpa
    if (c.kanepe) {
      var k = c.kanepe, mG = mat(RENK.yesil), s = k.rot ? -1 : 1;
      kutu(mob, k.x, 0.25, k.z, 2.0, 0.5, 0.9, mG); kutu(mob, k.x, 0.7, k.z + s * 0.4, 2.0, 0.5, 0.15, mG);
      var ov = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 0.35, 16), mat(0xe9e4d8, { roughness: 0.4 })); ov.scale.set(1, 1, 0.65); ov.position.set(k.x, 0.18, k.z - s * 1.1); mob.add(ov);
    }
    if (c.dolap) kutu(mob, -W / 2 + 0.35, 1.1, 1.3, 0.6, 2.2, 1.6, mAA);
    if (c.orkide) { var o = new T.Mesh(new T.SphereGeometry(0.22, 8, 6), mat(0xf4f1ea)); o.position.set(c.yatak.x + c.yatak.g / 2 + 0.38, 1.0, c.yatak.z - c.yatak.u / 2 + 0.25); mob.add(o); }
    // Banyo bloğu (yarı saydam)
    if (c.banyo) kutu(mob, -W / 2 + 0.9, 1.0, D / 2 - 1.2, 1.7, 2.0, 2.3, mat(RENK.cam, { transparent: true, opacity: 0.25, roughness: 0.1 }));
    // Balkon plakası + korkuluk
    if (c.balkon) {
      var bx = c.pencere.x, bg = 2.6;
      kutu(g, bx, -0.05, -D / 2 - 0.9, bg, 0.1, 1.5, mat(0x4a4a50));
      [-1, 1].forEach(function (a) { kutu(mob, bx + a * (bg / 2 - 0.03), 0.55, -D / 2 - 0.9, 0.04, 1.1, 1.4, mat(RENK.demir)); });
      kutu(mob, bx, 0.55, -D / 2 - 1.62, bg, 1.1, 0.04, mat(RENK.demir));
      kutu(mob, bx - 0.4, 0.22, -D / 2 - 0.9, 0.45, 0.44, 0.45, mat(RENK.demir)); kutu(mob, bx + 0.4, 0.22, -D / 2 - 0.9, 0.45, 0.44, 0.45, mat(RENK.demir));
    }
  }
  function temizle(g) {
    g.traverse(function (n) { if (n.geometry) n.geometry.dispose(); if (n.material) (Array.isArray(n.material) ? n.material : [n.material]).forEach(function (m) { m.dispose(); }); });
    while (g.children.length) g.remove(g.children[0]);
  }
  function aydinlat() {
    var gun = mod === "gun";
    if (!durum) return;
    durum.isik.hemi.intensity = gun ? 0.95 : 0.28; durum.isik.gun.intensity = gun ? 1.0 : 0.12; durum.isik.gun.color.setHex(gun ? 0xfff4e0 : 0x6f86b8);
    if (isiklar.pencere) { isiklar.pencere.color.setHex(gun ? 0xcfe3ff : 0x1b2a44); isiklar.pencere.emissive.setHex(gun ? 0xcfe3ff : 0x24365a); isiklar.pencere.emissiveIntensity = gun ? 0.9 : 0.5; }
    if (isiklar.serit) isiklar.serit.emissiveIntensity = gun ? 0.35 : 1.3;
    if (isiklar.lamba) isiklar.lamba.emissiveIntensity = gun ? 0.4 : 1.6;
    if (isiklar.nokta) isiklar.nokta.intensity = gun ? 0.3 : 2.2;
    ciz();
  }
  function ciz() { if (durum && !durum.calisiyor) { uygula(true); durum.isleyici.render(durum.sahne, durum.kamera); } }
  function uygula(anlik) {
    var a = anlik ? 1 : 0.12;
    don += (hedefDon - don) * a; yakin += (hedefYakin * temelYakin() - yakin) * a;
    grup.rotation.y = don;
    if (Math.abs(durum.kamera.zoom - yakin) > 0.002) { durum.kamera.zoom = yakin; durum.kamera.updateProjectionMatrix(); }
  }
  function temelYakin() {
    var c = MODEL[secili], en = (durum.tuval.clientWidth || 600) / (durum.tuval.clientHeight || 400);
    return Math.min(1.3, 17 / (c.w + c.d + 6)) * Math.min(1, en / 1.5) * 1.4;
  }
  var secili = "pera-oda";
  function odaDegistir(id) {
    if (!MODEL[id]) return; secili = id;
    if (!durum) return;
    temizle(grup); isiklar = {}; kur(grup, MODEL[id]); katmanlar(); aydinlat(); yakin = hedefYakin * temelYakin(); durum.kamera.zoom = yakin; durum.kamera.updateProjectionMatrix(); ciz();
    var e = d.getElementById("sahne-ozet"); if (e) e.textContent = N.oda(id).ad + " yerleşimi: " + N.oda(id).m2 + " m². Ölçülü kutu modeldir; fotoğraf değildir.";
  }
  function katmanlar() {
    d.querySelectorAll("[data-katman]").forEach(function (b) {
      var ad = b.getAttribute("data-katman"), acik = b.getAttribute("aria-pressed") === "true";
      grup.children.forEach(function (c) { if (c.name === ad) c.visible = acik; });
    });
  }

  /* ---------- Modlar: 3D · fotoğraf turu · yerleşim listesi ---------- */
  var fotoNo = 0;
  function fotoGoster() {
    var o = N.oda(secili), p = o.foto[((fotoNo % o.foto.length) + o.foto.length) % o.foto.length], img = d.getElementById("tur-foto");
    var yeni = N.resim(p, "(max-width: 900px) 100vw, 60vw", N.alt(p)); yeni.id = "tur-foto"; yeni.setAttribute("data-testid", "tur-foto"); img.replaceWith(yeni);
    d.getElementById("tur-sayac").textContent = (((fotoNo % o.foto.length) + o.foto.length) % o.foto.length + 1) + " / " + o.foto.length + " · Temsili görsel";
  }
  function modSec(m) {
    ["3d", "foto", "liste"].forEach(function (x) { var p = d.getElementById("mod-" + x); if (p) p.hidden = x !== m; });
    d.querySelectorAll("[data-mod]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-mod") === m)); });
    if (m === "foto") fotoGoster();
    if (m === "3d" && durum) setTimeout(function () { durum.surdur(); ciz(); }, 30);
  }

  function baslat() {
    secili = N.secili() || "pera-oda";
    var T = w.THREE; N3.THREE = T;
    durum = w.Ajans3D.baslat(tuval, {
      gorus: 38, uzaklik: 13, azamiDpr: 1.75,
      kare: function () { if (grup && durum) uygula(false); },
      kur: function (dd) {
        grup = new dd.THREE.Group(); dd.sahne.add(grup);
        dd.isik = { hemi: new dd.THREE.HemisphereLight(0xffffff, 0x222226, 0.95), gun: new dd.THREE.DirectionalLight(0xfff4e0, 1.0) };
        dd.isik.gun.position.set(-3, 9, 8); dd.sahne.add(dd.isik.hemi, dd.isik.gun);
        kur(grup, MODEL[secili]);
      }
    });
    if (durum) {
      w.Ajans3D.yorunge(durum, { aci: 0.62, egim: 0.5, yaricap: 13, hedef: new T.Vector3(0, 0.9, 0) });
      tuval.addEventListener("pointermove", function () { if (!durum.calisiyor) ciz(); });
      odaDegistir(secili);
      if (w.ResizeObserver) new w.ResizeObserver(function () { yakin = hedefYakin * temelYakin(); durum.kamera.zoom = yakin; durum.kamera.updateProjectionMatrix(); ciz(); }).observe(tuval);
    }
  }

  d.addEventListener("nova-oda", function (e) { odaDegistir(e.detail.id); if (!d.getElementById("mod-foto").hidden) fotoGoster(); });

  function dugmeler() {
    d.querySelectorAll("[data-mod]").forEach(function (b) { b.addEventListener("click", function () { modSec(b.getAttribute("data-mod")); }); });
    d.querySelectorAll("[data-katman]").forEach(function (b) { b.addEventListener("click", function () { b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); if (grup) { katmanlar(); ciz(); } }); });
    d.querySelectorAll("[data-isik]").forEach(function (b) {
      b.addEventListener("click", function () { mod = b.getAttribute("data-isik"); d.querySelectorAll("[data-isik]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); aydinlat(); });
    });
    d.querySelectorAll("[data-gorunum]").forEach(function (b) {
      b.addEventListener("click", function () {
        var g = b.getAttribute("data-gorunum");
        if (g === "sol") hedefDon += 0.35; else if (g === "sag") hedefDon -= 0.35; else if (g === "on") { hedefDon = -0.62; hedefYakin = 1; } else if (g === "kose") { hedefDon = 0; hedefYakin = 1; }
        else if (g === "yakin") { hedefYakin = hedefYakin > 1 ? 1 : 1.5; b.setAttribute("aria-pressed", String(hedefYakin > 1)); }
        if (!durum) return; if (!durum.calisiyor) { uygula(true); ciz(); }
      });
    });
    var onceki = d.getElementById("tur-onceki"), sonraki = d.getElementById("tur-sonraki");
    if (onceki) onceki.addEventListener("click", function () { fotoNo--; fotoGoster(); });
    if (sonraki) sonraki.addEventListener("click", function () { fotoNo++; fotoGoster(); });
  }
  /* Animasyon döngüsünde yumuşak geçiş: ajans-3d kare() yerine yorunge sonrası ek bir hafif döngü gerekmediği için
     döndürme/yakınlaştırma düğmeleri anlık uygulanır; azaltılmış harekette de aynı davranış geçerlidir. */
  function basla() { dugmeler(); baslat(); }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", basla); else basla();
})(window, document);
