/* Ajans simülasyon motoru (V2 Aşama 5) — dijital ikiz / interaktif otomasyon simülasyonları için ayrık olay benzetimi.
   Gerçek sistem DEĞİLDİR: her kullanım görünür "Simülasyon" etiketi taşır (kalite kapısı [data-simulasyon] öğesinde denetler).
   Tohumlu rastgelelik → aynı ayarlar aynı sonucu verir (karşılaştırma dürüst ve tekrarlanabilir).

   const sim = AjansSim.olustur({
     tohum: 7, sure: 480,                                   // dakika
     kaynaklar: { personel: 3 },                            // kapasite
     gelisler: [{ tur: "oda", aralik: 6, oncelik: 1 }],     // ortalama geliş aralığı (üstel)
     hizmet: { oda: { kaynak: "personel", sure: [18, 30] } } // [min, maks] dakika (üçgensel)
   });
   const sonuc = sim.calistir();       // { olcumler, zamanSerisi, olaylar }
   AjansSim.karsilastir(ayarA, ayarB)  // mevcut ↔ önerilen senaryo farkları
*/
(function () {
    "use strict";

    function rastgele(tohum) {   // mulberry32
        var s = (tohum >>> 0) || 1;
        return function () {
            s = (s + 0x6D2B79F5) >>> 0;
            var t = s;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    function ucgen(r, a, b, m) { m = m == null ? (a + b) / 2 : m; var u = r(), f = (m - a) / (b - a || 1); return u < f ? a + Math.sqrt(u * (b - a) * (m - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - m)); }
    function ustel(r, ort) { return -Math.log(1 - r()) * ort; }

    function dogrula(ayar) {
        if (!ayar || typeof ayar !== "object") throw new Error("simülasyon ayarı yok");
        if (!(ayar.sure > 0 && ayar.sure <= 60 * 24 * 31)) throw new Error("süre 0–44640 dakika olmalı");
        Object.keys(ayar.kaynaklar || {}).forEach(function (k) { if (!(ayar.kaynaklar[k] >= 0 && ayar.kaynaklar[k] <= 500)) throw new Error("kaynak kapasitesi geçersiz: " + k); });
        (ayar.gelisler || []).forEach(function (g) {
            if (!(g.aralik > 0)) throw new Error("geliş aralığı > 0 olmalı: " + g.tur);
            var h = (ayar.hizmet || {})[g.tur];
            if (!h || !(h.kaynak in ayar.kaynaklar) || !(h.sure && h.sure[0] >= 0 && h.sure[1] >= h.sure[0])) throw new Error("hizmet tanımı eksik: " + g.tur);
        });
    }

    function olustur(ayar) {
        dogrula(ayar);
        var r = rastgele(ayar.tohum || 1);
        var olaylar = [], kuyruk = {}, mesgul = {}, saat = 0, kimlik = 0;
        var tamam = [], seri = [], kullanim = {}, sonOlcum = 0, dinleyiciler = [];
        Object.keys(ayar.kaynaklar).forEach(function (k) { kuyruk[k] = []; mesgul[k] = 0; kullanim[k] = 0; });

        function planla(t, tip, veri) {   // basit öncelik kuyruğu (küçük ölçek için yeterli ve okunur)
            var o = { t: t, tip: tip, veri: veri, sira: kimlik++ }, i = olaylar.length;
            olaylar.push(o);
            while (i > 0 && (olaylar[i - 1].t > o.t || (olaylar[i - 1].t === o.t && olaylar[i - 1].sira > o.sira))) { olaylar[i] = olaylar[i - 1]; i--; }
            olaylar[i] = o;
        }
        function bildir(tip, veri) { for (var i = 0; i < dinleyiciler.length; i++) dinleyiciler[i](tip, veri, saat); }
        function hizmeteAl(k) {
            while (mesgul[k] < ayar.kaynaklar[k] && kuyruk[k].length) {
                kuyruk[k].sort(function (a, b) { return (b.oncelik - a.oncelik) || (a.gelis - b.gelis); });
                var is = kuyruk[k].shift(), h = ayar.hizmet[is.tur];
                mesgul[k]++;
                is.baslama = saat;
                planla(saat + ucgen(r, h.sure[0], h.sure[1], h.sure[2]), "bitis", is);
                bildir("basladi", is);
            }
        }
        function birikim(t) { Object.keys(mesgul).forEach(function (k) { kullanim[k] += mesgul[k] * (t - sonOlcum); }); sonOlcum = t; }

        (ayar.gelisler || []).forEach(function (g) { planla(ustel(r, g.aralik), "gelis", g); });
        (ayar.kesintiler || []).forEach(function (k) { planla(k.t, "kesinti", k); });

        function adim() {
            var o = olaylar.shift();
            if (!o || o.t > ayar.sure) return false;
            birikim(o.t);
            saat = o.t;
            if (o.tip === "gelis") {
                var g = o.veri, h = ayar.hizmet[g.tur];
                var is = { id: kimlik, tur: g.tur, gelis: saat, oncelik: g.oncelik || 0 };
                kuyruk[h.kaynak].push(is);
                bildir("geldi", is);
                planla(saat + ustel(r, g.aralik), "gelis", g);
                hizmeteAl(h.kaynak);
            } else if (o.tip === "bitis") {
                var b = o.veri, kk = ayar.hizmet[b.tur].kaynak;
                mesgul[kk]--;
                b.bitis = saat;
                tamam.push(b);
                bildir("bitti", b);
                hizmeteAl(kk);
            } else if (o.tip === "kesinti") {   // ör. personel molası: kapasite geçici değişir
                ayar.kaynaklar[o.veri.kaynak] = Math.max(0, ayar.kaynaklar[o.veri.kaynak] + o.veri.fark);
                bildir("kesinti", o.veri);
                hizmeteAl(o.veri.kaynak);
            }
            if (!seri.length || saat - seri[seri.length - 1].t >= (ayar.ornekleme || 10)) {
                var q = {}; Object.keys(kuyruk).forEach(function (k) { q[k] = kuyruk[k].length; });
                seri.push({ t: Math.round(saat), kuyruk: q, tamam: tamam.length });
            }
            return true;
        }
        function olcumler() {
            birikim(Math.min(saat, ayar.sure));
            var bekleme = tamam.map(function (x) { return x.baslama - x.gelis; });
            var sureler = tamam.map(function (x) { return x.bitis - x.gelis; });
            var ort = function (a) { return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : 0; };
            var p90 = function (a) { if (!a.length) return 0; var s = a.slice().sort(function (x, y) { return x - y; }); return s[Math.min(s.length - 1, Math.floor(s.length * 0.9))]; };
            var kul = {}; Object.keys(kullanim).forEach(function (k) { kul[k] = ayar.kaynaklar[k] ? Math.min(1, kullanim[k] / (ayar.kaynaklar[k] * Math.max(1, sonOlcum))) : 0; });
            var bekleyen = 0; Object.keys(kuyruk).forEach(function (k) { bekleyen += kuyruk[k].length; });
            return { tamamlanan: tamam.length, bekleyen: bekleyen, ortBekleme: +ort(bekleme).toFixed(1), p90Bekleme: +p90(bekleme).toFixed(1),
                     ortToplamSure: +ort(sureler).toFixed(1), kullanim: kul, sure: ayar.sure };
        }
        return {
            adim: adim,
            calistir: function () { var n = 0; while (adim() && n++ < 200000) {} return { olcumler: olcumler(), zamanSerisi: seri.slice(), tamamlanan: tamam.slice() }; },
            ilerle: function (dk) { var hedef = saat + dk, n = 0; while (olaylar.length && olaylar[0].t <= Math.min(hedef, ayar.sure) && n++ < 50000) adim(); saat = Math.min(hedef, ayar.sure); return olcumler(); },
            olcumler: olcumler,
            saat: function () { return saat; },
            dinle: function (f) { dinleyiciler.push(f); },
            durum: function () { var q = {}; Object.keys(kuyruk).forEach(function (k) { q[k] = { kuyruk: kuyruk[k].length, mesgul: mesgul[k], kapasite: ayar.kaynaklar[k] }; }); return q; }
        };
    }

    function kopya(o) { return JSON.parse(JSON.stringify(o)); }
    function karsilastir(mevcut, onerilen) {
        var a = olustur(kopya(mevcut)).calistir().olcumler, b = olustur(kopya(onerilen)).calistir().olcumler;
        var yuzde = function (x, y) { return x ? +(((y - x) / x) * 100).toFixed(1) : null; };
        return { mevcut: a, onerilen: b, fark: { tamamlanan: yuzde(a.tamamlanan, b.tamamlanan), ortBekleme: yuzde(a.ortBekleme, b.ortBekleme),
                                                 p90Bekleme: yuzde(a.p90Bekleme, b.p90Bekleme), ortToplamSure: yuzde(a.ortToplamSure, b.ortToplamSure) } };
    }

    /* Zorunlu, görünür simülasyon etiketi (dijital ikiz gerçek sistem gibi sunulmaz). */
    function etiketle(kap, metin) {
        if (!kap) return;
        kap.setAttribute("data-simulasyon", "");
        var e = kap.querySelector("[data-simulasyon-etiket]");
        if (!e) { e = document.createElement("p"); e.setAttribute("data-simulasyon-etiket", ""); kap.insertBefore(e, kap.firstChild); }
        e.textContent = metin || "Simülasyon — temsili verilerle çalışır; gerçek sistem bağlantısı yoktur.";
        e.setAttribute("role", "note");
    }

    window.AjansSim = { olustur: olustur, karsilastir: karsilastir, etiketle: etiketle, rastgele: rastgele };
})();
