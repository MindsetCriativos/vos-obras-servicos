// Paleta azul + destaques em vidro, sem faixas, menos "cara de IA"
const fs = require('fs'), path = require('path');
const arq = path.join(__dirname, '..', 'estilo.css');
let c = fs.readFileSync(arq, 'utf8');
const r = (a, b) => { if (!c.includes(a)) throw new Error('não achei: ' + a.slice(0, 80)); c = c.split(a).join(b); };

// cores
r(`--tinta:#060a1c; --navy:#0b1238; --navy-2:#121a4a; --marca:#2a2a82; --marca-v:#3b3fd0; --marca-c:#8f93ff;
  --amarelo:#ffc72c; --amarelo-e:#f2a900;
  --texto:#4a5068; --titulo:#0b1238; --cinza:#f2f3f8; --linha:#e3e5ef; --branco:#fff;
  --raio:20px; --sombra:0 30px 60px -28px rgba(11,18,56,.28), 0 2px 6px rgba(11,18,56,.06);`,
`--tinta:#041022; --navy:#06193a; --navy-2:#0b2550; --marca:#0f4fbf; --marca-v:#1765e6; --marca-c:#7fb4ff;
  --amarelo:#7fb4ff; --amarelo-e:#5c9dff;
  --texto:#4b566b; --titulo:#071a36; --cinza:#f1f5fa; --linha:#e1e8f2; --branco:#fff;
  --raio:12px; --sombra:0 18px 40px -24px rgba(7,26,54,.28), 0 1px 3px rgba(7,26,54,.06);
  --vidro:rgba(255,255,255,.1); --vidro-borda:rgba(255,255,255,.22);`);

// títulos menos "largos"
c = c.replace(/font-stretch:1(0[0-9]|1[0-9]|2[0-9])%/g, 'font-stretch:100%');
r('.tit{font-size:clamp(32px,4.4vw,56px);font-weight:800}', '.tit{font-size:clamp(30px,4vw,50px);font-weight:700}');
r('.hero h1{color:#fff;font-size:clamp(40px,6.1vw,84px);font-weight:800;max-width:960px;letter-spacing:-.03em}', '.hero h1{color:#fff;font-size:clamp(38px,5.4vw,74px);font-weight:700;max-width:900px;letter-spacing:-.025em}');
r('.selo::before{content:"";width:28px;height:3px;border-radius:3px;background:var(--amarelo)}', '.selo::before{content:"";width:22px;height:2px;background:currentColor;opacity:.6}');
r('letter-spacing:.16em;text-transform:uppercase;color:var(--marca);margin-bottom:18px}', 'letter-spacing:.14em;text-transform:uppercase;color:var(--marca-v);margin-bottom:16px}');

// botões em vidro azul
r(`.bt-am{background:var(--amarelo);color:var(--tinta);box-shadow:0 14px 34px -12px rgba(255,199,44,.65)}
.bt-am:hover{background:#ffd457;transform:translateY(-2px)}
.bt-az{background:linear-gradient(135deg,var(--marca) 0%,var(--marca-v) 100%);color:#fff;box-shadow:0 14px 34px -12px rgba(59,63,208,.7)}
.bt-az:hover{transform:translateY(-2px)}`,
`.bt-am,.bt-az{color:#fff;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,0) 60%),rgba(23,101,230,.92);border:1px solid rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 10px 24px -14px rgba(7,40,110,.7);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.bt-am:hover,.bt-az:hover{background:linear-gradient(180deg,rgba(255,255,255,.26),rgba(255,255,255,0) 60%),rgba(33,115,245,.96);transform:translateY(-1px)}`);
r('.bt{display:inline-flex;align-items:center;justify-content:center;gap:12px;height:56px;padding:0 28px;border-radius:999px;', '.bt{display:inline-flex;align-items:center;justify-content:center;gap:12px;height:54px;padding:0 26px;border-radius:10px;');
r('font-weight:700;font-size:14px;letter-spacing:.06em;text-transform:uppercase;transition:transform .25s,box-shadow .25s,background .25s;white-space:nowrap}', 'font-weight:600;font-size:15px;letter-spacing:0;text-transform:none;transition:transform .25s,box-shadow .25s,background .25s;white-space:nowrap}');
r('.bt-vidro{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(10px)}', '.bt-vidro{background:var(--vidro);color:#fff;border:1px solid var(--vidro-borda);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 1px 0 rgba(255,255,255,.18)}');
r('.link-seta{display:inline-flex;align-items:center;gap:8px;font-family:var(--fonte-t);font-stretch:100%;font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--marca-v)}', '.link-seta{display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:14.5px;color:var(--marca-v)}');

