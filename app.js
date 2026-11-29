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

  // carrossel dos posts (home)
  const igT = $('.ig-trilho');
  if (igT) {
    const cards = $$('.ig-card', igT), pontos = $$('.ig-pontos i');
    const passo = () => cards[1].offsetLeft - cards[0].offsetLeft;
    const noFim = () => igT.scrollLeft >= igT.scrollWidth - igT.clientWidth - 4;
    const idx = () => Math.round(igT.scrollLeft / passo());
    const ir = (k) => { const max = igT.scrollWidth - igT.clientWidth; igT.scrollTo({ left: Math.min(max, Math.max(0, k) * passo()), behavior: 'smooth' }); };
    const marca = () => { const k = noFim() ? cards.length - 1 : idx(); pontos.forEach((p, j) => p.classList.toggle('on', j === k)); };
    igT.addEventListener('scroll', marca, { passive: true });
    // passa sozinho; para um tempo quando a pessoa mexe
    let auto = null, volta;
    const iniciar = () => {
      if (auto) return;
      auto = setInterval(() => {
        const r = igT.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0 && !document.hidden) ir(noFim() ? 0 : idx() + 1);
      }, 3800);
    };
    const pausa = () => { clearInterval(auto); auto = null; };
    const parar = () => { pausa(); clearTimeout(volta); volta = setTimeout(iniciar, 9000); };
    $('.ig-ant').addEventListener('click', () => { parar(); ir(idx() - 1); });
    $('.ig-prox').addEventListener('click', () => { parar(); ir(idx() + 1); });
    igT.addEventListener('mouseenter', pausa);
    igT.addEventListener('mouseleave', iniciar);
    igT.addEventListener('touchstart', parar, { passive: true });
    iniciar();
    // arrastar com o mouse
    let x0 = null, s0 = 0, moveu = false;
    igT.addEventListener('mousedown', e => { x0 = e.clientX; s0 = igT.scrollLeft; moveu = false; igT.classList.add('arrastando'); e.preventDefault(); });
    window.addEventListener('mousemove', e => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 5) moveu = true; igT.scrollLeft = s0 - d; });
    window.addEventListener('mouseup', e => {
      if (x0 === null) return;
      const d = e.clientX - x0; x0 = null; igT.classList.remove('arrastando');
      if (moveu) { parar(); ir(Math.round(s0 / passo()) + (d < -40 ? 1 : d > 40 ? -1 : 0)); }
    });
    // abrir o post com todas as imagens
    const P = window.POSTS_IG || [];
    const cx = $('.ig-caixa'), cImg = $('img', cx), cLeg = $('figcaption', cx);
    let post = 0, sl = 0;
    const mostra = () => {
      const p = P[post];
      cImg.src = 'posts/' + p.f[sl]; cImg.alt = p.t;
      const bolas = p.f.length > 1 ? '<div class="ig-bolas">' + p.f.map((_, j) => '<i' + (j === sl ? ' class="on"' : '') + '></i>').join('') + '</div>' : '';
      cLeg.innerHTML = '<small>' + (p.f.length > 1 ? (sl + 1) + ' de ' + p.f.length : 'Post') + '</small>' + p.t + bolas;
    };
    const abre = (i) => { post = i; sl = 0; mostra(); cx.classList.add('on'); cx.setAttribute('aria-hidden', false); corpo.style.overflow = 'hidden'; pausa(); };
    const fecha = () => { cx.classList.remove('on'); cx.setAttribute('aria-hidden', true); corpo.style.overflow = ''; iniciar(); };
    const anda = (d) => {
      const n = P[post].f.length;
      if (sl + d >= 0 && sl + d < n) sl += d;
      else { post = (post + d + P.length) % P.length; sl = d > 0 ? 0 : P[post].f.length - 1; }
      mostra();
    };
    cards.forEach(c => c.addEventListener('click', e => { if (moveu) { moveu = false; e.preventDefault(); return; } abre(+c.dataset.i); }));
    $('.cx-fechar', cx).addEventListener('click', fecha);
    $('.cx-ant', cx).addEventListener('click', () => anda(-1));
    $('.cx-prox', cx).addEventListener('click', () => anda(1));
    cx.addEventListener('click', e => { if (e.target === cx) fecha(); });
    document.addEventListener('keydown', e => {
      if (!cx.classList.contains('on')) return;
      if (e.key === 'Escape') fecha();
      if (e.key === 'ArrowLeft') anda(-1);
      if (e.key === 'ArrowRight') anda(1);
    });
    let tx = null;
    cx.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    cx.addEventListener('touchend', e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) anda(d < 0 ? 1 : -1); tx = null; });
  }

  $$('[data-ano]').forEach(el => el.textContent = new Date().getFullYear());

  window.addEventListener('scroll', aoRolar, { passive: true });
  window.addEventListener('touchmove', aoRolar, { passive: true });
  window.addEventListener('resize', revelar);
  aoRolar();
  setTimeout(revelar, 300);
})();
