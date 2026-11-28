/* Dişdurak Moda — tedavi verisi, filtre, SSS akordeonu, çok adımlı randevu, WhatsApp simülasyonu.
   KURGUSAL işletme · statik prototip: hiçbir veri gönderilmez, doluluk örnek (simülasyon) verisidir. */
(function (w, d) {
  "use strict";
  var A = w.Ajans, T = A.tarih;

  /* ---------- Veri ---------- */
  var KAT = { koruyucu: "Muayene ve koruyucu", restoratif: "Dolgu ve kanal", estetik: "Estetik", cerrahi: "İmplant ve cerrahi", ortodonti: "Ortodonti", cocuk: "Çocuk" };
  var TED = [
    { id: "ilk-muayene", k: "koruyucu", ad: "Kapsamlı ilk muayene", sure: 45,
      ozet: "Şikâyetinizi dinler, ağzınızın genel durumunu birlikte değerlendiririz. Gerekirse düşük dozlu dijital röntgen alınır.",
      hazirlik: "Kullandığınız ilaçların listesini ve varsa eski röntgenlerinizi getirin. Aç gelmenize gerek yok.",
      asama: ["Karşılama ve şikâyet görüşmesi", "Klinik muayene, gerekirse dijital röntgen", "Bulguların sade bir dille anlatılması", "Yazılı tedavi planı ve seçenekler"] },
    { id: "temizlik", k: "koruyucu", ad: "Diş taşı temizliği ve cila", sure: 40,
      ozet: "Diş yüzeylerindeki plak ve diş taşını nazikçe temizler, eve götürebileceğiniz bakım önerileri veririz.",
      hazirlik: "İşlemden önce dişlerinizi her zamanki gibi fırçalayın. Diş eti hassasiyetinizi başlangıçta söylemeniz yeterli.",
      asama: ["Diş eti ve diş yüzeyi kontrolü", "Ultrasonik diş taşı temizliği", "El aletleriyle ince temizlik", "Cila ve ev bakımı önerileri"] },
    { id: "dolgu", k: "restoratif", ad: "Estetik (kompozit) dolgu", sure: 45,
      ozet: "Çürüğü temizler, dişin kendi rengine yakın bir dolgu malzemesiyle kapatırız.",
      hazirlik: "Özel bir hazırlık gerekmez. Uyuşma geçene kadar sıcak içecek ve sert gıdalardan kaçının.",
      asama: ["Muayene ve işlem alanının uyuşturulması", "Çürüğün temizlenmesi", "Dolgunun katman katman yerleştirilmesi", "Isırma uyumunun kontrolü ve cila"] },
    { id: "kanal", k: "restoratif", ad: "Kanal tedavisi", sure: 60,
      ozet: "Enfekte ya da hasarlı diş sinirini temizleyerek dişin ağızda kalmasına yardımcı oluruz. Dişin durumuna göre bir ya da iki seans sürer.",
      hazirlik: "Ağrı ve şişlik varsa randevuda belirtin. İşlemden önce hafif bir şeyler yemeniz iyi olur.",
      asama: ["Röntgen ve ağrı değerlendirmesi", "Lokal anestezi", "Kanalların temizlenmesi ve şekillendirilmesi", "Kanal dolumu ve kalıcı dolgu planı"] },
    { id: "beyazlatma", k: "estetik", ad: "Ofis tipi diş beyazlatma", sure: 60,
      ozet: "Klinikte, diş etleri korunarak uygulanan kontrollü beyazlatma. Sonuç kişiden kişiye değişir; uygunluk muayenede belirlenir.",
      hazirlik: "Önce muayene ve temizlik gerekir. Dişlerde hassasiyetiniz varsa mutlaka söyleyin.",
      asama: ["Uygunluk muayenesi ve renk kaydı", "Diş etlerinin korunması", "Beyazlatıcı jelin kontrollü uygulanması", "Hassasiyet önerileri ve bakım rehberi"] },
    { id: "lamina", k: "estetik", ad: "Gülüş planlaması ve porselen lamina", sure: 60,
      ozet: "Dişlerin şekil, renk ve oranını birlikte konuştuğumuz planlama görüşmesi. Tedavi uygunsa birkaç seansa yayılır.",
      hazirlik: "Beğendiğiniz gülüş örneklerini ve beklentilerinizi paylaşmanız süreci kolaylaştırır.",
      asama: ["Beklenti görüşmesi ve ağız içi muayene", "Dijital ölçü ve fotoğraf kaydı", "Plan sunumu, seçenekler ve yazılı bilgilendirme", "Onayınızla tedavi seansları"] },
    { id: "implant", k: "cerrahi", ad: "Diş implantı", sure: 60,
      ozet: "Eksik dişin yerine titanyum vida ve üzerine yapılan protezle kalıcı çözüm. Cerrahi seans öncesinde ayrı bir planlama yapılır.",
      hazirlik: "Önce muayene ve 3 boyutlu görüntüleme planlanır. Kan sulandırıcı ya da kronik bir ilaç kullanıyorsanız hekiminize bildirin.",
      asama: ["Muayene ve 3 boyutlu görüntüleme", "Yazılı plan, malzeme ve marka bilgisi", "Lokal anestezi altında cerrahi seans", "İyileşme kontrolleri, ardından protez"] },
    { id: "yirmi-yas", k: "cerrahi", ad: "Yirmi yaş dişi çekimi", sure: 45,
      ozet: "Gömülü ya da sorun çıkaran yirmi yaş dişlerinin planlı ve konforlu çekimi.",
      hazirlik: "Röntgen görüntüsü gerekir. İşlem günü refakatçi getirmeniz ve hafif bir öğün yemeniz önerilir.",
      asama: ["Röntgen incelemesi", "Lokal anestezi", "Dişin çıkarılması", "Dikiş, soğuk uygulama ve bakım talimatı"] },
    { id: "seffaf-plak", k: "ortodonti", ad: "Şeffaf plak (ortodonti) görüşmesi", sure: 45,
      ozet: "Dişlerinizin dizilimi için şeffaf plakların uygun olup olmadığını dijital ölçüyle birlikte değerlendiririz.",
      hazirlik: "Daha önce ortodonti tedavisi gördüyseniz kayıtlarınızı getirin.",
      asama: ["Ortodontik muayene", "Dijital ağız içi ölçü", "Uygunluk ve süre değerlendirmesi", "Yazılı plan ve kontrol takvimi"] },
    { id: "tel", k: "ortodonti", ad: "Sabit tel tedavisi görüşmesi", sure: 45,
      ozet: "Çocuk, genç ve yetişkinler için sabit tel seçeneklerinin anlatıldığı ilk ortodonti görüşmesi.",
      hazirlik: "Panoramik röntgeniniz varsa getirin; yoksa kliniğimizde çekilir.",
      asama: ["Ortodontik muayene", "Röntgen ve fotoğraf kaydı", "Tedavi seçeneklerinin anlatılması", "Yazılı plan ve kontrol sıklığı"] },
    { id: "cocuk", k: "cocuk", ad: "Çocuk diş hekimliği: tanışma muayenesi", sure: 30,
      ozet: "Çocuğunuzun kliniğe alışması için aceleci olmayan, oyunla başlayan ilk muayene.",
      hazirlik: "Çocuğa 'acımayacak' demek yerine 'dişlerine bakacağız' demeniz yeterli. Sevdiği bir oyuncağı getirebilir.",
      asama: ["Tanışma ve klinik turu", "Dişlerin nazikçe sayılıp kontrolü", "Fırçalama ve beslenme önerileri", "Gerekirse sonraki adımın ebeveynle planlanması"] },
    { id: "gece-plagi", k: "koruyucu", ad: "Gece plağı (diş sıkma ve gıcırdatma)", sure: 30,
      ozet: "Uykuda diş sıkma ya da gıcırdatma şüphesinde muayene ve kişiye özel plak için ölçü.",
      hazirlik: "Sabahları çene ağrısı, baş ağrısı ya da diş aşınması fark ettiyseniz not edin.",
      asama: ["Çene eklemi ve çiğneme kaslarının muayenesi", "Ölçü alınması", "Plağın hazırlanması", "Teslim ve uyum kontrolü"] }
  ];
  // Çalışma günleri: 1 pazartesi … 6 cumartesi
  var DOK = [
    { id: "defne", ad: "Dr. Defne Kalaycı", uzm: "Ortodonti Uzmanı", gun: [1, 2, 4, 6], ted: ["ilk-muayene", "seffaf-plak", "tel", "gece-plagi"] },
    { id: "mert", ad: "Dr. Mert Arıkan", uzm: "Ağız, Diş ve Çene Cerrahisi Uzmanı", gun: [1, 3, 5], ted: ["ilk-muayene", "implant", "yirmi-yas"] },
    { id: "selin", ad: "Dr. Selin Tuna", uzm: "Restoratif Diş Tedavisi Uzmanı", gun: [2, 3, 4, 5, 6], ted: ["ilk-muayene", "temizlik", "dolgu", "kanal", "beyazlatma", "lamina", "gece-plagi"] },
    { id: "emre", ad: "Dr. Emre Sönmez", uzm: "Pedodonti (Çocuk Diş Hekimliği) Uzmanı", gun: [3, 4, 6], ted: ["ilk-muayene", "temizlik", "cocuk"] }
  ];
  var SSS = [
    ["İlk muayenede neler yapılıyor?", "Önce şikâyetinizi dinleriz. Sonra dişlerinizi, diş etlerinizi ve çene eklemini muayene eder, gerekirse düşük dozlu dijital röntgen alırız. Bulguları sade bir dille anlatır, yazılı bir plan veririz. Plan size aittir; onay vermeden hiçbir işlem başlamaz."],
    ["Fiyatları neden listede göremiyorum?", "Sağlık hizmeti reklamı mevzuatı nedeniyle web sitemizde fiyat ilan etmiyoruz. Bunun yerine her tedavi için muayene sonrasında kalem kalem yazılı bilgilendirme yaparız: yapılacak işlemler, kullanılacak malzeme ve toplam tutar. Planda olmayan bir ek ücret, siz onaylamadan hesaba eklenmez."],
    ["Tedavi acıtır mı?", "Çoğu işlemde lokal anestezi uygularız ve işlemden önce ne hissedeceğinizi anlatırız. İstediğiniz an el işaretiyle durdurabilirsiniz. Korkunuz varsa randevu notuna yazın; seansı daha yavaş planlarız."],
    ["Randevumu nasıl değiştirir ya da iptal ederim?", "Randevu onay mesajındaki bağlantıdan ya da WhatsApp hattımızdan en az bir gün önce haber vermeniz yeterli. Bu prototipte gerçek bir randevu kaydı tutulmaz."],
    ["Özel sağlık sigortası geçerli mi?", "Anlaşmalı kurumların listesi canlı sürümde yayımlanacaktır. Bu kurgusal prototipte bir kurum anlaşması bulunmuyor."],
    ["Çocuğumu kaç yaşında getirmeliyim?", "İlk süt dişi çıktığında ya da en geç bir yaş civarında ilk muayeneyi öneriyoruz. Amaç tedavi değil, çocuğun kliniğe ve hekime alışması."],
    ["Diş beyazlatma herkese uygun mu?", "Hayır. Hamilelik, aktif çürük ya da diş eti sorunu varlığında önerilmeyebilir. Uygunluk muayenede belirlenir ve olası hassasiyet baştan anlatılır."],
    ["Kişisel verilerim nasıl korunuyor?", "Randevu formundaki bilgiler yalnızca randevunuz için kullanılır; açık rıza onayınız olmadan işlenmez. Bu prototipte hiçbir bilgi sunucuya gönderilmez, sayfa kapandığında silinir."]
  ];
  // 0 pazar (kapalı) … 6 cumartesi; dakika cinsinden [açılış, kapanış]
  var AC = { 1: [540, 1110], 2: [540, 1110], 3: [540, 1110], 4: [540, 1110], 5: [540, 1110], 6: [600, 900] };
  var GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var GUN_K = ["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"];

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dkYaz(m) { return pad(Math.floor(m / 60)) + ":" + pad(m % 60); }
  function karma(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 100; }
  function bul(dizi, id) { return dizi.filter(function (x) { return x.id === id; })[0] || null; }
  function istanbul() {   // klinik saati İstanbul saatine göredir
    var p = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return new Date(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute);
  }

  /* ---------- Müsaitlik motoru (simülasyon) ---------- */
  function uygunHekimler(ted) { return DOK.filter(function (x) { return x.ted.indexOf(ted.id) >= 0; }); }
  function gecmis(iso, bas) {
    var s = istanbul(), bugun = T.iso(s);
    return iso < bugun || (iso === bugun && bas < s.getHours() * 60 + s.getMinutes() + 60);
  }
  function bosMu(dr, iso, bas, sure) {
    var g = T.ayr(iso).getDay(), a = AC[g];
    if (!a || dr.gun.indexOf(g) < 0) return false;
    for (var j = 0; j < Math.ceil(sure / 30); j++) {
      var m = bas + 30 * j;
      if (m + 30 > a[1] || karma(dr.id + iso + m) < 28) return false;
    }
    return true;
  }
  function musait(ted, dokId, iso) {
    var a = AC[T.ayr(iso).getDay()], out = [];
    if (!a) return out;
    var drs = uygunHekimler(ted).filter(function (x) { return dokId === "any" || x.id === dokId; });
    for (var m = a[0]; m < a[1]; m += 30) {
      if (gecmis(iso, m)) continue;
      var l = drs.filter(function (x) { return bosMu(x, iso, m, ted.sure); }).map(function (x) { return x.id; });
      if (l.length) out.push({ m: m, dok: l });
    }
    return out;
  }
  function gunAdi(iso) {
    var bugun = T.iso(istanbul()), f = T.fark(bugun, iso);
    return f === 0 ? "Bugün" : f === 1 ? "Yarın" : GUN[T.ayr(iso).getDay()];
  }

  /* ---------- Ortak parçalar ---------- */
  function durumYaz() {
    d.querySelectorAll("[data-durum]").forEach(function (e) {
      var s = istanbul(), g = s.getDay(), n = s.getHours() * 60 + s.getMinutes(), a = AC[g];
      if (a && n >= a[0] && n < a[1]) { e.textContent = "Şu an açık · " + dkYaz(a[1]) + "'e kadar"; e.classList.add("acik"); return; }
      for (var i = 0; i < 8; i++) {
        var t = new Date(s); t.setDate(t.getDate() + i); var b = AC[t.getDay()];
        if (b && (i > 0 || n < b[0])) { e.textContent = "Şu an kapalı · " + (i === 0 ? "bugün " : i === 1 ? "yarın " : GUN[t.getDay()] + " ") + dkYaz(b[0]) + "'de açılıyor"; break; }
      }
      e.classList.remove("acik");
    });
    d.querySelectorAll("[data-saat-tablo]").forEach(function (tb) {
      var bugun = istanbul().getDay();
      tb.replaceChildren();
      [1, 2, 3, 4, 5, 6, 0].forEach(function (g) {
        tb.appendChild(A.el("tr", { "class": g === bugun ? "bugun" : null }, [A.el("th", { scope: "row", metin: GUN[g] }), A.el("td", { metin: AC[g] ? dkYaz(AC[g][0]) + " – " + dkYaz(AC[g][1]) : "Kapalı" })]));
      });
    });
    var sn = d.querySelector("[data-sonraki]");
    if (sn) {
      var ilk = bul(TED, "ilk-muayene"), bug = T.iso(istanbul());
      for (var i = 0; i < 28; i++) {
        var iso = T.ekle(bug, i), l = musait(ilk, "any", iso);
        if (l.length) {
          sn.querySelector("b").textContent = gunAdi(iso) + " " + dkYaz(l[0].m);
          sn.querySelector("p").textContent = T.yaz(iso, { weekday: "long", day: "numeric", month: "long" }) + " · " + bul(DOK, l[0].dok[0]).ad + " · ilk muayene (simülasyon)";
          break;
        }
      }
    }
  }

  function sss() {
    d.querySelectorAll("[data-sss]").forEach(function (kap) {
      var sayi = +kap.getAttribute("data-sss") || SSS.length;
      kap.replaceChildren();
      SSS.slice(0, sayi).forEach(function (x, i) {
        var soru = A.el("button", { type: "button", "class": "sss-soru", id: "sss-s-" + i, "aria-expanded": "false", "aria-controls": "sss-c-" + i, "data-testid": "sss-soru-" + i, metin: x[0] });
        var cevap = A.el("div", { "class": "sss-cevap", id: "sss-c-" + i, role: "region", "aria-labelledby": "sss-s-" + i, hidden: true, "data-testid": "sss-cevap-" + i }, [A.el("p", { metin: x[1] })]);
        soru.addEventListener("click", function () {
          var ac = soru.getAttribute("aria-expanded") !== "true";
          soru.setAttribute("aria-expanded", String(ac)); cevap.hidden = !ac;
        });
        kap.appendChild(A.el("div", { "class": "sss-oge" }, [A.el("h3", { style: "font:inherit" }, [soru]), cevap]));
      });
    });
  }

  /* ---------- Tedavi kartları, filtre, ayrıntı ---------- */
  function kartTed(t, i) {
    var ton = ["aday", "kum", "beyaz"][i % 3];
    return A.el("article", { "class": "ted-kart ton-" + ton, id: "ted-" + t.id, "data-testid": "ted-kart-" + t.id, "data-goster": "" }, [
      A.el("span", { "class": "etiket-kat", metin: KAT[t.k] }),
      A.el("h3", { metin: t.ad }),
      A.el("p", { metin: t.ozet }),
      A.el("div", { "class": "ted-alt" }, [
        A.el("span", { "class": "sure", metin: "≈ " + t.sure + " dk" }),
        A.el("button", { type: "button", "class": "dugme ince kucuk", "data-testid": "ted-detay-" + t.id, "aria-haspopup": "dialog", onclick: function () { detay(t); }, metin: "Süreç" }),
        A.el("a", { "class": "yaz-link", href: "randevu.html#t-" + t.id, "data-testid": "ted-randevu-" + t.id, metin: "Randevu" })])]);
  }
  function detay(t) {
    var donus = d.activeElement, dlg = A.el("dialog", { "class": "detay-dlg", "aria-labelledby": "dt-baslik", "data-testid": "ted-detay" });
    var drs = uygunHekimler(t).map(function (x) { return x.ad; }).join(", ");
    var ic = A.el("div", { "class": "dlg-ic" }, [
      A.el("span", { "class": "etiket-kat", metin: KAT[t.k], style: "align-self:flex-start" }),
      A.el("h2", { id: "dt-baslik", metin: t.ad }),
      A.el("p", { "class": "soluk", metin: t.ozet }),
      A.el("div", { "class": "dlg-meta" }, [A.el("span", { "class": "rozet", metin: "Seans süresi ≈ " + t.sure + " dk" }), A.el("span", { "class": "rozet", metin: "Hekim: " + drs })]),
      A.el("div", {}, [A.el("h3", { metin: "Ön hazırlık" }), A.el("p", { metin: t.hazirlik })]),
      A.el("div", {}, [A.el("h3", { metin: "Aşamalar" }), A.el("ol", {}, t.asama.map(function (x) { return A.el("li", { metin: x }); }))]),
      A.el("p", { "class": "soluk", style: "font-size:14px", metin: "Fiyat bilgisi muayene sonrası yazılı tedavi planında verilir; plan dışı ek ücret onayınız olmadan eklenmez. Sonuçlar kişiden kişiye değişir." }),
      A.el("div", { "class": "dlg-eylem" }, [A.el("a", { "class": "dugme", href: "randevu.html#t-" + t.id, "data-testid": "ted-detay-randevu", metin: "Bu tedavi için randevu" })])]);
    var kapat = A.el("button", { type: "button", "class": "dlg-kapat", "aria-label": "Kapat", "data-testid": "ted-detay-kapat", metin: "✕", onclick: function () { dlg.close(); } });
    dlg.append(kapat, ic);
    dlg.addEventListener("close", function () { dlg.remove(); if (donus && donus.focus) donus.focus(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    d.body.appendChild(dlg); dlg.showModal(); kapat.focus();
  }
  function tedSayfasi() {
    var kap = d.getElementById("ted-liste"); if (!kap) return;
    var kat = "hepsi", q = "";
    function ciz() {
      var l = TED.filter(function (t) { return (kat === "hepsi" || t.k === kat) && (!q || (t.ad + " " + t.ozet + " " + KAT[t.k]).toLocaleLowerCase("tr").indexOf(q) >= 0); });
      kap.replaceChildren();
      l.forEach(function (t, i) { kap.appendChild(kartTed(t, i)); });
      if (!l.length) kap.appendChild(A.el("p", { "class": "yok", "data-testid": "ted-yok", metin: "Bu aramaya uyan tedavi bulunamadı. Filtreyi değiştirmeyi deneyin." }));
      d.getElementById("sonuc-say").textContent = l.length + " tedavi gösteriliyor";
      A.goster(kap);
    }
    var f = d.getElementById("filtre-satir");
    [["hepsi", "Tümü"]].concat(Object.keys(KAT).map(function (k) { return [k, KAT[k]]; })).forEach(function (x) {
      f.insertBefore(A.el("button", { type: "button", "class": "cip", "aria-pressed": String(x[0] === "hepsi"), "data-kat": x[0], "data-testid": "filtre-" + (x[0] === "hepsi" ? "hepsi" : x[0]), metin: x[1],
        onclick: function (e) { kat = x[0]; f.querySelectorAll("[data-kat]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === e.currentTarget)); }); ciz(); } }), d.getElementById("ara"));
    });
    d.getElementById("ara").addEventListener("input", function (e) { q = e.target.value.trim().toLocaleLowerCase("tr"); ciz(); });
    ciz();
    var h = A.hash(); if (h.indexOf("ted-") === 0) { var e = d.getElementById(h); if (e) setTimeout(function () { e.scrollIntoView({ block: "center" }); }, 80); }
  }
  function onecikan() {
    var kap = d.getElementById("onecikan"); if (!kap) return;
    ["ilk-muayene", "implant", "seffaf-plak", "beyazlatma", "cocuk"].forEach(function (id, i) { kap.appendChild(kartTed(bul(TED, id), i)); });
    A.goster(kap);
  }

  /* ---------- WhatsApp (simülasyon) ---------- */
  var WA_IKON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.2-4.1A8 8 0 1 1 8.2 19z"/><path d="M9 9.2c.3 2.4 2.4 4.5 5 5.4l1.3-1.3-1.7-1-.8.6a4 4 0 0 1-1.8-1.8l.6-.8-1-1.7z"/></svg>';
  function waAc() {
    var donus = d.activeElement, dlg = A.el("dialog", { "class": "wa-dlg", "aria-labelledby": "wa-baslik", "data-testid": "wa-dialog" });
    var ta = A.el("textarea", { id: "wa-mesaj", rows: "4", maxlength: "300", "data-testid": "wa-mesaj" }); ta.value = "Merhaba, randevu almak istiyorum.";
    var hazir = ["Randevu almak istiyorum.", "Bir tedavi hakkında bilgi almak istiyorum.", "Dişimde ağrı var, bugün bakılabilir mi?"];
    var kapat = A.el("button", { type: "button", "class": "dlg-kapat", "aria-label": "Kapat", "data-testid": "wa-kapat", metin: "✕", onclick: function () { dlg.close(); } });
    var ic = A.el("div", { "class": "dlg-ic" }, [
      A.el("span", { "class": "simulasyon", metin: "Simülasyon · mesaj gönderilmez" }),
      A.el("h2", { id: "wa-baslik", metin: "WhatsApp ile yazın" }),
      A.el("p", { "class": "soluk", metin: "Hat saatleri içinde genellikle birkaç dakikada yanıt veririz. Canlı sürümde bu düğme klinik hattına yönlenir." }),
      A.el("p", { "class": "wa-no", metin: "+90 216 000 00 00" }),
      A.el("div", { "class": "chip-sor", role: "group", "aria-label": "Hazır mesajlar" }, hazir.map(function (m, i) { return A.el("button", { type: "button", "class": "cip", "data-testid": "wa-hazir-" + i, metin: m, onclick: function () { ta.value = m; ta.focus(); } }); })),
      A.el("div", {}, [A.el("label", { "for": "wa-mesaj", metin: "Mesajınız" }), ta]),
      A.el("p", { "class": "soluk", style: "font-size:14px", metin: "Şiddetli şişlik, nefes ya da yutma güçlüğü veya durmayan kanamada WhatsApp beklemeyin: 112'yi arayın." }),
      A.el("div", { "class": "dlg-eylem" }, [
        A.el("button", { type: "button", "class": "dugme", "data-testid": "wa-gonder", metin: "Mesajı hazırla", onclick: function () {
          if (!ta.value.trim()) { A.toast("Önce bir mesaj yazın"); ta.focus(); return; }
          dlg.close(); A.toast("Simülasyon: mesaj gönderilmedi. Canlı sürümde WhatsApp'a yönlenir."); } }),
        A.el("a", { "class": "dugme ince", href: "tel:+902160000000", metin: "Ara" })])]);
    dlg.append(kapat, ic);
    dlg.addEventListener("close", function () { dlg.remove(); if (donus && donus.focus) donus.focus(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    d.body.appendChild(dlg); dlg.showModal(); kapat.focus();
  }
  function hizliCubuk() {
    d.addEventListener("click", function (e) { var b = e.target.closest("[data-wa]"); if (b) { e.preventDefault(); waAc(); } });
    d.querySelectorAll("[data-wa-ikon]").forEach(function (e) { e.insertAdjacentHTML("afterbegin", WA_IKON); });
    var randevuSayfasi = !!d.getElementById("randevu-form");
    var c = A.el("div", { "class": "hizli" + (randevuSayfasi ? " sade" : ""), "data-testid": "sabit-randevu" }, [
      randevuSayfasi ? null : A.el("a", { "class": "dugme kum", href: "randevu.html", "data-testid": "sabit-randevu-bag", metin: "Randevu al" }),
      A.el("button", { type: "button", "class": "wa-dugme", "data-wa": "", "data-testid": "wa-ac", "aria-label": "WhatsApp ile hızlı iletişim" })]);
    c.querySelector(".wa-dugme").insertAdjacentHTML("afterbegin", WA_IKON + "<span>WhatsApp</span>");
    d.body.appendChild(c);
  }

  /* ---------- Randevu (4 adım) ---------- */
  function randevuSayfasi() {
    var form = d.getElementById("randevu-form"); if (!form) return;
    var S = { ted: null, dok: "any", tarih: null, saat: null }, adim = 1, ADIM = 4, slotKontrol = null, hataEl = d.getElementById("adim-hata");
    var tedKap = d.getElementById("ted-secim"), dokKap = d.getElementById("dok-secim"), gunKap = d.getElementById("takvim"), slotAlan = d.getElementById("slot-alan");
    var adimlar = form.querySelectorAll(".adim"), ilerleme = d.querySelectorAll("#ilerleme li"), geri = d.getElementById("geri"), ileri = d.getElementById("ileri");

    /* 1 · tedavi */
    Object.keys(KAT).forEach(function (k) {
      TED.filter(function (t) { return t.k === k; }).forEach(function (t) {
        var r = A.el("input", { type: "radio", name: "tedavi", value: t.id, id: "r-ted-" + t.id });
        r.addEventListener("change", function () { tedSec(t.id); });
        tedKap.appendChild(A.el("label", { "class": "sec-kart", "data-testid": "ted-" + t.id }, [r, A.el("b", { metin: t.ad }), A.el("small", { metin: KAT[t.k] + " · ≈ " + t.sure + " dk" })]));
      });
    });
    function tedSec(id) {
      S.ted = bul(TED, id); S.tarih = null; S.saat = null;
      var r = d.getElementById("r-ted-" + id); if (r) r.checked = true;
      if (S.dok !== "any" && uygunHekimler(S.ted).every(function (x) { return x.id !== S.dok; })) S.dok = "any";
      ozet(); hata("");
    }

    /* 2 · hekim */
    function dokCiz() {
      dokKap.replaceChildren();
      var l = S.ted ? uygunHekimler(S.ted) : [];
      function kart(id, baslik, alt, tid) {
        var r = A.el("input", { type: "radio", name: "hekim", value: id, id: "r-dok-" + id });
        r.checked = S.dok === id;
        r.addEventListener("change", function () { S.dok = id; S.tarih = null; S.saat = null; ozet(); });
        dokKap.appendChild(A.el("label", { "class": "sec-kart" + (id === "any" ? " genis" : ""), "data-testid": tid }, [r, A.el("b", { metin: baslik }), A.el("small", { metin: alt })]));
      }
      kart("any", "Fark etmez — en erken uygun hekim", "Seçtiğiniz saatte müsait olan hekim atanır", "dok-any");
      l.forEach(function (x) { kart(x.id, x.ad, x.uzm + " · " + x.gun.map(function (g) { return GUN_K[g]; }).join(" "), "dok-" + x.id); });
    }

    /* 3 · tarih ve saat */
    function takvimCiz() {
      gunKap.replaceChildren();
      GUN_K.slice(1).concat(GUN_K[0]).forEach(function (g) { gunKap.appendChild(A.el("span", { "class": "takvim-bas", "aria-hidden": "true", metin: g })); });
      var bugun = T.iso(istanbul()), bg = T.ayr(bugun), basla = T.ekle(bugun, -((bg.getDay() + 6) % 7)), ilkEtiket = false;
      for (var i = 0; i < 35; i++) (function (iso) {
        var dt = T.ayr(iso), l = S.ted && iso >= bugun ? musait(S.ted, S.dok, iso) : [], uygun = l.length > 0;
        var secili = iso === S.tarih;
        var b = A.el("button", { type: "button", "class": "gun", "aria-pressed": String(secili), "data-tarih": iso,
          "aria-label": T.yaz(iso, { weekday: "long", day: "numeric", month: "long" }) + (uygun ? ", müsait saatler var" : iso < bugun ? ", geçmiş tarih" : AC[dt.getDay()] ? ", müsait değil" : ", klinik kapalı") },
          [A.el("b", { metin: String(dt.getDate()) }), A.el("small", { metin: dt.getDate() === 1 || i === 0 ? dt.toLocaleDateString("tr-TR", { month: "short" }) : "" })]);
        b.disabled = !uygun;
        if (uygun && !ilkEtiket) { ilkEtiket = true; b.setAttribute("data-testid", "gun-ilk"); }
        b.addEventListener("click", function () { S.tarih = iso; S.saat = null; takvimCiz(); slotCiz(); ozet(); hata("");
          var yb = gunKap.querySelector("[data-tarih='" + iso + "']"); if (yb) yb.focus({ preventScroll: true }); });
        gunKap.appendChild(b);
      })(T.ekle(basla, i));
    }
    function slotCiz() {
      slotAlan.replaceChildren();
      if (!S.tarih) { slotAlan.appendChild(A.el("p", { "class": "soluk", metin: "Önce bir gün seçin; müsait saatler burada görünür." })); return; }
      var a = AC[T.ayr(S.tarih).getDay()], l = musait(S.ted, S.dok, S.tarih), harita = {};
      l.forEach(function (x) { harita[dkYaz(x.m)] = x; });
      var dilimler = []; for (var m = a[0]; m < a[1]; m += 30) dilimler.push(dkYaz(m));
      var yeni = A.el("div", { "data-testid": "slotlar" }); slotAlan.appendChild(yeni);
      function etiketle() { var ilk = yeni.querySelector(".a-slot:not(:disabled)"); if (ilk) ilk.setAttribute("data-testid", "saat-ilk"); }
      slotKontrol = A.slot(yeni, { etiket: "Randevu saati", dilimler: dilimler, secili: S.saat,
        durum: function (s) { var x = harita[s]; return !x ? "dolu" : (x.dok.length === 1 && karma(S.tarih + s) < 30) ? "az" : "bos"; },
        degisti: function (s) { S.saat = s; etiketle(); ozet(); hata(""); } });
      etiketle();
    }
    function atanan() {
      if (!S.ted || !S.tarih || !S.saat) return S.dok === "any" ? null : bul(DOK, S.dok);
      if (S.dok !== "any") return bul(DOK, S.dok);
      var x = musait(S.ted, "any", S.tarih).filter(function (y) { return dkYaz(y.m) === S.saat; })[0];
      return x ? bul(DOK, x.dok[0]) : null;
    }
    function ozet() {
      var dr = atanan();
      var v = { "oz-ted": S.ted ? S.ted.ad : "Seçilmedi", "oz-sure": S.ted ? "≈ " + S.ted.sure + " dk" : "—",
        "oz-dok": dr ? dr.ad : (S.dok === "any" ? "En erken uygun hekim" : "—"),
        "oz-tarih": S.tarih ? T.yaz(S.tarih, { weekday: "long", day: "numeric", month: "long" }) : "Seçilmedi", "oz-saat": S.saat || "Seçilmedi" };
      Object.keys(v).forEach(function (k) { d.getElementById(k).textContent = v[k]; });
    }
    function hata(m) { hataEl.textContent = m; }

    /* adım geçişleri */
    function goster(n, kaydir) {
      adim = n;
      adimlar.forEach(function (e, i) { e.hidden = i + 1 !== n; });
      ilerleme.forEach(function (e, i) { e.classList.toggle("etkin", i + 1 === n); e.classList.toggle("tamam", i + 1 < n); if (i + 1 === n) e.setAttribute("aria-current", "step"); else e.removeAttribute("aria-current"); });
      geri.hidden = n === 1;
      ileri.textContent = n === ADIM ? "Randevuyu onayla" : "Devam";
      ileri.setAttribute("data-testid", "ileri");
      if (n === 2) dokCiz();
      if (n === 3) { takvimCiz(); slotCiz(); }
      hata("");
      if (kaydir) {
        var bas = adimlar[n - 1].querySelector("h2"); bas.setAttribute("tabindex", "-1"); bas.focus({ preventScroll: true });
        d.getElementById("randevu-baslangic").scrollIntoView({ block: "start", behavior: "auto" });
      }
    }
    function gecerli() {
      if (adim === 1 && !S.ted) { hata("Lütfen önce bir tedavi seçin."); return false; }
      if (adim === 3 && !S.tarih) { hata("Lütfen müsait bir gün seçin."); return false; }
      if (adim === 3 && !S.saat) { hata("Lütfen bir saat seçin."); return false; }
      if (adim === 4) { if (!A.dogrula(d.getElementById("adim-4"))) { hata("Lütfen işaretli alanları kontrol edin."); return false; } }
      return true;
    }
    geri.addEventListener("click", function () { if (adim > 1) goster(adim - 1, true); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!gecerli()) return;
      if (adim < ADIM) { goster(adim + 1, true); return; }
      var dr = atanan(), kod = "DD-" + (1000 + (w.crypto.getRandomValues(new Uint16Array(1))[0] % 9000));
      var kayit = { kod: kod, ted: S.ted.ad, hekim: dr ? dr.ad : "", tarih: S.tarih, saat: S.saat };
      A.depo.yaz("disdurak-randevu", kayit);
      d.getElementById("onay-kod").textContent = kod;
      d.getElementById("onay-ted").textContent = S.ted.ad;
      d.getElementById("onay-dok").textContent = dr ? dr.ad : "—";
      d.getElementById("onay-zaman").textContent = T.yaz(S.tarih, { weekday: "long", day: "numeric", month: "long" }) + " · " + S.saat;
      d.getElementById("onay-ad").textContent = d.getElementById("r-ad").value.trim();
      d.getElementById("randevu-akis").hidden = true;
      var o = d.getElementById("randevu-onay"); o.hidden = false;
      var h = o.querySelector("h2"); h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true });
      d.getElementById("randevu-baslangic").scrollIntoView({ block: "start", behavior: "auto" });
    });

    /* bağlantıdan gelen ön seçim: randevu.html#t-implant / #d-mert */
    var h = A.hash(), ilkAdim = 1;
    if (h.indexOf("d-") === 0 && bul(DOK, h.slice(2))) S.dok = h.slice(2);
    if (h.indexOf("t-") === 0 && bul(TED, h.slice(2))) { tedSec(h.slice(2)); ilkAdim = 2; }
    if (h.indexOf("d-") === 0 && bul(DOK, h.slice(2)) && !S.ted) {   // yalnızca hekim seçiliyse ilk muayeneyi öner
      var dd = bul(DOK, h.slice(2)); tedSec(dd.ted[0]); S.dok = dd.id; ilkAdim = 2;
    }
    ozet(); goster(ilkAdim);
  }

  /* ---------- İletişim formu ---------- */
  function iletisimFormu() {
    var f = d.getElementById("mesaj-form"); if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!A.dogrula(f)) return;
      d.getElementById("mesaj-ad").textContent = d.getElementById("m-ad").value.trim();
      f.hidden = true; var o = d.getElementById("mesaj-onay"); o.hidden = false;
      var h = o.querySelector("h2"); h.setAttribute("tabindex", "-1"); h.focus();
    });
  }

  function basla() { durumYaz(); sss(); tedSayfasi(); onecikan(); iletisimFormu(); hizliCubuk(); randevuSayfasi(); }
  w.Disdurak = { TED: TED, DOK: DOK, musait: musait };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", basla); else basla();
})(window, document);