// topo
r('border-radius:999px;background:rgba(8,12,34,.55);border:1px solid rgba(255,255,255,.14);', 'border-radius:16px;background:rgba(4,16,34,.45);border:1px solid rgba(255,255,255,.16);');
r('.topo.rolou .topo-barra{background:rgba(8,12,34,.9);', '.topo.rolou .topo-barra{background:rgba(4,16,34,.82);');
r('.menu a{position:relative;padding:10px 14px;border-radius:999px;', '.menu a{position:relative;padding:10px 14px;border-radius:8px;');
r('.bt-menu{display:none;width:52px;height:52px;border-radius:50%;background:var(--amarelo);color:var(--tinta);', '.bt-menu{display:none;width:52px;height:52px;border-radius:12px;background:var(--vidro);border:1px solid var(--vidro-borda);color:#fff;');
r('.topo .bt{height:52px;padding:0 24px;font-size:13px}', '.topo .bt{height:50px;padding:0 22px;font-size:14.5px}');

// hero com vídeo
r('.hero-slides img{width:100%;height:100%;object-fit:cover;transform:scale(1.12);transition:transform 9s linear}\n.hero-slides figure.on img{transform:scale(1)}', '.hero-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}');
r('.hero-grade{position:absolute;inset:0;z-index:1;opacity:.18;', '.hero-grade{display:none;position:absolute;inset:0;z-index:1;opacity:.18;');
r('.hero-tag{display:inline-flex;align-items:center;gap:10px;padding:8px 16px 8px 8px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(8px);', '.hero-tag{display:inline-flex;align-items:center;gap:10px;padding:7px 14px 7px 7px;border-radius:10px;background:var(--vidro);border:1px solid var(--vidro-borda);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);');
r('.hero-tag b{background:var(--amarelo);color:var(--tinta);border-radius:999px;padding:3px 10px;', '.hero-tag b{background:rgba(23,101,230,.9);color:#fff;border-radius:6px;padding:3px 9px;');
r('.hero-pe{position:relative;z-index:2;margin-top:72px;border-top:1px solid rgba(255,255,255,.14);background:linear-gradient(180deg,rgba(6,10,28,0),rgba(6,10,28,.6))}', '.hero-pe{position:relative;z-index:2;margin-top:72px;border-top:1px solid rgba(255,255,255,.16);background:rgba(4,16,34,.35);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}');
r('.num b{display:block;font-family:var(--fonte-t);font-stretch:100%;font-size:44px;font-weight:800;', '.num b{display:block;font-family:var(--fonte-t);font-stretch:100%;font-size:42px;font-weight:700;');
r('.hero-legenda small{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--amarelo);font-weight:700}', '.hero-legenda small{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--amarelo);font-weight:700}\n.hero-legenda .ao-vivo{display:inline-flex;align-items:center;gap:8px}\n.hero-legenda .ao-vivo::before{content:"";width:7px;height:7px;border-radius:50%;background:#ff4d4d;box-shadow:0 0 0 4px rgba(255,77,77,.2)}');
r('.hero::before{content:"";position:absolute;inset:0;z-index:1;background:\n  linear-gradient(90deg,rgba(6,10,28,.92) 0%,rgba(6,10,28,.72) 42%,rgba(6,10,28,.2) 75%,rgba(6,10,28,.35) 100%),\n  linear-gradient(0deg,rgba(6,10,28,.95) 0%,rgba(6,10,28,0) 45%),\n  linear-gradient(180deg,rgba(6,10,28,.75) 0%,rgba(6,10,28,0) 22%)}',
  '.hero::before{content:"";position:absolute;inset:0;z-index:1;background:\n  linear-gradient(90deg,rgba(4,16,34,.9) 0%,rgba(4,16,34,.66) 45%,rgba(4,16,34,.22) 80%),\n  linear-gradient(0deg,rgba(4,16,34,.85) 0%,rgba(4,16,34,0) 40%),\n  linear-gradient(180deg,rgba(4,16,34,.7) 0%,rgba(4,16,34,0) 22%)}');

// clientes
r('.logo-cli{width:200px;height:104px;flex-shrink:0;border-radius:16px;', '.logo-cli{width:200px;height:104px;flex-shrink:0;border-radius:10px;');

