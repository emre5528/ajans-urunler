/* Ajans bileşen çekirdeği — sektörden bağımsız, temaya CSS değişkenleriyle uyarlanır.
   Ağ erişimi yoktur; tüm veriler sayfada ya da yalıtılmış bellek-içi depoda tutulur.
   Bileşenler: Depo, biçimlendirme, Toast, Goster (kaydırma animasyonu), Galeri (tam ekran görüntüleyici),
   Takvim (fiyatlı tarih aralığı), Fiyat (şeffaf döküm), Slot (saat dilimi), Sepet, Form doğrulama. */
(function (w, d) {
  "use strict";
  var A = {};
  var AZ = w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches;

  A.depo = {
    al: function (k, v) { try { var x = w.localStorage.getItem(k); return x === null ? v : JSON.parse(x); } catch (e) { return v; } },
    yaz: function (k, v) { try { w.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    sil: function (k) { try { w.localStorage.removeItem(k); } catch (e) {} }
  };
  A.hash = function () { return (w.AJANS_HASH || "").replace(/^#/, ""); };
  A.tl = function (n) { return new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(Math.round(n)) + " ₺"; };
  A.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  A.el = function (etiket, nitelik, cocuklar) {
    var e = d.createElement(etiket);
    if (nitelik) Object.keys(nitelik).forEach(function (k) {
      if (k === "metin") e.textContent = nitelik[k];
      else if (k === "sinif") e.className = nitelik[k];
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), nitelik[k]);
      else if (nitelik[k] !== false && nitelik[k] != null) e.setAttribute(k, nitelik[k] === true ? "" : nitelik[k]);
    });
    (cocuklar || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? d.createTextNode(c) : c); });
    return e;
  };

  /* ---------- Tarih yardımcıları (yerel saat, ISO yyyy-aa-gg) ---------- */
  var T = A.tarih = {
    iso: function (t) { var a = new Date(t); a.setMinutes(a.getMinutes() - a.getTimezoneOffset()); return a.toISOString().slice(0, 10); },
    ayr: function (s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); },
    ekle: function (s, n) { var t = T.ayr(s); t.setDate(t.getDate() + n); return T.iso(t); },
    fark: function (a, b) { return Math.round((T.ayr(b) - T.ayr(a)) / 864e5); },
    bugun: function () { return T.iso(new Date()); },
    yaz: function (s, secenek) { return T.ayr(s).toLocaleDateString("tr-TR", secenek || { day: "numeric", month: "long" }); },
    haftaSonu: function (s) { var g = T.ayr(s).getDay(); return g === 5 || g === 6; }
  };

  /* ---------- Toast (erişilebilir canlı bölge) ---------- */
  A.toast = function (mesaj) {
    var t = d.getElementById("ajans-toast");
    if (!t) { t = A.el("div", { id: "ajans-toast", "class": "a-toast", role: "status", "aria-live": "polite" }); d.body.appendChild(t); }
    t.textContent = mesaj; t.classList.add("acik");
    clearTimeout(t._z); t._z = setTimeout(function () { t.classList.remove("acik"); }, 3200);
  };

  /* ---------- Kaydırmada görünme animasyonu (azaltılmış hareket tercihine uyar) ---------- */
  A.goster = function (kok) {
    var ogeler = (kok || d).querySelectorAll("[data-goster]");
    if (AZ || !("IntersectionObserver" in w)) { ogeler.forEach(function (e) { e.classList.add("gorundu"); }); return; }
    var g = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("gorundu"); g.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    ogeler.forEach(function (e, i) { e.style.setProperty("--gecikme", (i % 4) * 70 + "ms"); g.observe(e); });
  };

  /* ---------- Galeri + tam ekran görüntüleyici ----------
     <div data-galeri="ad"><button data-buyuk="assets/img/x-1600.webp" data-aciklama="…" data-kaynak="…"><img …></button>…</div> */
  A.galeri = function (kok) {
    (kok || d).querySelectorAll("[data-galeri]").forEach(function (g) {
      if (g._bagli) return; g._bagli = true;
      var ogeler = Array.prototype.slice.call(g.querySelectorAll("[data-buyuk]"));
      ogeler.forEach(function (o, i) { o.addEventListener("click", function (e) { e.preventDefault(); ac(ogeler, i, o); }); });
    });
    function ac(ogeler, i, donus) {
      var dlg = A.el("dialog", { "class": "a-isik", "aria-label": "Fotoğraf görüntüleyici", "data-testid": "isik-kutusu" });
      var img = A.el("img", { alt: "" }), alt = A.el("p", { "class": "a-isik-alt" }), sayac = A.el("span", { "class": "a-isik-sayac" });
      var kapat = A.el("button", { "class": "a-isik-kapat", "aria-label": "Kapat", "data-testid": "isik-kapat", metin: "✕" });
      var geri = A.el("button", { "class": "a-isik-ok a-sol", "aria-label": "Önceki fotoğraf", metin: "‹" });
      var ileri = A.el("button", { "class": "a-isik-ok a-sag", "aria-label": "Sonraki fotoğraf", "data-testid": "isik-ileri", metin: "›" });
      dlg.append(img, geri, ileri, kapat, A.el("div", { "class": "a-isik-bilgi" }, [sayac, alt]));
      d.body.appendChild(dlg);
      function goster(n) {
        i = (n + ogeler.length) % ogeler.length; var o = ogeler[i], k = o.querySelector("img");
        img.classList.remove("hazir"); img.src = o.getAttribute("data-buyuk"); img.alt = k ? k.alt : "";
        img.onload = function () { img.classList.add("hazir"); };
        alt.textContent = (o.getAttribute("data-aciklama") || (k && k.alt) || "") + (o.getAttribute("data-kaynak") ? " · " + o.getAttribute("data-kaynak") : "");
        sayac.textContent = (i + 1) + " / " + ogeler.length;
      }
      geri.onclick = function () { goster(i - 1); }; ileri.onclick = function () { goster(i + 1); };
      kapat.onclick = function () { dlg.close(); };
      dlg.addEventListener("close", function () { dlg.remove(); if (donus) donus.focus(); });
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") goster(i + 1); if (e.key === "ArrowLeft") goster(i - 1); });
      var bx = null;
      dlg.addEventListener("touchstart", function (e) { bx = e.touches[0].clientX; }, { passive: true });
      dlg.addEventListener("touchend", function (e) { if (bx === null) return; var f = e.changedTouches[0].clientX - bx; if (Math.abs(f) > 45) goster(i + (f < 0 ? 1 : -1)); bx = null; });
      goster(i); dlg.showModal(); kapat.focus();
    }
  };

  /* ---------- Fiyatlı müsaitlik takvimi ----------
     A.takvim(kap, { fiyat: function(iso){ return sayı | null(dolu) }, minGece, giris, cikis, aylar, degisti(giris, cikis) }) */
  A.takvim = function (kap, s) {
    var ay = T.ayr(s.giris || T.bugun()); ay.setDate(1);
    var giris = s.giris || null, cikis = s.cikis || null, minGece = s.minGece || 1;
    var bugun = T.bugun(), sinir = T.ekle(bugun, s.ufuk || 300);
    if (!s.giris) {   // ayın son haftasındaysak seçilebilir günleri olan sonraki aydan başla
      var kalan = new Date(ay.getFullYear(), ay.getMonth() + 1, 0).getDate() - T.ayr(bugun).getDate();
      if (kalan < 7 && (s.aylar || 1) === 1 || kalan < 3) ay.setMonth(ay.getMonth() + 1);
    }
    kap.classList.add("a-takvim"); kap.setAttribute("data-modul-ic", "takvim");
    function aySayisi() { return s.aylar || (kap.clientWidth > 620 ? 2 : 1); }
    function uygun(iso) { return iso >= bugun && iso <= sinir && s.fiyat(iso) !== null; }
    function araUygun(a, b) { for (var x = a; x < b; x = T.ekle(x, 1)) if (!uygun(x)) return false; return true; }
    function ciz() {
      kap.replaceChildren();
      var ust = A.el("div", { "class": "a-tk-ust" });
      var onc = A.el("button", { type: "button", "class": "a-tk-ok", "aria-label": "Önceki ay", metin: "‹" });
      var snr = A.el("button", { type: "button", "class": "a-tk-ok", "aria-label": "Sonraki ay", "data-testid": "takvim-sonraki", metin: "›" });
      onc.disabled = T.iso(ay) <= bugun.slice(0, 8) + "01";
      onc.onclick = function () { ay.setMonth(ay.getMonth() - 1); ciz(); }; snr.onclick = function () { ay.setMonth(ay.getMonth() + 1); ciz(); };
      var durum = A.el("p", { "class": "a-tk-durum", "aria-live": "polite", "data-testid": "takvim-durum" });
      durum.textContent = !giris ? "Giriş tarihini seçin" : !cikis ? "Çıkış tarihini seçin (en az " + minGece + " gece)" :
        T.yaz(giris) + " → " + T.yaz(cikis) + " · " + T.fark(giris, cikis) + " gece";
      ust.append(onc, durum, snr); kap.appendChild(ust);
      var izgara = A.el("div", { "class": "a-tk-aylar" });
      for (var m = 0; m < aySayisi(); m++) {
        var a = new Date(ay.getFullYear(), ay.getMonth() + m, 1), blok = A.el("div", { "class": "a-tk-ay" });
        blok.appendChild(A.el("h4", { metin: a.toLocaleDateString("tr-TR", { month: "long", year: "numeric" }) }));
        var tablo = A.el("div", { "class": "a-tk-gunler" });
        ["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pz"].forEach(function (g) { tablo.appendChild(A.el("span", { "class": "a-tk-bas", metin: g })); });
        for (var b = 0; b < (a.getDay() + 6) % 7; b++) tablo.appendChild(A.el("span"));
        var gunSay = new Date(a.getFullYear(), a.getMonth() + 1, 0).getDate();
        for (var g = 1; g <= gunSay; g++) {
          var iso = T.iso(new Date(a.getFullYear(), a.getMonth(), g)), f = iso >= bugun ? s.fiyat(iso) : null;
          var ok = uygun(iso), secili = iso === giris || iso === cikis, arada = giris && cikis && iso > giris && iso < cikis;
          var etiket = T.yaz(iso, { weekday: "long", day: "numeric", month: "long" }) + (ok ? ", gecelik " + A.tl(f) : iso < bugun ? ", geçmiş tarih" : iso > sinir ? ", henüz satışta değil" : ", dolu");
          var hucre = A.el("button", { type: "button", "class": "a-tk-gun" + (secili ? " secili" : "") + (arada ? " arada" : "") + (iso < bugun ? " gecmis" : !ok ? " dolu" : "") + (f && f <= (s.ucuz || 0) ? " ucuz" : ""),
            "data-tarih": iso, "aria-label": etiket, "aria-pressed": secili ? "true" : "false" },
            [A.el("b", { metin: String(g) }), A.el("small", { metin: ok ? Math.round(f / 100) / 10 + "b" : iso < bugun || iso > sinir ? "" : "dolu" })]);
          // Dolu gün yalnızca çıkış günü olarak seçilebilir (o gece konaklanmaz)
          hucre.disabled = !ok && !(giris && !cikis && iso > giris && araUygun(giris, iso));
          hucre.addEventListener("click", sec.bind(null, iso));
          tablo.appendChild(hucre);
        }
        blok.appendChild(tablo); izgara.appendChild(blok);
      }
      kap.appendChild(izgara);
      kap.appendChild(A.el("p", { "class": "a-tk-not", metin: "Fiyatlar bin ₺ cinsinden gecelik başlangıç fiyatıdır (örnek)." }));
    }
    function sec(iso) {
      if (!giris || cikis || iso <= giris) { giris = iso; cikis = null; }
      else if (T.fark(giris, iso) < minGece) { A.toast("En az " + minGece + " gece seçin"); return; }
      else if (!araUygun(giris, iso)) { A.toast("Seçtiğiniz aralıkta dolu geceler var"); giris = iso; cikis = null; }
      else cikis = iso;
      ciz(); if (s.degisti) s.degisti(giris, cikis);
    }
    ciz();
    var rz; w.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(ciz, 150); });
    return { ayarla: function (a, b) { giris = a; cikis = b; if (a) { ay = T.ayr(a); ay.setDate(1); } ciz(); }, secim: function () { return [giris, cikis]; } };
  };

  /* ---------- Şeffaf fiyat motoru ----------
     A.fiyat({ geceler:[{tarih,fiyat}], ekstralar:[{ad,tutar,birim:'konaklama'|'gece'|'kisi-gece'}], kisi, kdv, konaklamaVergisi, kademeler:[{gece,oran,ad}] }) */
  A.fiyat = function (p) {
    var n = p.geceler.length, satir = [], ara = 0;
    var oda = p.geceler.reduce(function (t, g) { return t + g.fiyat; }, 0);
    satir.push({ ad: n + " gece konaklama", tutar: oda, detay: p.geceler.map(function (g) { return T.yaz(g.tarih, { day: "numeric", month: "short" }) + ": " + A.tl(g.fiyat); }).join(" · ") });
    ara += oda;
    var kademe = (p.kademeler || []).filter(function (k) { return n >= k.gece; }).sort(function (a, b) { return b.oran - a.oran; })[0];
    if (kademe) { var ind = -Math.round(oda * kademe.oran); satir.push({ ad: kademe.ad, tutar: ind, indirim: true }); ara += ind; }
    (p.ekstralar || []).forEach(function (e) {
      var t = e.birim === "gece" ? e.tutar * n : e.birim === "kisi-gece" ? e.tutar * n * (p.kisi || 1) : e.tutar;
      satir.push({ ad: e.ad, tutar: t }); ara += t;
    });
    var odaNet = oda + (kademe ? -Math.round(oda * kademe.oran) : 0);   // vergi indirim sonrası oda bedelinden
    var kv = p.konaklamaVergisi ? Math.round(odaNet * p.konaklamaVergisi) : 0;
    if (kv) satir.push({ ad: "Konaklama vergisi (%" + Math.round(p.konaklamaVergisi * 100) + ")", tutar: kv, vergi: true });
    var toplam = ara + kv;
    return { satirlar: satir, toplam: toplam, kdvDahil: true, kdv: p.kdv ? Math.round(odaNet - odaNet / (1 + p.kdv)) : 0, gece: n };
  };
  A.dokum = function (kap, sonuc) {
    kap.replaceChildren();
    sonuc.satirlar.forEach(function (s) {
      kap.appendChild(A.el("div", { "class": "a-dk-satir" + (s.indirim ? " indirim" : "") }, [
        A.el("span", {}, [s.ad, s.detay ? A.el("small", { metin: s.detay }) : null]), A.el("b", { metin: A.tl(s.tutar) })]));
    });
    kap.appendChild(A.el("div", { "class": "a-dk-satir toplam" }, [A.el("span", { metin: "Toplam" }), A.el("b", { "data-testid": "fiyat-toplam", metin: A.tl(sonuc.toplam) })]));
    if (sonuc.kdv) kap.appendChild(A.el("p", { "class": "a-dk-not", metin: "Fiyatlara KDV dahildir (oda bedelindeki KDV: " + A.tl(sonuc.kdv) + "; ekstralar kendi oranıyla). Örnek fiyatlardır." }));
  };

  /* ---------- Saat dilimi seçici ---------- A.slot(kap, { dilimler:['18:00',…], durum: fn(saat)->'bos'|'az'|'dolu', secili, degisti(s) }) */
  A.slot = function (kap, s) {
    var secili = s.secili || null;
    function ciz() {
      kap.replaceChildren(); kap.classList.add("a-slotlar"); kap.setAttribute("role", "radiogroup");
      kap.setAttribute("aria-label", s.etiket || "Saat seçimi");
      s.dilimler.forEach(function (x) {
        var dr = s.durum(x), b = A.el("button", { type: "button", role: "radio", "aria-checked": String(x === secili), "class": "a-slot " + dr + (x === secili ? " secili" : ""),
          "data-saat": x, "aria-label": x + (dr === "dolu" ? " dolu" : dr === "az" ? " son masalar" : " müsait") }, [A.el("b", { metin: x }), A.el("small", { metin: dr === "dolu" ? "Dolu" : dr === "az" ? "Son yerler" : "Müsait" })]);
        b.disabled = dr === "dolu";
        b.tabIndex = x === secili || (!secili && !b.disabled && !kap.querySelector("[tabindex='0']")) ? 0 : -1;
        b.onclick = function () { secili = x; ciz(); if (s.degisti) s.degisti(x); var y = kap.querySelector("[data-saat='" + x + "']"); if (y) y.focus(); };
        kap.appendChild(b);
      });
    }
    kap.addEventListener("keydown", function (e) {   // radyo grubu: ok tuşlarıyla müsait saatler arasında gezinme
      if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].indexOf(e.key) < 0) return;
      var t = Array.prototype.filter.call(kap.querySelectorAll(".a-slot"), function (b) { return !b.disabled; }), i = t.indexOf(d.activeElement);
      if (i < 0) return; e.preventDefault();
      t[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + t.length) % t.length].click();
    });
    ciz();
    return { yenile: function (yeni) { if (yeni) s = Object.assign(s, yeni); if (secili && s.durum(secili) === "dolu") secili = null; ciz(); }, deger: function () { return secili; } };
  };

  /* ---------- Sepet (olay tabanlı) ---------- */
  A.Sepet = function (anahtar) {
    var x = A.depo.al(anahtar, []), dinleyici = [];
    function bildir() { A.depo.yaz(anahtar, x); dinleyici.forEach(function (f) { f(x); }); }
    return {
      ogeler: function () { return x.slice(); },
      ekle: function (o) {
        var k = o.id + "|" + (o.secenekler || []).join(",") + "|" + (o.not || "");
        var v = x.find(function (y) { return y.k === k; });
        if (v) v.adet += o.adet || 1; else x.push(Object.assign({ k: k, adet: o.adet || 1 }, o));
        bildir();
      },
      adet: function (k, n) { x = x.map(function (y) { return y.k === k ? Object.assign(y, { adet: y.adet + n }) : y; }).filter(function (y) { return y.adet > 0; }); bildir(); },
      bosalt: function () { x = []; bildir(); },
      toplam: function () { return x.reduce(function (t, y) { return t + y.birim * y.adet; }, 0); },
      sayi: function () { return x.reduce(function (t, y) { return t + y.adet; }, 0); },
      dinle: function (f) { dinleyici.push(f); f(x); }
    };
  };

  /* ---------- Form doğrulama (Türkçe ileti, alan altında açıklama, odak ilk hataya) ---------- */
  A.dogrula = function (form) {
    var ilk = null;
    form.querySelectorAll("input,select,textarea").forEach(function (g) {
      var kutu = g.closest(".a-alan") || g.parentElement, ileti = kutu.querySelector(".a-hata");
      if (!ileti) { ileti = A.el("small", { "class": "a-hata", id: (g.id || g.name) + "-hata", "aria-live": "polite" }); kutu.appendChild(ileti); }
      var m = "";
      if (g.validity.valueMissing) m = g.type === "checkbox" ? "Devam etmek için onay gerekli." : "Bu alan zorunlu.";
      else if (g.validity.typeMismatch && g.type === "email") m = "Geçerli bir e-posta adresi girin.";
      else if (g.validity.patternMismatch) m = g.getAttribute("data-desen-iletisi") || "Biçim geçersiz.";
      else if (g.validity.tooShort) m = "En az " + g.minLength + " karakter girin.";
      ileti.textContent = m; g.setAttribute("aria-invalid", m ? "true" : "false");
      if (m) g.setAttribute("aria-describedby", ileti.id);
      if (m && !ilk) ilk = g;
    });
    if (ilk) ilk.focus();
    return !ilk;
  };

  /* ---------- Mobil menü ---------- [data-menu-dugme] + [data-menu] */
  A.menu = function () {
    var b = d.querySelector("[data-menu-dugme]"), m = d.querySelector("[data-menu]");
    if (!b || !m) return;
    function ayarla(acik) { m.classList.toggle("acik", acik); b.setAttribute("aria-expanded", String(acik)); d.body.classList.toggle("menu-acik", acik); }
    b.addEventListener("click", function () { ayarla(!m.classList.contains("acik")); });
    m.addEventListener("click", function (e) { if (e.target.closest("a")) ayarla(false); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") ayarla(false); });
  };

  /* ---------- Başlık gölgesi + etkin bağlantı ---------- */
  A.baslik = function () {
    var h = d.querySelector("[data-baslik]"); if (!h) return;
    function k() { h.classList.toggle("kaydi", w.scrollY > 12); }
    w.addEventListener("scroll", k, { passive: true }); k();
  };

  A.basla = function () { A.menu(); A.baslik(); A.goster(); A.galeri(); };
  w.Ajans = A;
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", A.basla); else A.basla();
})(window, document);
