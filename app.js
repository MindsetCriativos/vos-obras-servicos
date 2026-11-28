(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const corpo = document.body;

  // topo e botões flutuantes
  const topo = $('#topo'), flutua = $('.flutua');
  const aoRolar = () => {
    const y = window.scrollY;
    topo && topo.classList.toggle('rolou', y > 40);
    flutua && flutua.classList.toggle('on', y > 700);
    revelar();
  };

  // menu do celular
  const btMenu = $('.bt-menu'), gaveta = $('.gaveta');
  if (btMenu) btMenu.addEventListener('click', () => {
    const aberto = corpo.classList.toggle('menu-aberto');
    btMenu.setAttribute('aria-expanded', aberto);
    gaveta.setAttribute('aria-hidden', !aberto);
    corpo.style.overflow = aberto ? 'hidden' : '';
  });
  $$('.gaveta a').forEach(a => a.addEventListener('click', () => { corpo.classList.remove('menu-aberto'); corpo.style.overflow = ''; }));

  // entrada dos blocos (por posição de rolagem, funciona mesmo sem IntersectionObserver)
  const revs = $$('.rev');
  function revelar() {
    const lim = window.innerHeight * 0.92;
    for (const el of revs) if (!el.classList.contains('vis') && el.getBoundingClientRect().top < lim) el.classList.add('vis');
    contar();
  }

  // contadores
  const contas = $$('[data-conta]');
  function contar() {
    for (const el of contas) {
      if (el.dataset.feito || el.getBoundingClientRect().top > window.innerHeight * 0.95) continue;
      el.dataset.feito = 1;
      const fim = +el.dataset.conta, t0 = performance.now(), dur = 1600;
      const passo = () => {
        const p = Math.min(1, (performance.now() - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(fim * e);
        if (p < 1) setTimeout(passo, 16);
      };
      el.textContent = '0'; passo();
    }
  }

  // hero com fotos trocando
  const slides = $$('.hero-slides figure');
  if (slides.length) {
    const barras = $$('.hero-barras button'), legenda = $('.hero-legenda p');
    const TEMPO = 6000; let atual = 0, timer;
    document.documentElement.style.setProperty('--tempo', TEMPO + 'ms');
    const ir = (i) => {
      slides[atual].classList.remove('on');
      atual = (i + slides.length) % slides.length;
      slides[atual].classList.add('on');
      barras.forEach((b, k) => { b.classList.remove('on'); b.classList.toggle('feito', k < atual); });
      void barras[atual].offsetWidth; barras[atual].classList.add('on');
      legenda.style.opacity = 0;
      setTimeout(() => { legenda.textContent = slides[atual].dataset.legenda; legenda.style.opacity = 1; }, 300);
      clearTimeout(timer); timer = setTimeout(() => ir(atual + 1), TEMPO);
    };
    barras.forEach((b, k) => b.addEventListener('click', () => ir(k)));
    timer = setTimeout(() => ir(1), TEMPO);
  }

  // perguntas frequentes
  $$('.perg button').forEach(bt => bt.addEventListener('click', () => {
    const p = bt.parentElement, abrir = !p.classList.contains('aberta');
    $$('.perg', p.parentElement).forEach(o => { o.classList.remove('aberta'); $('button', o).setAttribute('aria-expanded', false); });
    if (abrir) { p.classList.add('aberta'); bt.setAttribute('aria-expanded', true); }
  }));

  // vídeo (só carrega o YouTube ao clicar)
  $$('[data-video]').forEach(v => $('button', v).addEventListener('click', () => {
    v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.video}?autoplay=1&rel=0" title="Vídeo institucional da VOS" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  }));

  // galeria de obras: filtro + caixa de foto
  const obras = $$('.obra');
  if (obras.length) {
    const filtros = $$('.filtros button');
    const filtrar = (f) => {
      filtros.forEach(b => b.classList.toggle('on', b.dataset.f === f));
      obras.forEach(o => o.classList.toggle('some', f !== 'todas' && o.dataset.c !== f));
    };
    filtros.forEach(b => b.addEventListener('click', () => filtrar(b.dataset.f)));
    const f0 = new URLSearchParams(location.search).get('f');
    if (f0 && filtros.some(b => b.dataset.f === f0)) filtrar(f0);

    const caixa = $('.caixa'), cImg = $('img', caixa), cLeg = $('figcaption', caixa);
    let lista = [], pos = 0;
    const mostrar = (i) => {
      pos = (i + lista.length) % lista.length;
      const o = lista[pos], img = $('img', o);
      cImg.src = img.src; cImg.alt = img.alt;
      cLeg.innerHTML = $('figcaption', o).innerHTML;
    };
    const abrir = (o) => {
      lista = obras.filter(x => !x.classList.contains('some'));
      mostrar(lista.indexOf(o));
      caixa.classList.add('on'); caixa.setAttribute('aria-hidden', false); corpo.style.overflow = 'hidden';
    };
    const fechar = () => { caixa.classList.remove('on'); caixa.setAttribute('aria-hidden', true); corpo.style.overflow = ''; };
    obras.forEach(o => {
      o.addEventListener('click', () => abrir(o));
      o.addEventListener('keydown', e => { if (e.key === 'Enter') abrir(o); });
    });
    $('.cx-fechar', caixa).addEventListener('click', fechar);
    $('.cx-ant', caixa).addEventListener('click', () => mostrar(pos - 1));
    $('.cx-prox', caixa).addEventListener('click', () => mostrar(pos + 1));
    caixa.addEventListener('click', e => { if (e.target === caixa) fechar(); });
    document.addEventListener('keydown', e => {
      if (!caixa.classList.contains('on')) return;
      if (e.key === 'Escape') fechar();
      if (e.key === 'ArrowLeft') mostrar(pos - 1);
      if (e.key === 'ArrowRight') mostrar(pos + 1);
    });
    let x0 = null;
    caixa.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    caixa.addEventListener('touchend', e => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrar(pos + (dx < 0 ? 1 : -1)); x0 = null;
    });
  }

  // formulário → e-mail pronto
  $$('[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    const corpoMsg = `Nome: ${d.nome}\nEmpresa: ${d.empresa || '-'}\nTelefone: ${d.telefone}\nE-mail: ${d.email}\n\n${d.mensagem}`;
    location.href = `mailto:vos@vosobras.com.br?subject=${encodeURIComponent('[Site] ' + d.assunto + ' – ' + d.nome)}&body=${encodeURIComponent(corpoMsg)}`;
  }));

  $$('[data-ano]').forEach(el => el.textContent = new Date().getFullYear());

  window.addEventListener('scroll', aoRolar, { passive: true });
  window.addEventListener('touchmove', aoRolar, { passive: true });
  window.addEventListener('resize', revelar);
  aoRolar();
  setTimeout(revelar, 300);
})();