// especialidades
r('.serv:hover::before{background:linear-gradient(180deg,rgba(42,42,130,.35) 0%,rgba(11,18,56,.85) 45%,rgba(6,10,28,.98) 100%)}', '.serv:hover::before{background:linear-gradient(180deg,rgba(4,16,34,.2) 0%,rgba(4,16,34,.7) 45%,rgba(4,16,34,.96) 100%)}');
r('.serv-ic{position:absolute;top:18px;right:18px;width:54px;height:54px;border-radius:16px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(8px);', '.serv-ic{position:absolute;top:18px;right:18px;width:52px;height:52px;border-radius:12px;background:var(--vidro);border:1px solid var(--vidro-borda);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);');
r('.serv h3{color:#fff;font-size:25px;font-weight:800}', '.serv h3{color:#fff;font-size:24px;font-weight:700}');
r('.serv li{font-size:12px;font-weight:600;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.16)}', '.serv li{font-size:12px;font-weight:600;padding:5px 10px;border-radius:6px;background:var(--vidro);border:1px solid var(--vidro-borda);backdrop-filter:blur(8px)}');
r('.serv .link-seta{margin-top:20px;color:var(--amarelo)}', '.serv .link-seta{margin-top:20px;color:#fff}');
r('background:linear-gradient(110deg,var(--marca) 0%,var(--navy) 70%)}', 'background:var(--navy)}');
r('.serv-equip img.peca{position:static;width:120px;height:120px;border-radius:18px;object-fit:cover}', '.serv-equip img.peca{position:static;width:120px;height:120px;border-radius:10px;object-fit:cover}');

// sobre
r('.mosaico-selo{position:absolute;left:-26px;bottom:34px;background:var(--amarelo);color:var(--tinta);border-radius:20px;padding:20px 24px;box-shadow:var(--sombra);', '.mosaico-selo{position:absolute;left:20px;bottom:20px;background:rgba(4,16,34,.45);color:#fff;border:1px solid var(--vidro-borda);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-radius:12px;padding:16px 20px;');
r('.mosaico-selo b{display:block;font-size:46px;font-weight:800;line-height:1}', '.mosaico-selo b{display:block;font-size:40px;font-weight:700;line-height:1}');
r('.paises span{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;', '.paises span{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:8px;');
r('.contador b{display:block;font-family:var(--fonte-t);font-stretch:100%;font-size:54px;font-weight:800;color:var(--marca-v);', '.contador b{display:block;font-family:var(--fonte-t);font-stretch:100%;font-size:48px;font-weight:700;color:var(--marca-v);');
r('.contador::after{content:"";position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;border:18px solid rgba(59,63,208,.07)}', '');

// áreas
r('.areas-sec::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 85% 0%,rgba(59,63,208,.45),transparent 50%)}', '.areas-sec::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,25,58,.6),rgba(6,25,58,.9))}');
r('.area{background:var(--navy);padding:34px 30px 36px;transition:background .35s}\n.area:hover{background:var(--navy-2)}', '.area{background:rgba(6,25,58,.55);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:34px 30px 36px;transition:background .35s}\n.area:hover{background:rgba(11,37,80,.7)}');
r('.area-ic{width:58px;height:58px;border-radius:16px;background:rgba(255,199,44,.12);border:1px solid rgba(255,199,44,.3);', '.area-ic{width:54px;height:54px;border-radius:12px;background:var(--vidro);border:1px solid var(--vidro-borda);');
r('.area:hover .area-ic{background:var(--amarelo);transform:translateY(-4px)}', '.area:hover .area-ic{background:rgba(23,101,230,.9)}');
r('.area:hover .area-ic svg{color:var(--tinta)}', '.area:hover .area-ic svg{color:#fff}');
r('.area h3{font-size:21px;font-weight:800}', '.area h3{font-size:20px;font-weight:700}');

// destaques
r('.dest-cli{display:inline-block;font-family:var(--fonte-t);font-stretch:100%;font-weight:800;font-size:12px;letter-spacing:.14em;text-transform:uppercase;background:var(--amarelo);color:var(--tinta);padding:6px 12px;border-radius:999px;margin-bottom:14px}', '.dest-cli{display:inline-block;font-weight:700;font-size:12.5px;letter-spacing:.04em;background:var(--vidro);border:1px solid var(--vidro-borda);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#fff;padding:6px 12px;border-radius:8px;margin-bottom:14px}');
r('.dest h3{color:#fff;font-size:26px;font-weight:800}', '.dest h3{color:#fff;font-size:25px;font-weight:700}');

