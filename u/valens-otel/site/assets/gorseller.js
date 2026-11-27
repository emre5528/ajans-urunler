// Özgün vektör illüstrasyonlar (harici görsel/lisans yok). data-gorsel="ad" olan öğelere yerleştirilir.
(function () {
  const G = {
    sehir: `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Pera çatıları ve Galata Kulesi üzerinde gün batımı illüstrasyonu">
      <defs><linearGradient id="gk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2440"/><stop offset=".45" stop-color="#7a4a5a"/><stop offset=".75" stop-color="#e08a5a"/><stop offset="1" stop-color="#f3c48d"/></linearGradient>
      <radialGradient id="gg" cx=".72" cy=".62" r=".35"><stop offset="0" stop-color="#ffe2a6"/><stop offset="1" stop-color="#ffe2a6" stop-opacity="0"/></radialGradient>
      <linearGradient id="su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8735a"/><stop offset="1" stop-color="#2a2f45"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#gk)"/><circle cx="1150" cy="560" r="110" fill="#ffd79a"/><rect width="1600" height="900" fill="url(#gg)"/>
      <g fill="#3a2b3f" opacity=".55"><path d="M0 610 Q200 560 380 600 T760 590 T1160 600 T1600 580 V900 H0Z"/></g>
      <g fill="#2a2236"><path d="M560 640 h70 v-60 l35 -30 35 30 v60 h40 v-90 h60 v90 h30 v-50 h80 v50 h50 v-120 l30 -20 30 20 v120 h40 v260 H560Z"/>
      <rect x="1000" y="330" width="70" height="330"/><path d="M990 330 l45 -120 45 120Z"/><rect x="1012" y="380" width="46" height="18" fill="#ffd79a" opacity=".8"/>
      <path d="M1070 660 h60 v-70 h70 v70 h90 v-40 h80 v40 h230 v240 H1070Z"/><path d="M0 680 h120 v-50 h90 v50 h110 v-80 h120 v80 h120 v220 H0Z"/></g>
      <rect y="760" width="1600" height="140" fill="url(#su)" opacity=".9"/>
      <g fill="#ffd79a" opacity=".85"><rect x="610" y="700" width="10" height="14"/><rect x="760" y="690" width="10" height="14"/><rect x="880" y="660" width="10" height="14"/><rect x="1180" y="690" width="10" height="14"/><rect x="1300" y="700" width="10" height="14"/><rect x="180" y="700" width="10" height="14"/></g>
      <g stroke="#ffd79a" stroke-opacity=".35" stroke-width="3"><path d="M200 800 h120 M500 830 h160 M1100 815 h200 M1350 845 h120"/></g></svg>`,
    oda1: `<svg viewBox="0 0 400 300" role="img" aria-label="Klasik oda illüstrasyonu"><rect width="400" height="300" fill="#e9dccd"/><rect x="250" y="30" width="110" height="150" fill="#9fb4c9"/><rect x="250" y="30" width="110" height="150" fill="none" stroke="#7a5b46" stroke-width="8"/>
      <path d="M250 105 h110 M305 30 v150" stroke="#7a5b46" stroke-width="5"/><rect x="40" y="150" width="200" height="90" rx="10" fill="#f8f3ec"/><rect x="40" y="120" width="200" height="40" rx="10" fill="#8c5a44"/><rect x="60" y="140" width="60" height="26" rx="8" fill="#fff"/><rect x="150" y="140" width="60" height="26" rx="8" fill="#fff"/>
      <rect x="40" y="232" width="200" height="14" fill="#6d4836"/><rect x="0" y="250" width="400" height="50" fill="#c8a98d"/><circle cx="300" cy="230" r="24" fill="#2f6f5a"/><rect x="296" y="230" width="8" height="30" fill="#6d4836"/></svg>`,
    oda2: `<svg viewBox="0 0 400 300" role="img" aria-label="Haliç manzaralı balkonlu oda illüstrasyonu"><rect width="400" height="300" fill="#2b3550"/><rect x="0" y="0" width="400" height="190" fill="#f0b98a"/><circle cx="300" cy="120" r="40" fill="#ffe0a8"/>
      <path d="M0 150 h60 v-30 h40 v30 h50 v-60 l20 -40 20 40 v60 h80 v-25 h50 v25 h80 v40 H0Z" fill="#3a2b3f"/><rect y="190" width="400" height="20" fill="#c86f55"/>
      <g stroke="#1d2430" stroke-width="6"><path d="M0 230 h400"/><path d="M30 230 v70 M80 230 v70 M130 230 v70 M180 230 v70 M230 230 v70 M280 230 v70 M330 230 v70 M380 230 v70"/></g>
      <rect x="140" y="250" width="70" height="40" rx="6" fill="#e2a77c"/></svg>`,
    oda3: `<svg viewBox="0 0 400 300" role="img" aria-label="Edebi temalı oda illüstrasyonu"><rect width="400" height="300" fill="#3f2e2a"/><rect x="30" y="40" width="120" height="180" fill="#5b4038"/>
      <g fill="#c07a4f"><rect x="40" y="55" width="16" height="50"/><rect x="60" y="62" width="12" height="43"/><rect x="76" y="50" width="18" height="55"/><rect x="98" y="58" width="14" height="47"/><rect x="40" y="125" width="20" height="45"/><rect x="64" y="120" width="14" height="50"/><rect x="82" y="128" width="22" height="42"/></g>
      <rect x="190" y="160" width="180" height="80" rx="10" fill="#efe5d9"/><rect x="190" y="130" width="180" height="40" rx="10" fill="#7a2f2f"/><rect x="0" y="240" width="400" height="60" fill="#5b3a2e"/>
      <circle cx="330" cy="70" r="26" fill="#ffe0a8" opacity=".9"/><rect x="326" y="96" width="8" height="40" fill="#1d1a19"/></svg>`,
    oda4: `<svg viewBox="0 0 400 300" role="img" aria-label="Doğu Ekspresi temalı oda illüstrasyonu"><rect width="400" height="300" fill="#1f2a2c"/><rect x="0" y="40" width="400" height="140" fill="#2f4b4a"/>
      <g fill="#c9a86a"><rect x="20" y="60" width="80" height="50" rx="6"/><rect x="120" y="60" width="80" height="50" rx="6"/><rect x="220" y="60" width="80" height="50" rx="6"/><rect x="320" y="60" width="70" height="50" rx="6"/></g>
      <rect x="40" y="170" width="320" height="70" rx="12" fill="#e9dccd"/><rect x="40" y="150" width="320" height="30" rx="10" fill="#7d4b2a"/><rect y="240" width="400" height="60" fill="#3a2a22"/>
      <path d="M0 200 h40 M360 200 h40" stroke="#c9a86a" stroke-width="6"/></svg>`,
    teras: `<svg viewBox="0 0 400 300" role="img" aria-label="Teras bar illüstrasyonu"><defs><linearGradient id="tk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f55"/><stop offset="1" stop-color="#e08a5a"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#tk)"/><path d="M0 170 h50 v-30 h40 v30 h60 v-70 l18 -36 18 36 v70 h70 v-28 h40 v28 h104 v40 H0Z" fill="#2a2236"/>
      <rect y="210" width="400" height="90" fill="#1d2430"/><g fill="#ffd79a"><circle cx="40" cy="40" r="4"/><circle cx="110" cy="52" r="4"/><circle cx="180" cy="44" r="4"/><circle cx="250" cy="54" r="4"/><circle cx="320" cy="42" r="4"/></g>
      <path d="M20 40 Q75 70 110 52 T180 44 T250 54 T320 42 T390 50" stroke="#ffd79a" stroke-opacity=".5" fill="none"/>
      <g fill="#c07a4f"><rect x="70" y="230" width="60" height="8" rx="4"/><rect x="96" y="238" width="8" height="40"/><rect x="270" y="230" width="60" height="8" rx="4"/><rect x="296" y="238" width="8" height="40"/></g></svg>`,
    kahvalti: `<svg viewBox="0 0 400 300" role="img" aria-label="Kahvaltı sofrası illüstrasyonu"><rect width="400" height="300" fill="#efe5d9"/><ellipse cx="200" cy="170" rx="170" ry="100" fill="#fff"/>
      <circle cx="140" cy="150" r="38" fill="#f3d3a1"/><circle cx="140" cy="150" r="22" fill="#e2a77c"/><circle cx="250" cy="140" r="30" fill="#c0463a"/><circle cx="250" cy="140" r="18" fill="#8f2d26"/>
      <rect x="190" y="190" width="80" height="34" rx="12" fill="#e9c46a"/><circle cx="110" cy="220" r="20" fill="#2f6f5a"/><path d="M300 200 q20 -40 40 0 z" fill="#f4a261"/><rect x="310" y="90" width="34" height="46" rx="6" fill="#8c5a44"/></svg>`,
    harita: `<svg viewBox="0 0 600 360" role="img" aria-label="Konum şeması (temsili)"><rect width="600" height="360" fill="#e9e1d6"/><path d="M0 250 C120 220 220 300 360 260 S520 220 600 240 V360 H0Z" fill="#9fb4c9"/>
      <g stroke="#fff" stroke-width="10" fill="none"><path d="M40 40 L560 200"/><path d="M120 0 L200 360"/><path d="M380 0 L330 360"/></g><g stroke="#d8cbbb" stroke-width="4"><path d="M0 120 H600 M0 190 H600"/></g>
      <circle cx="300" cy="140" r="14" fill="#c07a4f"/><circle cx="300" cy="140" r="30" fill="#c07a4f" opacity=".25"/><text x="320" y="132" font-family="sans-serif" font-size="16" fill="#22262d">Valens Pera (temsili konum)</text>
      <text x="420" y="300" font-family="sans-serif" font-size="14" fill="#2a3a55">Haliç</text></svg>`,
    logo: `<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="none" stroke="#e2a77c" stroke-width="1.5"/><path d="M12 12 L20 29 L28 12" fill="none" stroke="#e2a77c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };
  document.querySelectorAll("[data-gorsel]").forEach(e => { e.innerHTML = G[e.dataset.gorsel] || ""; });
  window.VALENS_GORSEL = G;
})();
