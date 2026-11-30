/* Ajans 3D başlatıcı (V2 Aşama 5) — three.js r159 (MIT, yerel) üzerinde güvenli, performanslı sahne yaşam döngüsü.
   Kullanım: <canvas data-3d id="sahne"></canvas><img data-3d-yedek src="assets/img/...webp" alt="...">
   Ajans3D.baslat(document.getElementById("sahne"), { kur({THREE, sahne, kamera, isleyici}) { ... }, kare(t, dt) { ... } });
   - WebGL yoksa / bağlam kaybolursa: [data-3d-yedek] gösterilir, tuval gizlenir (sayfa işlevini kaybetmez).
   - prefers-reduced-motion: tek kare çizilir, animasyon döngüsü çalışmaz.
   - Ekran dışında veya sekme gizliyken duraklar; cihaz piksel oranı en fazla 2; boyut ResizeObserver ile.
*/
(function () {
    "use strict";
    var azHareket = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function webglVar() {
        try {
            var c = document.createElement("canvas");
            return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
        } catch (e) { return false; }
    }

    function yedegeGec(tuval, neden) {
        var kap = tuval.closest("[data-3d-kap]") || tuval.parentNode;
        var yedek = kap && kap.querySelector("[data-3d-yedek]");
        tuval.hidden = true;
        if (yedek) yedek.hidden = false;
        tuval.setAttribute("data-3d-durum", "yedek:" + neden);
    }

    function baslat(tuval, ayar) {
        ayar = ayar || {};
        if (!tuval || !window.THREE || !webglVar()) { if (tuval) yedegeGec(tuval, "webgl-yok"); return null; }
        var THREE = window.THREE;
        var kap = tuval.closest("[data-3d-kap]") || tuval.parentNode;
        var yedek = kap && kap.querySelector("[data-3d-yedek]");
        var isleyici;
        try {
            isleyici = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, alpha: true, powerPreference: "high-performance" });
        } catch (e) { yedegeGec(tuval, "baglam"); return null; }
        if (yedek) yedek.hidden = true;
        isleyici.setPixelRatio(Math.min(window.devicePixelRatio || 1, ayar.azamiDpr || 2));
        if ("outputColorSpace" in isleyici) isleyici.outputColorSpace = THREE.SRGBColorSpace;
        var sahne = new THREE.Scene();
        var kamera = new THREE.PerspectiveCamera(ayar.gorus || 45, 1, 0.1, 200);
        kamera.position.set(0, 1.5, ayar.uzaklik || 6);
        var durum = { THREE: THREE, sahne: sahne, kamera: kamera, isleyici: isleyici, tuval: tuval, gorunur: true, calisiyor: false };

        function boyutla() {
            var g = tuval.clientWidth || 300, y = tuval.clientHeight || 200;
            isleyici.setSize(g, y, false);
            kamera.aspect = g / y;
            kamera.updateProjectionMatrix();
            if (!durum.calisiyor) ciz(performance.now(), 0);
        }
        function ciz(t, dt) {
            if (ayar.kare) ayar.kare(t / 1000, dt / 1000, durum);
            isleyici.render(sahne, kamera);
        }
        var son = 0, istek = 0;
        function dongu(t) {
            istek = 0;
            if (!durum.gorunur || document.hidden || azHareket) { durum.calisiyor = false; return; }
            ciz(t, son ? Math.min(t - son, 100) : 16);
            son = t;
            istek = requestAnimationFrame(dongu);
        }
        function surdur() {
            if (azHareket) { ciz(performance.now(), 0); return; }
            if (!istek && durum.gorunur && !document.hidden) { durum.calisiyor = true; son = 0; istek = requestAnimationFrame(dongu); }
        }
        try {
            if (ayar.kur) ayar.kur(durum);
        } catch (e) { isleyici.dispose(); yedegeGec(tuval, "kurulum"); if (window.console) console.error("3D sahne kurulamadı:", e); return null; }

        tuval.addEventListener("webglcontextlost", function (e) { e.preventDefault(); if (istek) cancelAnimationFrame(istek); istek = 0; yedegeGec(tuval, "baglam-kaybi"); });
        if (window.ResizeObserver) new ResizeObserver(boyutla).observe(tuval); else window.addEventListener("resize", boyutla);
        if (window.IntersectionObserver) new IntersectionObserver(function (g) { durum.gorunur = g[0].isIntersecting; if (durum.gorunur) surdur(); }, { rootMargin: "80px" }).observe(tuval);
        document.addEventListener("visibilitychange", function () { if (!document.hidden) surdur(); });
        boyutla();
        surdur();
        tuval.setAttribute("data-3d-durum", azHareket ? "statik" : "calisiyor");
        durum.durdur = function () { durum.gorunur = false; };
        durum.surdur = function () { durum.gorunur = true; surdur(); };
        return durum;
    }

    /* Dokunmatik + fare ile yörünge döndürme (OrbitControls ağırlığı olmadan; yatay kaydırmayı sayfaya bırakmaz yalnızca tuvalde). */
    function yorunge(durum, ayar) {
        if (!durum) return null;
        ayar = ayar || {};
        var a = ayar.aci || 0, e = ayar.egim || 0.25, r = ayar.yaricap || durum.kamera.position.length(), hedef = ayar.hedef || new durum.THREE.Vector3();
        var basX = 0, basY = 0, suruk = false, tuval = durum.tuval;
        tuval.style.touchAction = "pan-y";
        function guncelle() {
            e = Math.max(-0.2, Math.min(1.2, e));
            durum.kamera.position.set(hedef.x + r * Math.sin(a) * Math.cos(e), hedef.y + r * Math.sin(e), hedef.z + r * Math.cos(a) * Math.cos(e));
            durum.kamera.lookAt(hedef);
            if (!durum.calisiyor) durum.isleyici.render(durum.sahne, durum.kamera);
        }
        tuval.addEventListener("pointerdown", function (o) { suruk = true; basX = o.clientX; basY = o.clientY; tuval.setPointerCapture(o.pointerId); });
        tuval.addEventListener("pointermove", function (o) { if (!suruk) return; a -= (o.clientX - basX) * 0.008; e += (o.clientY - basY) * 0.005; basX = o.clientX; basY = o.clientY; guncelle(); });
        tuval.addEventListener("pointerup", function () { suruk = false; });
        tuval.addEventListener("pointercancel", function () { suruk = false; });
        tuval.addEventListener("keydown", function (o) {
            if (o.key === "ArrowLeft") a += 0.15; else if (o.key === "ArrowRight") a -= 0.15; else if (o.key === "ArrowUp") e += 0.1; else if (o.key === "ArrowDown") e -= 0.1; else return;
            o.preventDefault(); guncelle();
        });
        if (!tuval.hasAttribute("tabindex")) tuval.tabIndex = 0;
        guncelle();
        return { guncelle: guncelle };
    }

    window.Ajans3D = { baslat: baslat, yorunge: yorunge, webglVar: webglVar };
})();