// diferencial
r('.dif-item:hover{transform:translateX(6px)}', '');
r('.dif-item b{width:64px;height:64px;border-radius:18px;background:var(--navy);color:var(--amarelo);', '.dif-item b{width:56px;height:56px;border-radius:12px;background:#e8f0fd;color:var(--marca-v);');
r('.dif-item{display:grid;grid-template-columns:64px 1fr;', '.dif-item{display:grid;grid-template-columns:56px 1fr;');
r('.dif-item h3{font-size:20px;font-weight:800;margin-bottom:6px}', '.dif-item h3{font-size:19px;font-weight:700;margin-bottom:6px}');
r('.dif-foto span{position:absolute;left:16px;bottom:16px;background:rgba(6,10,28,.75);backdrop-filter:blur(6px);color:#fff;font-size:13px;font-weight:600;padding:8px 14px;border-radius:999px}', '.dif-foto span{position:absolute;left:16px;bottom:16px;background:rgba(4,16,34,.4);border:1px solid var(--vidro-borda);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#fff;font-size:13px;font-weight:600;padding:8px 14px;border-radius:8px}');

// etapas
r('.etapas::before{content:"";position:absolute;left:31px;top:32px;bottom:32px;width:2px;background:linear-gradient(var(--marca-v),var(--amarelo))}', '.etapas::before{content:"";position:absolute;left:27px;top:28px;bottom:28px;width:2px;background:var(--linha)}');
r('.etapa{position:relative;display:grid;grid-template-columns:64px 1fr;', '.etapa{position:relative;display:grid;grid-template-columns:56px 1fr;');
r('.etapa i{width:64px;height:64px;border-radius:50%;background:#fff;border:2px solid var(--marca-v);', '.etapa i{width:56px;height:56px;border-radius:50%;background:#fff;border:2px solid var(--marca-v);');
r('.etapas-card{position:absolute;left:24px;right:24px;bottom:24px;background:rgba(6,10,28,.82);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.12);border-radius:18px;', '.etapas-card{position:absolute;left:24px;right:24px;bottom:24px;background:rgba(4,16,34,.4);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid var(--vidro-borda);border-radius:12px;');
r('.etapas-card svg{width:44px;height:44px;color:var(--amarelo)}', '.etapas-card svg{width:40px;height:40px;color:#fff}');

// vídeo
r('.video{position:relative;border-radius:28px;', '.video{position:relative;border-radius:14px;');
r('.video button i{width:104px;height:104px;border-radius:50%;background:var(--amarelo);color:var(--tinta);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 14px rgba(255,199,44,.22),0 0 0 30px rgba(255,199,44,.1);transition:transform .3s}', '.video button i{width:96px;height:96px;border-radius:50%;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fff;display:flex;align-items:center;justify-content:center;transition:transform .3s,background .3s}');
r('.video button:hover i{transform:scale(1.08)}', '.video button:hover i{transform:scale(1.05);background:rgba(23,101,230,.85)}');
r('.video button span{font-family:var(--fonte-t);font-stretch:100%;font-weight:800;letter-spacing:.12em;text-transform:uppercase;font-size:14px}', '.video button span{font-weight:700;font-size:15px}');

// equipamentos
r('.equip-pecas{position:absolute;right:-24px;bottom:-30px;display:grid;grid-template-columns:repeat(3,96px);gap:10px;background:#fff;padding:12px;border-radius:20px;box-shadow:0 30px 60px -20px rgba(0,0,0,.5)}', '.equip-pecas{position:absolute;right:16px;bottom:16px;display:grid;grid-template-columns:repeat(3,96px);gap:8px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:8px;border-radius:14px}');
r('.equip-pecas img{width:96px;height:96px;object-fit:cover;border-radius:12px}', '.equip-pecas img{width:96px;height:96px;object-fit:cover;border-radius:8px}');
r(".checks li::before{content:\"\";width:26px;height:26px;border-radius:8px;background:var(--amarelo) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23060a1c'", ".checks li::before{content:\"\";width:24px;height:24px;border-radius:6px;background:var(--marca-v) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff'");
r('.checks li{display:grid;grid-template-columns:26px 1fr;', '.checks li{display:grid;grid-template-columns:24px 1fr;');

// local / faq / cta
r('.empresa-ic{width:48px;height:48px;border-radius:14px;', '.empresa-ic{width:48px;height:48px;border-radius:10px;');
r('.perg{background:#fff;border-radius:18px;', '.perg{background:#fff;border-radius:10px;');
r('.perg button{width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 26px;font-family:var(--fonte-t);font-stretch:100%;font-weight:700;font-size:17px;color:var(--titulo)}', '.perg button{width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 26px;font-weight:700;font-size:16.5px;color:var(--titulo)}');
r('.cta{position:relative;border-radius:32px;', '.cta{position:relative;border-radius:16px;');
r('.cta::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,rgba(42,42,130,.96) 0%,rgba(11,18,56,.9) 50%,rgba(6,10,28,.55) 100%)}', '.cta::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,rgba(6,25,58,.94) 0%,rgba(6,25,58,.82) 50%,rgba(6,25,58,.45) 100%)}');
r('.cta h2{color:#fff;font-size:clamp(30px,4vw,52px);font-weight:800}', '.cta h2{color:#fff;font-size:clamp(28px,3.6vw,46px);font-weight:700}');

