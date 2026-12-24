/* Sitenin tek betiği. Hiçbir yere veri göndermez; ders ilerlemesi yalnız bu tarayıcıda (localStorage) durur. */
(() => {
  'use strict';
  const sec = (s, k = document) => k.querySelector(s), hepsi = (s, k = document) => [...k.querySelectorAll(s)];
  const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bekle = ms => new Promise(r => setTimeout(r, ms));
  document.documentElement.classList.remove('js-yok');

  /* kur.py içindeki sade() ile aynı kural: TARİF, tarıf, " Tarif! " hepsi tarif olur */
  const HARF = { ç: 'c', Ç: 'c', ğ: 'g', Ğ: 'g', ı: 'i', İ: 'i', I: 'i', ö: 'o', Ö: 'o', ş: 's', Ş: 's', ü: 'u', Ü: 'u', â: 'a', Â: 'a', î: 'i', Î: 'i', û: 'u', Û: 'u' };
  const sade = s => s.normalize('NFC').replace(/[çÇğĞıİIöÖşŞüÜâÂîÎûÛ]/g, h => HARF[h]).toLowerCase().replace(/[^a-z0-9]/g, '');
  const fark = (a, b) => {
    let o = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const y = [i];
      for (let j = 1; j <= b.length; j++) y[j] = Math.min(o[j] + 1, y[j - 1] + 1, o[j - 1] + (a[i - 1] !== b[j - 1]));
      o = y;
    }
    return o[b.length];
  };

  /* ---- Panoya kopyalama ---- */
  async function kopyala(metin) {
    try { await navigator.clipboard.writeText(metin); return true; } catch { /* uygulama içi tarayıcılar izin vermeyebilir */ }
    const t = Object.assign(document.createElement('textarea'), { value: metin, readOnly: true });
    t.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.append(t);
    t.select();
    t.setSelectionRange(0, metin.length);
    let oldu = false;
    try { oldu = document.execCommand('copy'); } catch { /* elle seçilecek */ }
    t.remove();
    return oldu;
  }
  async function dugmeKopyala(d, metin, olmazsa = 'Elle seç') {
    const eski = d.dataset.eski ??= d.textContent, oldu = await kopyala(metin);
    d.textContent = oldu ? 'Kopyalandı' : olmazsa;
    clearTimeout(d.sayac);
    d.sayac = setTimeout(() => { d.textContent = eski; }, 1800);
    return oldu;
  }
  document.addEventListener('click', o => {
    const d = o.target.closest('[data-kopyala],[data-kopyala-metin],[data-link-kopyala]');
    if (!d) return;
    if (d.matches('[data-kopyala]')) dugmeKopyala(d, d.parentElement.querySelector('code').textContent);
    else if (d.matches('[data-link-kopyala]')) dugmeKopyala(d, location.href.split('#')[0], 'Kopyalanamadı');
    else dugmeKopyala(d, d.dataset.kopyalaMetin, `${d.dataset.kopyalaMetin} yaz`);
  });

  /* ---- 3B kareler: Blender'da çizilmiş hareketin resimleri. Çözülmüş hâlleri saklanmaz, telefonun belleği dolmasın. ---- */
  const azVeri = () => sakin || navigator.connection?.saveData;
  /* Kareler sıkışık durur, yalnız sıradaki dördü çözülür: hem bellek şişmez hem kaydırma takılmaz */
  async function kareIndir(t) {
    const n = +t.dataset.kare, veri = [], pencere = new Map();
    let sira = 0;
    const isci = async () => {
      while (sira < n) {
        const i = sira++, r = veri[i] = new Image();      // fetch değil: güvenlik kuralı (CSP) yalnız resme izin verir
        await new Promise((ol, olmaz) => { r.onload = ol; r.onerror = olmaz; r.src = `${t.dataset.yol}${String(i).padStart(2, '0')}.webp${t.dataset.surum}`; });
      }
    };
    try { await Promise.all([isci(), isci(), isci(), isci()]); } catch { return null; }
    const coz = i => {
      if (!pencere.has(i)) {
        const o = { b: null };
        pencere.set(i, o);
        o.soz = veri[i].decode().then(() => { o.b = veri[i]; }, () => {});
      }
      return pencere.get(i);
    };
    return {
      n,
      al(i) {
        const kalan = [0, 1, 2, 3].map(k => (i + k) % n);
        for (const k of [...pencere.keys()]) if (!kalan.includes(k)) pencere.delete(k);
        kalan.forEach(coz);
        return pencere.get(i).b;
      },
      async bekle(i) { this.al(i); await pencere.get(i).soz; return this.al(i); }
    };
  }

  /* ---- Çay bardağı: tabağıyla döndükçe çay iner, bitince yenisi gelir ---- */
  function kahraman(bolum) {
    const sahne = sec('[data-sahne]', bolum), ic = sec('.sahne-ic', sahne), kanvas = sec('.cay-kanvas', ic), c = kanvas.getContext('2d');
    const resim = sec('.cay-resim', ic), tel = sec('.tel', ic), telResim = sec('img', tel), cizgi = sec('.cizgi', ic);
    const masa = sec('[data-masa]', bolum), durum = sec('[data-durum]', masa), dugme = sec('[data-gercek]', bolum), itiraf = sec('[data-itiraf]', bolum);
    const n = +sahne.dataset.kare, [x0, y0, x1, y1] = sahne.dataset.kutu.split(',').map(Number);
    const kareler = [];
    let seviye = 0, mesgul = false, ceviriyor = false, gorunur = true, telAcik = false, istek = false, bardak = 1, sira = 0, sonYudum = 0;
    const ISLER = [['Ben Remö, kopyasıyım.', 'Metni yazıyorum…', 'Sesi okuyorum…', 'Kapağı çiziyorum…', 'Altyazıyı diziyorum…', 'Son kez izliyorum…'], ['Sıradakine geçtim…', 'Yeni metni yazıyorum…', 'Sesi okuyorum…', 'Kapağı çiziyorum…', 'Son kez izliyorum…']];

    const hal = h => { masa.dataset.hal = h; };
    function soyle(m) {
      if (durum.textContent === m) return;
      durum.style.opacity = 0;
      setTimeout(() => {
        durum.textContent = m;
        durum.style.opacity = 1;
        if (!sakin && masa.dataset.hal !== 'dinle') { hal('konus'); setTimeout(() => masa.dataset.hal === 'konus' && hal('yaz'), 1200); }
      }, 180);
    }
    let uc = null;      // gerçek zamanlı bardak (bardak3b.js); yoksa ya da yavaşsa kareler çalışır
    const cay = () => 1 - seviye / (n - 1);
    function ciz() {
      if (uc) { uc.su(cay()); return; }
      const a = Math.floor(seviye), f = seviye - a;
      if (!kareler[a]) return;
      c.globalAlpha = 1;
      c.drawImage(kareler[a], x0, y0, x1 - x0, y1 - y0);
      if (f > .01 && kareler[a + 1]) { c.globalAlpha = f; c.drawImage(kareler[a + 1], x0, y0, x1 - x0, y1 - y0); }
    }
    const kay = (hedef, sure) => new Promise(bitti => {
      const bas = seviye, t0 = performance.now();
      const adim = t => {
        const p = Math.min(1, (t - t0) / sure);
        seviye = bas + (hedef - bas) * (p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);
        ciz();
        p < 1 ? requestAnimationFrame(adim) : bitti();
      };
      requestAnimationFrame(adim);
    });
    async function yudum() {
      if (mesgul || ceviriyor || telAcik || (!uc && kareler.length < n)) return;
      mesgul = true;
      sonYudum = performance.now();
      if (seviye >= n - 1) await tazele();
      else {
        const isler = ISLER[Math.min(bardak - 1, 1)];
        const hedef = Math.min(n - 1, Math.round(seviye) + 2);
        if (hedef < n - 1) soyle(isler[Math.min(++sira, isler.length - 1)]);      // iş sırası başa sarmaz, son işte kalır
        uc?.yudum();
        await kay(hedef, sakin ? 1 : 900);
        if (hedef === n - 1 && !telAcik) soyle(bardak % 2 ? 'Video hazır. Bir bardak daha?' : 'Bu da hazır. Tazeleyeyim mi?');
      }
      mesgul = false;
    }
    async function tazele() {
      const u = uc;
      if (u) await u.gonder();
      else { ic.classList.add('git'); await bekle(sakin ? 1 : 720); }
      seviye = 0;
      ciz();
      if (u) u.getir();
      else {
        ic.classList.replace('git', 'gelecek');
        void ic.offsetWidth;
        ic.classList.replace('gelecek', 'gel');
      }
      bardak++;
      sira = 0;
      if (!telAcik) soyle(`${bardak}. bardak. ${ISLER[1][0]}`);
      await bekle(sakin ? 1 : 900);
      ic.classList.remove('gel');
    }
    async function yukle() {
      if (uc || kareler.length) return;
      const l = await Promise.all([...Array(n).keys()].map(async i => {
        const r = new Image();
        r.src = `${sahne.dataset.yol}cay-${String(i).padStart(2, '0')}.webp${new URL(resim.src).search}`;
        await r.decode();
        return r;
      })).catch(() => []);
      if (uc || l.length < n) return;
      kareler.push(...l);
      c.drawImage(resim, 0, 0, kanvas.width, kanvas.height);
      ciz();
      sonYudum = performance.now();
    }
    const dugmeyi = acik => { dugme.setAttribute('aria-pressed', acik); sec('span', dugme).textContent = acik ? 'Çayımı geri ver' : 'Bu bardak gerçek mi?'; };
    /* 3B varken: bardak tel kafese çözülür, içinden kopyası çıkar, ikisi yeniden kurulur */
    async function kopyaCikar() {
      ceviriyor = true;
      telAcik = !telAcik;
      davetBitti();
      dugmeyi(telAcik);
      if (telAcik) bolum.classList.add('ikili');      // geri dönerken yazı, bardak yerine oturunca gelir
      ic.classList.toggle('cift', telAcik);
      itiraf.classList.remove('var');
      soyle(telAcik ? 'Kopyasını çıkarıyorum…' : 'Topluyorum…');
      const b = masa.getBoundingClientRect(), s = sahne.getBoundingClientRect(), t = ic.getBoundingClientRect(), yan = b.right < innerWidth * .7;
      await uc?.kopya(telAcik, { sol: (yan ? b.right : 0) - t.left, sag: Math.min(innerWidth, s.right) - t.left, ust: (yan ? Math.max(s.top, 0) + 90 : s.top + 84) - t.top, alt: (yan ? s.bottom - 110 : dugme.getBoundingClientRect().top + 14) - t.top });
      bolum.classList.toggle('ikili', telAcik);
      if (istek) { istek = false; if (uc) return kopyaCikar(); }      // sıra sürerken basıldıysa şimdi tersine döner
      if (telAcik) {
        itiraf.textContent = 'Fotoğraf sandın, değil mi? İkisini de yapay zekânın yazdığı kod çiziyor. Çevir, bak.';
        itiraf.classList.add('var');
        soyle('Hangisi seninkiydi?');
      } else { itiraf.textContent = ''; soyle('Çayın aynen duruyor.'); }
      sonYudum = performance.now();
      ceviriyor = false;
    }
    async function gercekMi() {      /* yudum sürerken de çalışır, yoksa basış boşa gider */
      if (ceviriyor) {
        if (uc && !tel.classList.contains('acik')) { istek = !istek; dugmeyi(telAcik !== istek); }
        return;
      }
      if (uc && !tel.classList.contains('acik')) { kopyaCikar(); return; }
      ceviriyor = true;
      if (!telResim.src) { telResim.src = telResim.dataset.src; await telResim.decode().catch(() => {}); }
      telAcik = !telAcik;
      tel.classList.toggle('acik', telAcik);
      cizgi.classList.remove('tara', 'geri');
      void cizgi.offsetWidth;
      cizgi.classList.add('tara');
      cizgi.classList.toggle('geri', !telAcik);
      dugme.setAttribute('aria-pressed', telAcik);
      sec('span', dugme).textContent = telAcik ? 'Çayımı geri ver' : 'Bu bardak gerçek mi?';
      itiraf.classList.toggle('var', telAcik);
      itiraf.textContent = telAcik ? 'Fotoğraf sandın, değil mi? Yapay zekânın yazdığı kod çizdi.' : '';
      if (telAcik) soyle('Onu da ben çizdim.');
      await bekle(sakin ? 1 : 1500);
      sonYudum = performance.now();
      ceviriyor = false;
    }
    dugme.addEventListener('click', gercekMi);
    /* Tut, çevir: bardak parmağı izler, bırakınca döner ve durur. Kısa dokunuş bir yudumdur. */
    const tut = sec('[data-yudum]', ic), davetBitti = () => ic.classList.remove('davet');
    let bas = null, cekildi = false;
    tut.addEventListener('pointerdown', o => { cekildi = false; bas = uc ? { x: o.clientX, son: o.clientX } : null; uc?.tut(); });
    tut.addEventListener('pointermove', o => {
      if (!uc) return;
      if (!bas) { if (o.pointerType === 'mouse') uc.bak(o.movementX); return; }
      if (!cekildi && Math.abs(o.clientX - bas.x) < 6) return;
      if (!cekildi) { cekildi = true; davetBitti(); try { tut.setPointerCapture(o.pointerId); } catch { /* işaretçi çoktan bırakıldı */ } }
      uc.cek((o.clientX - bas.son) / ic.clientWidth);
      bas.son = o.clientX;
      sonYudum = performance.now();
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(a => tut.addEventListener(a, () => { if (bas) { bas = null; uc?.birak(); } }));
    tut.addEventListener('click', async () => {
      if (cekildi) { cekildi = false; return; }
      uc?.egme();      /* telefonu eğme izni yalnız dokununca istenir */
      if (uc && telAcik) { uc.firlat(); return; }
      if (!uc) await yukle();
      yudum();
    });
    new IntersectionObserver(g => { gorunur = g[g.length - 1].isIntersecting; uc?.gorunur(gorunur); }, { threshold: .12 }).observe(sahne);
    document.addEventListener('visibilitychange', () => uc?.gorunur(gorunur && !document.hidden));

    /* Üçüncü boyut sayfa açıldıktan sonra gelir. Açılamazsa ya da telefon yetişemezse false döner, kareler kalır. */
    async function ucBoyut() {
      const t = sec('[data-uc]', ic);
      if (!t || !window.WebGL2RenderingContext) return false;
      try {
        if (!window.bardak3b) await new Promise((ol, kal) => document.head.append(Object.assign(document.createElement('script'), { src: t.dataset.betik, onload: ol, onerror: kal })));
        const desen = new Image();
        desen.src = t.dataset.desen;
        await desen.decode();
        const u = await window.bardak3b(t, desen, { su: cay(), vazgec: () => {
          uc = null;
          istek = false;
          ic.classList.remove('uc', 'davet', 'cift');
          bolum.classList.remove('ikili');
          if (telAcik) { telAcik = false; dugme.setAttribute('aria-pressed', false); sec('span', dugme).textContent = 'Bu bardak gerçek mi?'; itiraf.classList.remove('var'); }
          yukle();
        } });
        if (!u) return false;
        while (mesgul || ceviriyor || telAcik) await bekle(120);
        uc = u;
        uc.su(cay());
        uc.gorunur(gorunur && !document.hidden);
        ic.classList.add('uc', 'davet');
        uc.selam();
        setTimeout(davetBitti, 9000);
        return true;
      } catch { return false; }
    }
    if (!azVeri()) {
      /* Sayfanın tamamını değil, yalnız bardağın resmini bekler: yavaş bağlantıda da gelsin */
      const basla = () => setTimeout(async () => {
        if (!await ucBoyut()) await yukle();
        sonYudum = performance.now();
        setInterval(() => { if (gorunur && !document.hidden && !telAcik && !bas && performance.now() - sonYudum > (uc ? 6500 : seviye >= n - 1 ? 3600 : 4600)) yudum(); }, 400);
      }, 30);
      resim.decode().then(basla, basla);
    }

    /* Kelime kutusu */
    const form = sec('[data-kelime-formu]', masa), kutu = sec('input', form), cevap = sec('[data-cevap]', form), kelimeler = JSON.parse(form.dataset.kelimeler);
    kutu.addEventListener('focus', () => { hal('dinle'); soyle('Seni dinliyorum.'); });
    kutu.addEventListener('blur', () => hal('yaz'));
    kutu.addEventListener('input', () => { cevap.textContent = ''; });
    form.addEventListener('submit', o => {
      o.preventDefault();
      const y = sade(kutu.value);
      if (!y) { kutu.focus(); return; }
      const bulunan = kelimeler.find(k => sade(k.k) === y);
      if (bulunan) { soyle('Buldum, açıyorum.'); location.href = bulunan.u; return; }
      hal('hayir');
      setTimeout(() => hal(document.activeElement === kutu ? 'dinle' : 'yaz'), 520);
      const yakin = kelimeler.find(k => fark(sade(k.k), y) <= (y.length > 4 ? 2 : 1));
      cevap.textContent = yakin ? 'Şunu mu yazacaktın: ' : 'Bu kelimeyi bilmiyorum. Bunları dene: ';
      (yakin ? [yakin] : kelimeler.filter(k => k.d === 'hazir')).forEach((k, i) => {
        if (i) cevap.append(', ');
        cevap.append(Object.assign(document.createElement('a'), { href: k.u, textContent: k.k }));
      });
    });
  }

  /* ---- Ders sayfası: her adım bir yudum ---- */
  function ders(kok) {
    const ad = 'kopyam:' + kok.dataset.ders, kartlar = hepsi('[data-yudum-kart]', kok), altlik = sec('[data-altlik]', kok), bardaklar = hepsi('[data-bardak]', kok), sayi = sec('[data-sayi]', kok), bitis = sec('[data-bitis]', kok);
    const kare = +bardaklar[0].style.getPropertyValue('--kare') || 14;
    let biten = new Set(), saklan;
    try { biten = new Set(JSON.parse(localStorage.getItem(ad) || '[]').filter(i => i < kartlar.length)); } catch { /* gizli pencere */ }
    const sonraki = () => kartlar.findIndex((_, i) => !biten.has(i));
    function goster() {
      kartlar.forEach((k, i) => {
        k.classList.toggle('bitti', biten.has(i));
        sec('[data-yaptim]', k).textContent = biten.has(i) ? 'Geri al' : 'Yaptım';
      });
      const f = Math.round(biten.size / kartlar.length * (kare - 1));
      bardaklar.forEach(b => { b.style.backgroundPosition = `${f / (kare - 1) * 100}% 0`; });
      sayi.textContent = `${biten.size}/${kartlar.length}`;
      altlik.setAttribute('aria-label', biten.size < kartlar.length ? `${kartlar.length} adımın ${biten.size} tanesi bitti. Kaldığın adıma git` : 'Bütün adımlar bitti');
      bitis.hidden = biten.size < kartlar.length;
    }
    function sakla() { try { localStorage.setItem(ad, JSON.stringify([...biten])); } catch { /* gizli pencere */ } }
    /* Telefonda bardak yazının üstünde durmasın: yalnız bir şey değişince görünür, sonra çekilir */
    function belir(ms) { altlik.classList.add('goster'); clearTimeout(saklan); saklan = setTimeout(() => altlik.classList.remove('goster'), ms); }
    const git = e => e.scrollIntoView({ behavior: sakin ? 'auto' : 'smooth', block: 'center' });
    function ac(i) { kartlar.forEach((k, j) => { sec('details', k).open = i === j; }); }
    kartlar.forEach((k, i) => sec('[data-yaptim]', k).addEventListener('click', () => {
      if (biten.has(i)) { biten.delete(i); goster(); sakla(); return; }
      biten.add(i);
      goster();
      sakla();
      altlik.classList.remove('yudumla');
      void altlik.offsetWidth;
      altlik.classList.add('yudumla');
      belir(3200);
      const s = sonraki();
      ac(s);
      git(s < 0 ? bitis : kartlar[s]);
      if (s >= 0) sec('summary', kartlar[s]).focus({ preventScroll: true });
    }));
    altlik.addEventListener('click', () => { const s = sonraki(); ac(s); git(s < 0 ? bitis : kartlar[s]); });
    sec('[data-bastan]', kok).addEventListener('click', () => { biten.clear(); goster(); sakla(); ac(0); git(kartlar[0]); });
    goster();
    if (biten.size) { ac(sonraki()); if (biten.size < kartlar.length) setTimeout(belir, 700, 7000); }
    const wa = sec('[data-whatsapp]', kok);
    wa?.addEventListener('click', () => { wa.href = 'https://wa.me/?text=' + encodeURIComponent(`${sec('h1', kok).textContent}\n${location.href.split('#')[0]}`); });
  }

  /* ---- Tarif formu ---- */
  const nokta = s => (/[.!?…]$/.test(s) ? s : s + '.');
  const buyuk = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);
  function tarifMetni(v) {
    const p = [], yok = v.yok.split('\n').map(s => s.trim()).filter(Boolean);
    p.push(`İŞ\n${v.is ? nokta(buyuk(v.is)) : '…'}${v.kim ? `\nKimin için: ${nokta(v.kim)}` : ''}`);
    if (v.ornek || v.neyi) p.push(`ÖRNEK\n${v.ornek ? `Şunu beğendim: ${v.ornek}\n` : ''}${v.neyi ? `Neyini: ${nokta(v.neyi)}\n` : ''}Yapısını al, kendisini kopyalama.`);
    if (yok.length) p.push('İSTEMİYORUM\n' + yok.map(s => '- ' + s).join('\n'));
    if (v.bitti) p.push(`BİTTİ SAYILMASI İÇİN\n${nokta(buyuk(v.bitti))}`);
    p.push('Önce kısa bir plan göster. Ben “tamam” deyince başla. Eksik bilgi varsa uydurma, sor.');
    p.push(v.dosya ? 'Bu kuralları KURALLAR.md dosyasına yaz. Sonraki işlerde önce o dosyayı oku. Bir şeyi düzelttirirsem kuralını da oraya ekle.' : 'İş bitince bu kuralları, düzelttirdiklerimle birlikte tek metin olarak geri yaz. Saklayıp sonraki işte başa yapıştıracağım.');
    return p.join('\n\n');
  }
  function tarif(form) {
    const ORNEK = { is: 'Kahve dükkânımın yeni tatlısı için 20 saniyelik dikey video hazırla', kim: 'mahallede oturan, telefondan bakan biri', ornek: 'geçen ayki limonlu kek videom', neyi: 'ilk saniyede kek görünüyor, yazı az', yok: 'Uzun giriş\nStok fotoğraf\n“Kaçırmayın” gibi reklam lafları', bitti: '20 saniyeyi geçmesin, sonunda dükkânın adı ve saati görünsün' };
    const kok = form.closest('.tarif'), fis = sec('[data-fis]', kok), ornek = sec('[data-ornek]', form), yok = form.elements.yok, hizli = hepsi('[data-hizli] button', form);
    const satirlar = () => yok.value.split('\n').map(s => s.trim()).filter(Boolean);
    const oku = () => Object.fromEntries(['is', 'kim', 'ornek', 'neyi', 'yok', 'bitti'].map(a => [a, form.elements[a].value.trim()]).concat([['dosya', form.elements.dosya.checked]]));
    function goster() {
      fis.textContent = tarifMetni(oku());
      const s = satirlar().map(sade);
      hizli.forEach(d => d.setAttribute('aria-pressed', s.includes(sade(d.textContent))));
      /* Yazılanın üstüne örnek basılmasın: düğme yalnız form boşken görünür, örnek dururken onu siler. Yeri kapanmaz, form zıplamaz. */
      const alanlar = Object.entries(ORNEK).map(([a, d]) => [form.elements[a].value, d]), aynen = alanlar.every(([v, d]) => v === d);
      ornek.textContent = aynen ? 'Örneği sil' : 'Örnekle doldur';
      ornek.classList.toggle('gizli', !aynen && alanlar.some(([v]) => v.trim()));
    }
    hizli.forEach(d => d.addEventListener('click', () => {
      const s = satirlar(), i = s.map(sade).indexOf(sade(d.textContent));
      i < 0 ? s.push(d.textContent) : s.splice(i, 1);
      yok.value = s.join('\n');
      goster();
    }));
    form.addEventListener('input', goster);
    form.addEventListener('submit', o => o.preventDefault());
    ornek.addEventListener('click', () => {
      const sil = ornek.textContent === 'Örneği sil';
      Object.entries(ORNEK).forEach(([a, d]) => { form.elements[a].value = sil ? '' : d; });
      goster();
    });
    sec('[data-fis-kopyala]', kok).addEventListener('click', o => dugmeKopyala(o.currentTarget, fis.textContent));
    goster();
  }

  /* ---- AVATAR afişi: sayfa tarayıcıdan geçer gibi iner, bardağın kopyası çizginin arkasından çıkar ----
     Çizgi ekranda aynı yükseklikte durur. Hızlı kaydırınca 1,5 saniyede yetişir, durunca işi kendi bitirir. */
  function ikizle(ortu) {
    if (sakin || navigator.connection?.saveData) return;
    const ic = ortu.parentElement, resim = sec('img', ortu);
    let p = 0, hedef = 0, t0 = 0, kosuyor = false, dur;
    const yer = () => { const k = ortu.getBoundingClientRect(); return k.height ? (innerHeight * .7 - k.top) / k.height : 0; };
    const adim = t => {
      p = Math.min(hedef, p + Math.min(60, Math.max(0, t - t0)) / 1500);
      t0 = t;
      ic.style.setProperty('--p', p.toFixed(4));
      if (p >= 1) { removeEventListener('scroll', bak); ic.classList.remove('ikizleniyor', 'suruyor'); return; }
      if (p < hedef) requestAnimationFrame(adim); else kosuyor = false;
    };
    const yuru = () => { if (!kosuyor && hedef > p) { kosuyor = true; t0 = performance.now(); ic.classList.add('suruyor'); requestAnimationFrame(adim); } };
    function bak() {
      hedef = Math.max(hedef, Math.min(1, yer()));
      yuru();
      clearTimeout(dur);
      if (hedef > .2) dur = setTimeout(() => { hedef = 1; yuru(); }, 500);
    }
    resim.src = resim.dataset.src;
    resim.decode().then(() => {
      ic.classList.add('ikizleniyor');
      if (yer() > .2) { ic.classList.remove('ikizleniyor'); return; }      /* afiş çoktan ekranda: bitmiş resmi geri alma */
      addEventListener('scroll', bak, { passive: true });
    }).catch(() => {});
  }

  /* ---- Afişlerdeki 3B hareket: yaklaşınca iner, görününce oynar. Tel kafes sürekli döner, ötekiler bir kez oynayıp durur. ---- */
  function oynat(t) {
    if (azVeri()) return;
    const c = t.getContext('2d'), dongu = t.dataset.hareket === 'kopya', FPS = 20;
    let film = null, gorunur = false, kosuyor = false, t0 = 0, son = -1, bitti = false;
    const ciz = i => { const b = i === son || film.al(i); if (b && i !== son) { son = i; c.drawImage(b, 0, 0, t.width, t.height); } return b; };
    const adim = z => {
      if (!gorunur) { kosuyor = false; return; }
      const i = Math.max(0, Math.floor((z - t0) / 1000 * FPS));
      if (!dongu && i >= film.n - 1) {
        if (ciz(film.n - 1)) { kosuyor = false; bitti = true; t.classList.add('durdu'); return; }
      } else ciz(i % film.n);
      requestAnimationFrame(adim);
    };
    function basla() {
      if (kosuyor || !gorunur || !film || bitti) return;
      kosuyor = true;
      t0 = performance.now() + (dongu ? -Math.max(0, son) * 1000 / FPS : 350);
      requestAnimationFrame(adim);
    }
    const basaSar = async () => { if (await film.bekle(0) && !kosuyor) { ciz(0); t.classList.add('hazir'); } };
    const yakin = new IntersectionObserver(async g => {
      if (!g.some(x => x.isIntersecting)) return;
      yakin.disconnect();
      film = await kareIndir(t);
      if (!film) return;
      await basaSar();
      basla();
    }, { rootMargin: '700px 0px' });
    yakin.observe(t);
    new IntersectionObserver(g => {
      const v = g[g.length - 1];
      gorunur = v.isIntersecting && v.intersectionRatio >= (dongu ? .05 : .5);
      if (!v.isIntersecting && bitti) { bitti = false; t.classList.remove('durdu'); basaSar(); }      /* ekrandan çıkınca başa sar, dönünce yine oynar */
      basla();
    }, { threshold: [0, .05, .5] }).observe(t);
  }

  /* ---- Sohbet: görününce sırayla düşer ---- */
  function sohbet(l) {
    if (sakin) return;
    l.classList.add('bekle');
    const g = new IntersectionObserver(k => { if (k[0].isIntersecting) { g.disconnect(); l.classList.replace('bekle', 'oyna'); } }, { threshold: .3 });
    g.observe(l);
  }

  window.kopyam = { sade, fark, tarifMetni, kopyala, dugmeKopyala };
  hepsi('[data-kahraman]').forEach(kahraman);
  hepsi('[data-ders]').forEach(ders);
  hepsi('[data-tarif]').forEach(tarif);
  hepsi('[data-sohbet]').forEach(sohbet);
  hepsi('[data-ikizle]').forEach(ikizle);
  hepsi('canvas.hareket').forEach(oynat);
})();
