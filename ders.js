/* Ders sayfaları. Hiçbir yere veri göndermez; ilerleme yalnız bu tarayıcıda (localStorage) durur, anahtarı eski siteyle aynıdır. */
(() => {
  const sec = (s, k = document) => k.querySelector(s), hepsi = (s, k = document) => [...k.querySelectorAll(s)], sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.documentElement.classList.add('js');

  /* ---- Panoya kopyalama ---- */
  async function kopyala(metin) {
    try { await navigator.clipboard.writeText(metin); return true; } catch { /* uygulama içi tarayıcılar izin vermeyebilir */ }
    const t = Object.assign(document.createElement('textarea'), { value: metin, readOnly: true });
    t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.append(t); t.select(); t.setSelectionRange(0, metin.length);
    let oldu = false; try { oldu = document.execCommand('copy'); } catch { /* elle seçilecek */ } t.remove(); return oldu;
  }
  async function dugmeKopyala(d, metin, olmazsa = 'Elle seç') {
    const eski = d.dataset.eski ??= d.textContent, oldu = await kopyala(metin); d.textContent = oldu ? 'Kopyalandı' : olmazsa;
    clearTimeout(d.sayac); d.sayac = setTimeout(() => { d.textContent = eski; }, 1800);
  }
  document.addEventListener('click', o => {
    const d = o.target.closest('[data-kopyala],[data-link-kopyala]'); if (!d) return;
    if (d.matches('[data-kopyala]')) dugmeKopyala(d, sec('code', d.parentElement).textContent); else dugmeKopyala(d, location.href.split('#')[0], 'Kopyalanamadı');
  });

  /* ---- Konuşan örnek: ekrana gelince iner ve oynar, çıkınca durur. Hareketi azalt ayarında ya da açılmazsa alttaki resim kalır ---- */
  for (const v of sakin || !window.IntersectionObserver ? [] : hepsi('[data-dongu]')) {
    const d = sec('[data-durdur]', v.parentElement); let elle = false;
    const oyna = () => { if (elle) return; if (!v.src) v.src = v.dataset.dongu; v.play().catch(() => { /* tarayıcı izin vermedi: resim kalır */ }); };
    v.muted = true; v.addEventListener('playing', () => { v.classList.add('oynuyor'); d.hidden = false; }); v.addEventListener('error', () => { v.classList.remove('oynuyor'); d.hidden = true; });
    d.addEventListener('click', () => { elle = !elle; d.classList.toggle('durdu', elle); d.setAttribute('aria-label', elle ? 'Hareketi oynat' : 'Hareketi durdur'); if (elle) v.pause(); else oyna(); });
    const izle = () => new IntersectionObserver(L => { if (L.at(-1).isIntersecting) oyna(); else v.pause(); }, { threshold: .25 }).observe(v);
    if (document.readyState === 'complete') izle(); else addEventListener('load', izle, { once: true });
  }

  /* ---- Tarif formu: metni kuran kısım eski sayfayla aynı ---- */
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
  const sade = s => s.trim().toLocaleUpperCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'I').replace(/[^A-Z0-9]/g, '');
  const form = sec('[data-tarif]');
  if (form) {
    const ORNEK = { is: 'Kahve dükkânımın yeni tatlısı için 20 saniyelik dikey video hazırla', kim: 'mahallede oturan, telefondan bakan biri', ornek: 'geçen ayki limonlu kek videom', neyi: 'ilk saniyede kek görünüyor, yazı az', yok: 'Uzun giriş\nStok fotoğraf\n“Kaçırmayın” gibi reklam lafları', bitti: '20 saniyeyi geçmesin, sonunda dükkânın adı ve saati görünsün' };
    const E = form.elements, adlar = Object.keys(ORNEK), fis = sec('[data-fis]'), ornek = sec('[data-ornek]'), hizli = hepsi('[data-hizli] button'), satirlar = () => E.yok.value.split('\n').map(s => s.trim()).filter(Boolean);
    let silinen = null;
    const goster = () => {
      fis.textContent = tarifMetni({ ...Object.fromEntries(adlar.map(a => [a, E[a].value.trim()])), dosya: E.dosya.checked });
      const s = satirlar().map(sade); hizli.forEach(d => d.setAttribute('aria-pressed', s.includes(sade(d.textContent))));
      const dolu = adlar.filter(a => E[a].value.trim()).length; if (dolu) silinen = null;      // yazılanın üstüne örnek basılmaz; silinen yazı geri alınabilir
      ornek.textContent = dolu ? 'Temizle' : silinen ? 'Geri al' : 'Örnekle doldur'; sec('[data-sozcuk]').style.setProperty('--dolu', (1.2 - .95 * dolu / adlar.length).toFixed(3));
    };
    hizli.forEach(d => d.addEventListener('click', () => { const s = satirlar(), i = s.map(sade).indexOf(sade(d.textContent)); i < 0 ? s.push(d.textContent) : s.splice(i, 1); E.yok.value = s.join('\n'); goster(); }));
    /* Telefonda metin formun altında kalır: yazmaya başlayınca oraya götüren düğme. Metin görünürken ve klavye açıkken gizlenir. */
    const metne = sec('[data-metne]'), kutu = sec('.fis'), gor = window.visualViewport; let gorunur = false, boy = 0, en = 0;
    const duzelt = () => { const h = gor?.height || innerHeight; if (innerWidth !== en) { en = innerWidth; boy = 0; } boy = Math.max(boy, h); const yazi = document.activeElement?.matches('.tarif input[type=text],.tarif textarea'), klavye = yazi && h < boy * .8, a = !gorunur && !klavye && adlar.some(a => E[a].value.trim()); metne.hidden = !a; document.documentElement.classList.toggle('metne-var', a); };
    new IntersectionObserver(L => { gorunur = L.at(-1).isIntersecting; duzelt(); }, { rootMargin: '0px 0px -90px' }).observe(kutu); gor?.addEventListener('resize', duzelt); for (const o of ['focusin', 'focusout', 'input', 'click']) form.addEventListener(o, () => setTimeout(duzelt));
    metne.addEventListener('click', () => { kutu.scrollIntoView({ behavior: sakin ? 'auto' : 'smooth', block: 'start' }); fis.focus({ preventScroll: true }); });
    form.addEventListener('input', goster); form.addEventListener('submit', o => o.preventDefault());
    ornek.addEventListener('click', () => { const v = adlar.some(a => E[a].value.trim()) ? null : silinen || ORNEK, eski = Object.fromEntries(adlar.map(a => [a, E[a].value])); adlar.forEach(a => { E[a].value = v ? v[a] : ''; }); silinen = v ? null : eski; goster(); });
    sec('[data-fis-kopyala]').addEventListener('click', o => dugmeKopyala(o.currentTarget, fis.textContent)); goster();
  }

  /* ---- Adımlar ---- */
  for (const t of ['pageswap', 'pagereveal']) addEventListener(t, o => { const v = o.viewTransition; if (v) for (const s of [v.ready, v.finished, v.updateCallbackDone]) s?.catch(() => { /* geçiş yarıda kesildi: sayfa geçişsiz açılır */ }); });
  const kok = sec('[data-ders]'), kartlar = kok ? hepsi('[data-adim]', kok) : [];
  if (kartlar.length) {
    const ad = 'kopyam:' + kok.dataset.ders, N = kartlar.length, kaldigin = sec('[data-kaldigin]'), bitis = sec('[data-bitis]'), sozcuk = sec('[data-sozcuk]'); let biten = new Set(), saklan;
    try { biten = new Set(JSON.parse(localStorage.getItem(ad) || '[]').filter(i => i < N)); } catch { /* gizli pencere */ }
    const sonraki = () => kartlar.findIndex((_, i) => !biten.has(i)), git = e => e.scrollIntoView({ behavior: sakin ? 'auto' : 'smooth', block: e.offsetHeight > innerHeight - 40 ? 'start' : 'center' }), ac = i => kartlar.forEach((k, j) => { sec('details', k).open = i === j; });
    const goster = () => {
      const o = biten.size / N; kartlar.forEach((k, i) => { k.classList.toggle('bitti', biten.has(i)); sec('[data-yaptim]', k).textContent = biten.has(i) ? 'Geri al' : 'Yaptım'; });
      sec('[data-cubuk]').style.transform = `scaleX(${o})`; sozcuk.style.setProperty('--dolu', (1.2 - .95 * o).toFixed(3)); kaldigin.style.setProperty('--oran', o); sec('[data-sayi]').textContent = `${biten.size}/${N}`;
      kaldigin.setAttribute('aria-label', o < 1 ? `${N} adımın ${biten.size} tanesi bitti. Kaldığın adıma git` : 'Bütün adımlar bitti'); bitis.hidden = o < 1;
    };
    const sakla = () => { try { localStorage.setItem(ad, JSON.stringify([...biten])); } catch { /* gizli pencere */ } };
    const belir = ms => { kaldigin.classList.add('goster'); clearTimeout(saklan); saklan = setTimeout(() => kaldigin.classList.remove('goster'), ms); };      // yazının üstünde sürekli durmasın
    const sirada = () => { const s = sonraki(); ac(s); git(s < 0 ? bitis : kartlar[s]); return s; };
    kartlar.forEach((k, i) => sec('[data-yaptim]', k).addEventListener('click', () => {
      if (biten.has(i)) { biten.delete(i); goster(); sakla(); return; }
      biten.add(i); goster(); sakla(); belir(3200); const s = sirada(); if (s >= 0) sec('summary', kartlar[s]).focus({ preventScroll: true });
    }));
    kaldigin.addEventListener('click', sirada);
    sec('[data-bastan]').addEventListener('click', () => { biten.clear(); goster(); sakla(); ac(0); git(kartlar[0]); });
    goster(); if (biten.size) { ac(sonraki()); if (biten.size < N) setTimeout(belir, 700, 7000); }
  }
  const sira = sec('.sira-kart'); sira?.addEventListener('click', () => { sec('.nesne img').style.viewTransitionName = 'none'; sec('img', sira).style.viewTransitionName = 'nesne'; }); addEventListener('pageshow', o => { if (o.persisted) for (const i of document.images) i.style.viewTransitionName = ''; });
  const wa = sec('[data-whatsapp]'); wa?.addEventListener('click', () => { wa.href = 'https://wa.me/?text=' + encodeURIComponent(`${sec('h1').textContent}\n${location.href.split('#')[0]}`); });
})();