// rodapé sem marca d'água gigante
r('.rodape::before{content:"VOS";', '.rodape::before{display:none;content:"VOS";');
r('.redes a:hover{background:var(--amarelo);color:var(--tinta)}', '.redes a:hover{background:var(--marca-v);color:#fff}');
r('.rodape-cols a:hover{color:var(--amarelo)}', '.rodape-cols a:hover{color:#fff}');

// flutuantes
r('.flutua .f-tel{background:var(--amarelo);color:var(--tinta)}', '.flutua .f-tel{background:rgba(23,101,230,.9);border:1px solid rgba(255,255,255,.3);backdrop-filter:blur(12px);color:#fff}');
r('.flutua .f-topo{background:var(--navy);color:#fff}', '.flutua .f-topo{background:rgba(4,16,34,.6);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(12px);color:#fff}');

// internas
r('.bloco-foto b{position:absolute;top:-22px;left:-22px;width:88px;height:88px;border-radius:24px;background:var(--amarelo);color:var(--tinta);display:flex;align-items:center;justify-content:center;font-family:var(--fonte-t);font-stretch:100%;font-weight:800;font-size:30px;box-shadow:var(--sombra)}', '.bloco-foto b{position:absolute;top:18px;left:18px;width:64px;height:64px;border-radius:12px;background:rgba(4,16,34,.35);border:1px solid var(--vidro-borda);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fff;display:flex;align-items:center;justify-content:center;font-family:var(--fonte-t);font-weight:700;font-size:22px}');
r('.bloco-serv:nth-child(even) .bloco-foto b{left:auto;right:-22px}', '');
r('.filtros button{padding:11px 18px;border-radius:999px;', '.filtros button{padding:10px 16px;border-radius:8px;');
r('.obra{break-inside:avoid;margin-bottom:18px;border-radius:18px;', '.obra{break-inside:avoid;margin-bottom:18px;border-radius:10px;');
r('.caixa button:hover{background:var(--amarelo);color:var(--tinta)}', '.caixa button:hover{background:var(--marca-v);color:#fff}');
r('.pilar-ic{width:56px;height:56px;border-radius:16px;', '.pilar-ic{width:52px;height:52px;border-radius:12px;');
r('.peca{background:#fff;border-radius:18px;', '.peca{background:#fff;border-radius:10px;');
r('.doc-ic{width:60px;height:60px;border-radius:18px;background:var(--navy);color:var(--amarelo);', '.doc-ic{width:56px;height:56px;border-radius:12px;background:#e8f0fd;color:var(--marca-v);');
r('.proc{counter-increment:p;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:18px;', '.proc{counter-increment:p;background:var(--vidro);border:1px solid var(--vidro-borda);backdrop-filter:blur(12px);border-radius:12px;');
r('.form{background:var(--navy);border-radius:28px;', '.form{background:var(--navy);border-radius:16px;');
r('.form input,.form select,.form textarea{width:100%;min-width:0;height:54px;border-radius:14px;', '.form input,.form select,.form textarea{width:100%;min-width:0;height:54px;border-radius:10px;');

// celular
r('  .bloco-foto b{width:64px;height:64px;font-size:22px;top:-14px;left:14px;border-radius:18px}\n  .bloco-serv:nth-child(even) .bloco-foto b{right:auto;left:14px}', '  .bloco-foto b{width:54px;height:54px;font-size:19px;top:12px;left:12px}');
r('  .mosaico-selo{left:12px;bottom:12px;padding:14px 18px}', '  .mosaico-selo{left:10px;bottom:10px;padding:12px 16px}');
r('  .equip-pecas{grid-template-columns:repeat(3,70px);right:10px;bottom:-24px;padding:8px;gap:6px}', '  .equip-pecas{grid-template-columns:repeat(3,70px);right:10px;bottom:10px;padding:6px;gap:6px}');

fs.writeFileSync(arq, c);
console.log('ok; amarelo restante:', (c.match(/ffc72c|255,199,44|--amarelo\)/g) || []).length);
