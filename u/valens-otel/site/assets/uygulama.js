// Valens Pera (kurgusal) – ortak site davranışı. Sunucu yok: veriler yalnızca bu tarayıcı sekmesinde tutulur.
(function () {
  const ODALAR = [
    { id: "klasik", ad: "Klasik Oda", gorsel: "oda1", fiyat: 3400, m2: 22, kisi: 2, ozellik: ["Çift kişilik yatak", "Pera sokak manzarası", "Yağmur duşu"], metin: "Yüksek tavanlı, ahşap detaylı, şehir merkezinde sakin bir başlangıç." },
    { id: "edebi", ad: "Edebiyat Odası", gorsel: "oda3", fiyat: 5200, m2: 28, kisi: 2, ozellik: ["Kitaplık köşesi", "Klasik mobilya", "Çalışma masası"], metin: "Pera'nın yazarlarına selam veren, okuma köşeli sıcak bir oda." },
    { id: "ekspres", ad: "Ekspres Süit", gorsel: "oda4", fiyat: 6400, m2: 34, kisi: 3, ozellik: ["Oturma alanı", "Vintage tren detayları", "Kahve makinesi"], metin: "Yolculuk ruhunu taşıyan, ferah oturma alanlı süit." },
    { id: "balkon", ad: "Haliç Balkonlu Oda", gorsel: "oda2", fiyat: 7300, m2: 30, kisi: 2, ozellik: ["Fransız balkon", "Haliç manzarası", "Gün batımı"], metin: "Balkonundan Haliç'e uzanan manzarasıyla otelin en çok sevilen odası." }
  ];
  const EKSTRALAR = [
    { id: "kahvalti", ad: "Kahvaltı (kişi/gece)", fiyat: 450, kisiBasi: true },
    { id: "transfer", ad: "Havalimanı transferi (tek yön)", fiyat: 1900, kisiBasi: false },
    { id: "gec", ad: "Geç çıkış (16:00'ya kadar)", fiyat: 900, kisiBasi: false }
  ];
  const tl = n => new Intl.NumberFormat("tr-TR").format(Math.round(n)) + " TL";
  const depo = {
    al(k, v) { try { return JSON.parse(localStorage.getItem("valens:" + k)) ?? v; } catch (e) { return v; } },
    yaz(k, v) { try { localStorage.setItem("valens:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  function toast(m) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = m; t.classList.add("goster"); clearTimeout(t._z); t._z = setTimeout(() => t.classList.remove("goster"), 3200);
  }
  function gece(giris, cikis) { const a = new Date(giris), b = new Date(cikis); return Math.round((b - a) / 864e5); }
  function gun(n) { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  // Menü
  const btn = document.querySelector(".menu-dugme"), menu = document.querySelector(".menu");
  if (btn && menu) {
    btn.addEventListener("click", () => { const a = menu.classList.toggle("acik"); btn.setAttribute("aria-expanded", String(a)); btn.textContent = a ? "✕" : "☰"; });
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("acik"); btn.textContent = "☰"; }));
  }
  // Yıl
  document.querySelectorAll("[data-yil]").forEach(e => e.textContent = new Date().getFullYear());
  window.VALENS = { ODALAR, EKSTRALAR, tl, depo, toast, gece, gun };
})();
