// Monta as páginas do site da VOS: node _fonte/montar.cjs (rodar dentro de sites/vosobras)
const fs = require('fs'), path = require('path');
const RAIZ = path.join(__dirname, '..');
const V = process.env.VER || new Date().toISOString().replace(/\D/g, '').slice(0, 12);

const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const I = {
  seta: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  tel: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  email: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  pin: svg('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  yt: svg('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>'),
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
  cima: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  camadas: svg('<rect x="7" y="7" width="14" height="14" rx="2"/><path d="M3 17V5a2 2 0 0 1 2-2h12"/>'),
  fechar: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  esq: svg('<path d="M15 6l-6 6 6 6"/>'),
  dir: svg('<path d="M9 6l6 6-6 6"/>'),
  predio: svg('<path d="M4 21V5l8-2v18M12 8l8 2v11M3 21h18M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>'),
  doc: svg('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>'),
  escudo: svg('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
  medalha: svg('<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>'),
  alerta: svg('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>'),
  relogio: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  capacete: svg('<path d="M3 17h18M5 17v-3a7 7 0 0 1 14 0v3M10 7v4M14 7v4M9 6.5a7 7 0 0 1 6 0"/>'),
  // serviços
  imper: svg('<path d="M12 3s-6 6.5-6 11a6 6 0 0 0 12 0c0-4.5-6-11-6-11Z"/><path d="M3 21h18"/>'),
  recup: svg('<path d="M3 20h18M5 20V9l7-5 7 5v11"/><path d="M9 20v-6h6v6M14.5 9.5l-5 0"/>'),
  injec: svg('<path d="m18 2 4 4M17 7l-7.5 7.5M14 4l6 6M9.5 14.5 4 20M7 12l5 5"/>'),
  oae: svg('<path d="M2 18h20M4 18v-4M20 18v-4M2 14h20M6 14c0-3 2.7-5 6-5s6 2 6 5M12 9v5"/>'),
  engrenagem: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  caminhao: svg('<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
  aula: svg('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>'),
  chave: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.8-.6-.6-2.8z"/>'),
  // áreas
  metro: svg('<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 14h.01M15 14h.01M8 21l2-4M16 21l-2-4M9 7h6"/>'),
  rodovia: svg('<path d="M8 3 4 21M16 3l4 18M12 4v3M12 11v3M12 18v2"/>'),
  barragem: svg('<path d="M3 20h18M5 20 8 6h3l-1 14M14 9c2 0 2 1.5 4 1.5S20 9 21 9M14 13c2 0 2 1.5 4 1.5S20 13 21 13"/>'),
  ferrovia: svg('<path d="M7 3 5 21M17 3l2 18M6 7h12M5.5 12h13M5 17h14"/>'),
  industria: svg('<path d="M3 21V11l5 3V11l5 3V11l5 3V5h3v16zM7 18h2M12 18h2M17 18h2"/>'),
  hidraulica: svg('<path d="M3 10h8a3 3 0 0 1 3 3v1M3 7v6M14 14v1"/><path d="M14 17.5s-1.5 1.7-1.5 2.7a1.5 1.5 0 0 0 3 0c0-1-1.5-2.7-1.5-2.7Z"/><path d="M11 10V6h4"/>'),
  porto: svg('<circle cx="12" cy="5" r="2"/><path d="M12 7v14M8 11h8M5 14a7 7 0 0 0 14 0M3 14h4M17 14h4"/>'),
  edificio: svg('<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M11 21v-3h2v3"/>'),
};

const MENU = [
  ['index.html', 'Início'], ['empresa.html', 'Empresa'], ['servicos.html', 'Serviços'],
  ['obras.html', 'Obras'], ['equipamentos.html', 'VOS Equipamentos'], ['contato.html', 'Contato'],
];
const TEL = '(11) 5035-5050', TEL_L = 'tel:+551150355050', EMAIL = 'vos@vosobras.com.br';
const YT = 'https://www.youtube.com/@vosobraseservicos4175';

const topo = (atual) => `
<header class="topo" id="topo">
  <div class="topo-barra">
    <a class="topo-logo" href="index.html" aria-label="VOS Obras e Serviços — início"><img src="assets/logo-branca.png" alt="VOS Obras e Serviços" width="634" height="94"></a>
    <nav class="menu" aria-label="Menu principal">
      ${MENU.map(([h, t]) => `<a href="${h}"${h === atual ? ' class="ativo" aria-current="page"' : ''}>${t}</a>`).join('')}
    </nav>
    <div class="topo-acoes">
      <a class="topo-tel" href="${TEL_L}">${I.tel}${TEL}</a>
      <a class="bt bt-am" href="contato.html">Orçamento ${I.seta}</a>
      <button class="bt-menu" aria-label="Abrir menu" aria-expanded="false"><span></span></button>
    </div>
  </div>
</header>
<div class="gaveta" aria-hidden="true">
  ${MENU.map(([h, t], i) => `<a class="g" href="${h}">${t}<small>0${i + 1}</small></a>`).join('')}
  <a class="bt bt-am" href="contato.html">Solicitar orçamento ${I.seta}</a>
  <div class="gaveta-info">${TEL} · ${EMAIL}<br>Rua Palacete das Águias, 578 · São Paulo-SP</div>
</div>`;

const rodape = `
<footer class="rodape">
  <div class="cx">
    <div class="rodape-topo">
      <img src="assets/logo-branca.png" alt="VOS Obras e Serviços" width="634" height="94" loading="lazy">
      <p>Impermeabilização especial, recuperação estrutural, injeções especiais e obras de arte especiais. Desde 1996 no Brasil e no exterior.</p>
    </div>
    <div class="rodape-cols">
      <div>
        <h4>Fale conosco</h4>
        <a href="${TEL_L}"><b>${TEL}</b></a>
        <a href="mailto:${EMAIL}">${EMAIL}</a>
        <p>Segunda a sexta, em horário comercial</p>
        <div class="redes"><a href="${YT}" target="_blank" rel="noopener" aria-label="YouTube da VOS">${I.yt}</a></div>
      </div>
      <div>
        <h4>Navegação</h4>
        ${MENU.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}
      </div>
      <div>
        <h4>Institucional</h4>
        <a href="https://cdn.guiase.net/wp-content/uploads/sites/3268/2025/06/2025-Codigo-de-Conduta-VOS.pdf" target="_blank" rel="noopener">Código de Conduta</a>
        <a href="empresa.html#qsms">Política de QSMS</a>
        <a href="empresa.html#qualidade">Programa de Qualidade</a>
        <a href="https://vosobras.com.br/canal-de-denuncia/" target="_blank" rel="noopener">Canal de Denúncia</a>
        <a href="https://cdn.guiase.net/wp-content/uploads/sites/3268/2025/09/RELATORIO-DE-TRANSPARENCIA-SALARIAL.pdf" target="_blank" rel="noopener">Transparência salarial</a>
      </div>
      <div>
        <h4>Endereços</h4>
        <p><b>VOS Obras e Serviços de Construção Civil Ltda.</b><br>Rua Palacete das Águias, 578 – Vila Alexandria<br>São Paulo-SP · CEP 04635-022</p>
        <small>CNPJ 01.129.913/0001-75</small>
        <p><b>VOS Equipamentos e Peças Ltda.</b><br>Rua Palacete das Águias, 494 – Vila Alexandria<br>São Paulo-SP</p>
        <small>CNPJ 31.057.223/0001-19</small>
      </div>
    </div>
  </div>
  <div class="cx rodape-base">
    <span>© <span data-ano>2026</span> VOS Obras e Serviços. Todos os direitos reservados.</span>
    <a class="subir" href="#topo">Voltar ao topo ${I.cima}</a>
  </div>
</footer>
<div class="flutua">
  <a class="f-tel" href="${TEL_L}" aria-label="Ligar para a VOS">${I.tel}</a>
  <a class="f-topo" href="#topo" aria-label="Voltar ao topo">${I.cima}</a>
</div>`;

const pagina = ({ arq, titulo, desc, corpo }) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#041022">
<meta name="robots" content="noindex">
<title>${titulo}</title>
<meta name="description" content="${desc}">
<link rel="icon" href="assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="estilo.css?v=${V}">
</head>
<body>
${topo(arq)}
<main>
${corpo}
</main>
${rodape}
<script src="app.js?v=${V}"></script>
</body>
</html>
`;

// ---------- dados ----------
const SERVICOS = [
  { id: 'impermeabilizacao', n: '01', ic: 'imper', foto: 'fotos/sv-imper.webp', foto2: 'obras/o01.webp', nome: 'Impermeabilização',
    curto: 'Impermeabilizações especiais em túneis, valas, reservatórios, barragens e lagoas.',
    longo: 'Impermeabilizações especiais em estruturas subterrâneas (túneis e valas), reservatórios, barragens e lagoas, com sistemas em PVC, PEAD, TPO e resinas.',
    itens: ['Manta de PVC', 'Poliuretano vegetal', 'Revestimento base mineral', 'Pintura polimérica', 'Manta asfáltica', 'Geomembrana de PEAD', 'Membrana líquida de poliuretano'], filtro: 'metro' },
  { id: 'recuperacao', n: '02', ic: 'recup', foto: 'fotos/sv-recup.webp', foto2: 'obras/o20.webp', nome: 'Recuperação e Reforço Estrutural',
    curto: 'Recuperação e reforço de estruturas de concreto e aço em pontes, viadutos e indústrias.',
    longo: 'Recuperação e reforço de estruturas de concreto e aço em pontes, viadutos e indústrias, além de contenções, canalizações e drenagem de túneis.',
    itens: ['Recuperação de estruturas de concreto e aço', 'Reforço estrutural com fibra de carbono', 'Juntas de dilatação e juntas asfálticas', 'Contenções de encostas: muros a flexão, gabião ou terra armada', 'Canalizações', 'Barreira New Jersey', 'Drenagem definitiva com geodreno em túneis', 'Concreto projetado para reforço em túneis e contenções'], filtro: 'oae' },
  { id: 'injecoes', n: '03', ic: 'injec', foto: 'fotos/sv-injec.webp', foto2: 'obras/o06.webp', nome: 'Injeções Especiais',
    curto: 'Resinas especiais para ancoragem, tratamento de fissuras e bloqueio de infiltrações.',
    longo: 'Resinas especiais para ancoragem, tratamento de fissuras e bloqueio de infiltrações em túneis, galerias, reservatórios e estruturas enterradas.',
    itens: ['Tratamento de infiltrações e fissuras com injeção de resinas', 'Consolidação de solos com resina de poliuretano', 'Injeções de resinas de poliuretano', 'Injeções de microcimento', 'Injeções de gel acrílico', 'Injeções de resinas epóxi', 'Injeções de calda de cimento', 'Injeção de silicato de cálcio', 'Selamento de juntas'], filtro: 'metro' },
  { id: 'oae', n: '04', ic: 'oae', foto: 'fotos/sv-oae.webp', foto2: 'obras/o14.webp', nome: 'Obras de Arte Especiais',
    curto: 'Construção, alargamento e ampliação de pontes e viadutos.',
    longo: 'Construção e ampliação de Obras de Arte Especiais (OAE): alargamento e alteamento de pontes e viadutos, com implantação de barreiras rígidas.',
    itens: ['Alargamento de pontes e viadutos', 'Alteamento de OAE', 'Implantação de barreira rígida', 'Construção de pontes e viadutos'], filtro: 'oae' },
];
const AREAS = [
  ['metro', 'Metrô', 'Túneis, estações e poços'], ['rodovia', 'Rodovias', 'Pontes, viadutos e túneis'],
  ['barragem', 'Barragens', 'Impermeabilização e reforço'], ['ferrovia', 'Ferrovias', 'Pontes ferroviárias e OAE'],
  ['industria', 'Indústrias', 'Prédios e estruturas industriais'], ['hidraulica', 'Obras hidráulicas', 'ETEs, reservatórios e canais'],
  ['porto', 'Portuárias', 'Estruturas em ambiente marinho'], ['edificio', 'Edificações', 'Coberturas e estruturas'],
];
const CATS = { metro: 'Metrô', saneamento: 'Saneamento', lagoas: "Lagoas e espelhos d'água", oae: 'Pontes, viadutos e túneis', edif: 'Edificações', ind: 'Indústria', canal: 'Canalização' };
const OBRAS = [
  ['o01', 'metro', 'Impermeabilização Metrô de São Paulo – Linha 5 Lilás'],
  ['o02', 'metro', 'Impermeabilização Metro de Caracas – Venezuela'],
  ['o03', 'metro', 'Impermeabilização Metrô de São Paulo – Linha 2 Verde'],
  ['o04', 'metro', 'Impermeabilização Metrô de São Paulo – Linha 6 Laranja'],
  ['o05', 'metro', 'Impermeabilização Metrô de São Paulo – Linha 4 Amarela'],
  ['o06', 'metro', 'Tratamento de infiltrações e desvio de água nas Linhas 1, 2 e 4 do MetrôRio'],
  ['o07', 'saneamento', 'SABESP – ETE Limoeiro'],
  ['o08', 'saneamento', 'Prefeitura de Louveira – Reator UASB – ETE'],
  ['o09', 'saneamento', 'ETE Capivari – Sanasa – Campinas-SP'],
  ['o10', 'lagoas', "Geomembrana de PVC no espelho d'água do Museu do Amanhã – RJ"],
  ['o11', 'lagoas', 'Aplicação de geomembrana de PEAD – Aripuanã-MT'],
  ['o12', 'lagoas', 'Geomembrana de PEAD – Lagoa em Cesário Lange-SP'],
  ['o13', 'oae', 'Reforço e manutenção da estrutura de concreto e metálica da Ponte Serraria – MRS Logística'],
  ['o14', 'oae', 'Alargamento de OAE no km 134+700 da SP-332 – Rota das Bandeiras'],
  ['o15', 'oae', 'Recuperação de estrutura de concreto – Viaduto Bresser – SPObras'],
  ['o16', 'oae', 'Reparo no Túnel Morro do Boi – BR-101/SC – Arteris'],
  ['o17', 'oae', 'Recuperação da Ponte sobre o Rio Jacupiranga – BR-116/SP – Arteris'],
  ['o18', 'oae', 'Reforço e alargamento da Ponte sobre o Rio Biguaçu – BR-101/SC – Arteris'],
  ['o19', 'oae', 'Recuperação estrutural do Complexo Viário Jacu Pêssego – SPObras'],
  ['o20', 'oae', 'Recuperação e reforço estrutural da Ponte Serraria – RJ – MRS Logística'],
  ['o21', 'oae', 'Recuperação e reforço da Ponte sobre o Rio Tijucas – BR-101/SC – Arteris'],
  ['o22', 'edif', 'Manta de PVC – Parque de Exposições Anhembi'],
  ['o23', 'edif', 'Manta de PVC nos edifícios do TCU – Brasília'],
  ['o24', 'edif', 'Manta de PVC no telhado da Apple – Shopping Morumbi'],
  ['o25', 'ind', 'Recuperação de concreto armado na Caldeira de Recuperação – Sylvamo do Brasil – Luís Antônio/SP'],
  ['o26', 'ind', 'Recuperação estrutural nos prédios da Suzano Papel e Celulose – BA'],
  ['o27', 'edif', 'Manta de PVC na cobertura dos prédios da Embraer – Parque Tecnológico – SJC'],
  ['o28', 'ind', 'Recuperação estrutural do Complexo Industrial de Guaratinguetá – BASF'],
  ['o29', 'canal', 'Canalização do Córrego Invernada – Rota das Bandeiras'],
];
const CLIENTES = ['MRS Logística', 'VLI', 'Metrô São Paulo', 'Acciona', 'Prefeitura de São Paulo', 'Arteris', 'Sabesp', 'Sylvamo', 'Mendes Júnior', 'PowerChina', 'Engibras', 'Entrevias', 'Rumo', 'Rota das Bandeiras', 'Vale', 'CCR', 'MetrôRio', 'Odebrecht', 'Light', 'Queiroz Galvão', 'Andrade Gutierrez', 'Rota do Oeste', 'Embraer', 'Prefeitura de Louveira', 'Ecovias', 'Sanasa', 'AB Concessões', 'BASF', 'Camargo Corrêa', 'ViaBahia', 'Invepar', 'AES Eletropaulo', 'DAE Jundiaí'];
const cli = (i) => `<div class="logo-cli"><img src="assets/clientes/c${String(i + 1).padStart(2, '0')}.png" alt="${CLIENTES[i]}" loading="lazy"></div>`;
const PECAS = [['peca1', 'Tensor'], ['peca2', 'Disco de borracha'], ['peca3', 'Disco de aço'], ['peca5', "Bico, anel d'água, suporte de bico e flange"], ['peca6', 'Compensador'], ['peca7', 'Junta quadrada, coxim, manguito e vedações'], ['peca8', 'Engrenagens, eixos e rolamentos'], ['peca9', 'Tobeira, saída de escape e acoplamentos'], ['peca10', 'Juntas'], ['peca11', 'Abraçadeira e flange lisa'], ['peca12', 'Sistema de lubrificação dos discos'], ['peca13', 'Manômetro']];
const EQUIP_SERV = ['Locação e venda de bombas de concreto projetado', 'Fabricação e reforma de equipamentos de projeção', 'Manutenção preventiva e corretiva', 'Peças de manutenção e desgaste para bombas e sistemas de projeção', 'Retífica de discos', 'Assistência técnica', 'Treinamento para operação e manutenção dos equipamentos'];
const FAQ = [
  ['Em quais tipos de obra a VOS atua?', 'Metrô, rodovias, barragens, ferrovias, indústrias, obras hidráulicas, portuárias e edificações, em obras públicas e privadas.'],
  ['A VOS atende fora de São Paulo?', 'Sim. A VOS executa obras em todo o Brasil e já entregou obras na Venezuela, na Argentina e na República Dominicana.'],
  ['Quais sistemas de impermeabilização vocês executam?', 'Manta de PVC, geomembrana de PEAD, manta asfáltica, poliuretano vegetal, membrana líquida de poliuretano, pintura polimérica e revestimento de base mineral, entre outros.'],
  ['Vocês fazem injeções para estancar infiltrações em túneis?', 'Sim. Usamos injeções de poliuretano, gel acrílico, epóxi, microcimento, calda de cimento e silicato de cálcio para tratar fissuras, bloquear infiltrações e consolidar solos.'],
  ['Como funciona o controle de qualidade da obra?', 'Cada obra tem um plano de qualidade com procedimentos de execução, rastreabilidade de produtos, inspeção e ensaios, controle de não conformidades e ações corretivas.'],
  ['A VOS aluga ou vende equipamentos de concreto projetado?', 'Sim, pela VOS Equipamentos e Peças: locação e venda de bombas de concreto projetado, peças, manutenção, retífica de discos e treinamento.'],
];

const cabecaInterna = (trilha, h1, p, foto) => `
<section class="hero-in">
  <img src="assets/${foto}" alt="" fetchpriority="high">
  <div class="cx">
    <div class="trilha"><a href="index.html">Início</a><i></i><span>${trilha}</span></div>
    <h1>${h1}</h1>
    <p>${p}</p>
  </div>
</section>`;

const fitas = (escuro) => {
  const a = Array(8).fill('<span>VOS Obras e Serviços</span><span>Desde 1996</span><span>+700 obras</span>').join('');
  const b = Array(8).fill('<span>Impermeabilização</span><span>Recuperação estrutural</span><span>Injeções especiais</span><span>Obras de arte especiais</span>').join('');
  return `<div class="fitas${escuro ? ' sobre-escuro' : ''}" aria-hidden="true">
  <div class="fita fita-b"><div class="fita-trilho">${b}</div><div class="fita-trilho">${b}</div></div>
  <div class="fita fita-a"><div class="fita-trilho">${a}</div><div class="fita-trilho">${a}</div></div>
</div>`;
};

const ctaFinal = (cinza) => `
<section class="cta-sec${cinza ? ' cinza' : ''}">
  <div class="cx">
    <div class="cta rev">
      <img src="assets/hero/o13.webp" alt="" loading="lazy">
      <div>
        <h2>Tem uma obra pela frente? <em>Fale com a VOS.</em></h2>
        <p>Nossa equipe técnica avalia a sua demanda e indica a melhor solução, com mais de 25 anos de experiência em obras especiais.</p>
      </div>
      <div class="cta-bts">
        <a class="bt bt-am" href="contato.html">Solicitar orçamento ${I.seta}</a>
        <a class="bt bt-vidro" href="${TEL_L}">${I.tel} ${TEL}</a>
      </div>
    </div>
  </div>
</section>`;

const faqHtml = `
<section class="sec">
  <div class="cx faq">
    <div class="rev">
      <span class="selo">Dúvidas</span>
      <h2 class="tit">Perguntas <em>frequentes</em></h2>
      <p class="lead">Não achou a sua dúvida? Fale direto com a nossa equipe pelo telefone ${TEL}.</p>
    </div>
    <div class="pergs rev d1">
      ${FAQ.map(([q, r], i) => `<div class="perg${i === 0 ? ' aberta' : ''}"><button aria-expanded="${i === 0}">${q}<i></i></button><div class="perg-r"><div><p>${r}</p></div></div></div>`).join('')}
    </div>
  </div>
</section>`;

const localHtml = `
<section class="sec cinza" id="localizacao">
  <div class="cx local">
    <div class="local-card rev">
      <span class="selo">Onde estamos</span>
      <h2 class="tit">Sede em <em>São Paulo</em>, obras no Brasil inteiro</h2>
      <div class="empresa"><div class="empresa-ic">${I.predio}</div><div><h3>VOS Obras e Serviços de Construção Civil Ltda.</h3><p>Rua Palacete das Águias, 578 – Vila Alexandria<br>São Paulo-SP · CEP 04635-022</p><small>CNPJ 01.129.913/0001-75</small></div></div>
      <div class="empresa"><div class="empresa-ic">${I.engrenagem}</div><div><h3>VOS Equipamentos e Peças Ltda.</h3><p>Rua Palacete das Águias, 494 – Vila Alexandria<br>São Paulo-SP</p><small>CNPJ 31.057.223/0001-19</small></div></div>
      <div class="empresa"><div class="empresa-ic">${I.tel}</div><div><h3>${TEL}</h3><p>${EMAIL}</p></div></div>
      <a class="bt bt-az" href="https://www.google.com/maps/search/?api=1&query=Rua+Palacete+das+%C3%81guias%2C+578%2C+S%C3%A3o+Paulo" target="_blank" rel="noopener">Ver no Google Maps ${I.seta}</a>
    </div>
    <div class="mapa rev d1"><iframe title="Mapa da VOS Obras e Serviços" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Rua+Palacete+das+%C3%81guias,+578+-+Vila+Alexandria,+S%C3%A3o+Paulo+-+SP,+04635-022&output=embed"></iframe></div>
  </div>
</section>`;

const POSTS_IG = [
  { t: 'Falar sobre algo × Executar', f: ['vos-post1-1.jpg','vos-post1-2.jpg','vos-post1-3.jpg','vos-post1-4.jpg'] },
  { t: 'Obras que sustentam o amanhã', f: ['vos-post2-v2.jpg'] },
  { t: '5 sinais de que a estrutura pede recuperação', f: ['vos-post3-1.jpg','vos-post3-2.jpg','vos-post3-3.jpg','vos-post3-4.jpg','vos-post3-5.jpg','vos-post3-6.jpg'] },
  { t: 'Tratamento de fissuras com injeção de resina', f: ['vos-post4-v2.jpg'] },
  { t: 'Uma obra é feita de...', f: ['vos-post5-1.jpg','vos-post5-2.jpg','vos-post5-3.jpg','vos-post5-4.jpg','vos-post5-5.jpg','vos-post5-6.jpg'] },
  { t: 'Quando foi a última inspeção?', f: ['vos-post6.jpg'] },
  { t: 'Impermeabilização especial', f: ['vos-post7.jpg'] },
  { t: 'A especialista certa', f: ['vos-post8.jpg'] },
];
// ---------- HOME ----------
const SLIDES = [['o02', 'Impermeabilização · Metro de Caracas – Venezuela'], ['o19', 'Recuperação estrutural · Complexo Viário Jacu Pêssego – SP'], ['o10', "Geomembrana de PVC · Espelho d'água do Museu do Amanhã – RJ"], ['o13', 'Reforço estrutural · Ponte Serraria – MRS Logística']];
const home = `
<section class="hero">
  <div class="hero-slides">
    <video class="hero-video" autoplay muted loop playsinline preload="auto" poster="assets/video/hero-capa.jpg"><source src="assets/video/hero.mp4" type="video/mp4"></video>
  </div>
  <div class="hero-grade"></div>
  <div class="cx hero-cont">
    <div class="hero-tag"><b>DESDE 1996</b> Obras públicas e privadas no Brasil e no exterior</div>
    <h1>Engenharia especial para as <em>grandes obras</em> do&nbsp;país</h1>
    <p class="hero-sub">Impermeabilização especial, recuperação estrutural, injeções especiais e obras de arte especiais em metrôs, rodovias, ferrovias, barragens e indústrias.</p>
    <div class="hero-bts">
      <a class="bt bt-am" href="contato.html">Solicitar orçamento ${I.seta}</a>
      <a class="bt bt-vidro" href="obras.html">Ver obras realizadas</a>
    </div>
  </div>
  <div class="hero-pe">
    <div class="cx">
      <div class="num"><b><i>+</i><span data-conta="25">25</span></b><span>anos de mercado</span></div>
      <div class="num"><b><i>+</i><span data-conta="700">700</span></b><span>obras concluídas</span></div>
      <div class="num"><b><span data-conta="4">4</span></b><span>países com obras entregues</span></div>
      <div class="num"><b><span data-conta="8">8</span></b><span>áreas de atuação</span></div>
      <div class="hero-legenda"><small class="ao-vivo">Obra em vídeo</small><p>Recuperação estrutural do Complexo Viário Jacu Pêssego – SPObras</p></div>
    </div>
  </div>
</section>
<section class="clientes">
  <div class="cx clientes-topo rev">
    <h2>Grandes nomes da infraestrutura <em>confiam na VOS</em></h2>
    <p>Concessionárias, metrôs, construtoras e indústrias que já contrataram a nossa equipe.</p>
  </div>
  <div class="esteira"><div class="esteira-trilho">${[...Array(17).keys()].map(cli).join('')}</div><div class="esteira-trilho" aria-hidden="true">${[...Array(17).keys()].map(cli).join('')}</div></div>
  <div class="esteira volta"><div class="esteira-trilho">${[...Array(16).keys()].map(i => cli(i + 17)).join('')}</div><div class="esteira-trilho" aria-hidden="true">${[...Array(16).keys()].map(i => cli(i + 17)).join('')}</div></div>
</section>

<section class="sec cinza">
  <div class="cx">
    <div class="cabeca rev">
      <div><span class="selo">O que fazemos</span><h2 class="tit">Nossas <em>especialidades</em></h2></div>
      <p>Soluções de engenharia para estruturas que não podem parar: <b>túneis, pontes, reservatórios e plantas industriais</b>, com equipe técnica própria e métodos testados em campo.</p>
    </div>
    <div class="servs">
      ${SERVICOS.map((s, i) => `<a class="serv rev d${i % 4}" href="servicos.html#${s.id}">
        <img src="assets/${s.foto}" alt="${s.nome}" loading="lazy">
        <span class="serv-n">${s.n}</span><span class="serv-ic">${I[s.ic]}</span>
        <h3>${s.nome}</h3><p>${s.curto}</p>
        <ul>${s.itens.slice(0, 5).map(t => `<li>${t}</li>`).join('')}</ul>
        <span class="link-seta">Saiba mais ${I.seta}</span>
      </a>`).join('')}
      <a class="serv serv-equip rev" href="equipamentos.html">
        <div><span class="selo">VOS Equipamentos e Peças</span><h3>Locação e venda de bombas de concreto projetado e peças</h3><span class="link-seta">Conheça a VOS Equipamentos ${I.seta}</span></div>
        <div class="serv-equip-fotos"><img class="peca" src="assets/pecas/peca8.webp" alt="" loading="lazy"><img class="peca" src="assets/pecas/peca9.webp" alt="" loading="lazy"><img class="peca" src="assets/fotos/equip-foto4.webp" alt="" loading="lazy"></div>
      </a>
    </div>
  </div>
</section>

<section class="sec">
  <div class="cx">
    <div class="sobre">
      <div class="mosaico rev">
        <img src="assets/obras/o26.webp" alt="Equipe da VOS em recuperação estrutural" loading="lazy">
        <img src="assets/obras/o03.webp" alt="Impermeabilização no Metrô de São Paulo, Linha 2" loading="lazy">
        <img src="assets/obras/o16.webp" alt="Túnel Morro do Boi" loading="lazy">
        <div class="mosaico-selo"><b>1996</b><span>Ano de fundação</span></div>
      </div>
      <div class="sobre-txt rev d1">
        <span class="selo">Quem somos</span>
        <h2 class="tit">Obras públicas e privadas, <em>no Brasil e no exterior</em></h2>
        <p>A VOS Obras e Serviços atua há mais de 25 anos no mercado nacional e internacional. Nesse período entregou mais de 700 obras, com as mais diversas especializações.</p>
        <p>São obras de recuperação, reforço e impermeabilização em Obras de Arte Especiais (OAE), túneis e reservatórios em diversos municípios do país.</p>
        <div class="paises"><span>Brasil</span><span>Venezuela</span><span>Argentina</span><span>República Dominicana</span></div>
        <a class="bt bt-linha" href="empresa.html">Conheça a empresa ${I.seta}</a>
      </div>
    </div>
    <div class="contadores">
      <div class="contador rev"><b>+<span data-conta="25">25</span></b><span>Anos de mercado</span><small>Fundada em 1996</small></div>
      <div class="contador rev d1"><b>+<span data-conta="700">700</span></b><span>Obras concluídas</span><small>Públicas e privadas</small></div>
      <div class="contador rev d2"><b><span data-conta="33">33</span></b><span>Grandes clientes</span><small>Concessionárias e indústrias</small></div>
      <div class="contador rev d3"><b><span data-conta="4">4</span></b><span>Países</span><small>Brasil e América Latina</small></div>
    </div>
  </div>
</section>

<section class="sec escuro areas-sec">
  <img src="assets/hero/o15.webp" alt="" loading="lazy">
  <div class="cx">
    <div class="cabeca rev">
      <div><span class="selo">Áreas de atuação</span><h2 class="tit">Onde a VOS <em>trabalha</em></h2></div>
      <p>Da impermeabilização de túneis de metrô ao reforço de pontes ferroviárias: <b>8 frentes de infraestrutura</b> atendidas com a mesma exigência técnica.</p>
    </div>
    <div class="areas rev">
      ${AREAS.map(([ic, t, d]) => `<div class="area"><div class="area-ic">${I[ic]}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="sec">
  <div class="cx">
    <div class="cabeca rev">
      <div><span class="selo">Obras relevantes</span><h2 class="tit">Projetos que <em>marcam</em> a nossa história</h2></div>
      <p>Uma amostra do que a VOS entrega para concessionárias de ferrovias, rodovias e metrôs.</p>
    </div>
    <div class="destaques">
      <a class="dest rev" href="obras.html"><img src="assets/fotos/home-obra3.webp" alt="Ponte rodoferroviária Dom Pedro II" loading="lazy"><div class="dest-txt"><span class="dest-cli">VLI</span><h3>Reforma da ponte rodoferroviária Dom Pedro II</h3><p>Em Cachoeira/BA, no km 139+750 do corredor Minas-Bahia da FCA.</p></div></a>
      <a class="dest rev d1" href="obras.html"><img src="assets/fotos/home-obra5.webp" alt="Obra de arte especial da Entrevias" loading="lazy"><div class="dest-txt"><span class="dest-cli">Entrevias</span><h3>Alargamento e alteamento de OAEs</h3><p>Com implantação de barreira rígida na SP-266, SP-333 e SP-351.</p></div></a>
      <a class="dest rev d2" href="obras.html?f=metro"><img src="assets/fotos/home-obra4.webp" alt="Impermeabilização com geomembrana de PVC no Metrô de São Paulo" loading="lazy"><div class="dest-txt"><span class="dest-cli">Metrô São Paulo</span><h3>Linhas 2 e 6 do Metrô</h3><p>Impermeabilização com geomembrana de PVC em túneis, estações e poços.</p></div></a>
    </div>
    <div class="rodape-sec"><a class="bt bt-az" href="obras.html">Ver todas as obras ${I.seta}</a></div>
  </div>
</section>

<section class="sec escuro ig-sec" id="conteudo">
  <div class="cx">
    <div class="cabeca rev">
      <div><span class="selo">Nas redes</span><h2 class="tit">A obra vista <em>por dentro</em></h2></div>
      <p>Bastidores, dicas técnicas e as pessoas por trás de cada obra. <b>Arraste para o lado</b> ou toque num post para ver todas as imagens.</p>
    </div>
  </div>
  <div class="ig-car rev">
    <div class="ig-trilho">
      ${POSTS_IG.map((p, i) => `<button class="ig-card" data-i="${i}" aria-label="Abrir post: ${p.t}">
        <img src="posts/${p.f[0]}" alt="${p.t}" loading="lazy" draggable="false">
        ${p.f.length > 1 ? `<span class="ig-qtd">${I.camadas}${p.f.length}</span>` : ''}
        <span class="ig-leg">${p.t}</span>
      </button>`).join('')}
    </div>
  </div>
  <div class="cx ig-controles">
    <div class="ig-pontos">${POSTS_IG.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>
    <div class="ig-setas"><button class="ig-ant" aria-label="Anterior">${I.esq}</button><button class="ig-prox" aria-label="Próximo">${I.dir}</button></div>
  </div>
  <div class="caixa ig-caixa" aria-hidden="true">
    <button class="cx-fechar" aria-label="Fechar">${I.fechar}</button>
    <button class="cx-ant" aria-label="Anterior">${I.esq}</button>
    <button class="cx-prox" aria-label="Próxima">${I.dir}</button>
    <figure><img alt=""><figcaption></figcaption></figure>
  </div>
</section>
<script>window.POSTS_IG=${JSON.stringify(POSTS_IG)}</script>

<section class="sec cinza">
  <div class="cx dif">
    <div class="dif-lado rev">
      <span class="selo">Diferencial VOS</span>
      <h2 class="tit">Por que <em>escolher</em> a VOS</h2>
      <p class="lead">Técnicos que detêm tecnologia e know-how em obras especiais, com investimento contínuo em novos métodos executivos e em ensaios que comprovam a eficácia e a durabilidade dos sistemas.</p>
      <div class="dif-foto"><img src="assets/obras/o23.webp" alt="Impermeabilização com manta de PVC nos edifícios do TCU" loading="lazy"><span>TCU · Brasília</span></div>
    </div>
    <div class="dif-lista">
      <div class="dif-item rev"><b>01</b><div><h3>Tecnologia comprovada</h3><p>Atuamos com tecnologias inovadoras e tecnicamente comprovadas, com dispositivos de testes próprios para ensaiar cada sistema.</p></div></div>
      <div class="dif-item rev d1"><b>02</b><div><h3>A melhor solução para cada obra</h3><p>Apoiamos o cliente na identificação da melhor solução para a sua demanda, com toda a experiência e dedicação do nosso corpo técnico.</p></div></div>
      <div class="dif-item rev d2"><b>03</b><div><h3>Agilidade com responsabilidade</h3><p>A agilidade está no DNA da empresa, respeitando as leis, as pessoas, a sociedade e o meio ambiente.</p></div></div>
      <div class="dif-item rev d3"><b>04</b><div><h3>Qualidade em cada etapa</h3><p>Cada obra tem o seu plano de qualidade, com inspeções, ensaios e rastreabilidade de produtos, além da Política de QSMS.</p></div></div>
    </div>
  </div>
</section>

<section class="sec etapas-sec">
  <div class="cx">
    <div class="rev">
      <span class="selo">Como contratar</span>
      <h2 class="tit">Do primeiro contato à <em>entrega da obra</em></h2>
      <p class="lead">Atendimento de segunda a sexta em horário comercial, pelo telefone ${TEL} ou pelo formulário de contato.</p>
      <div class="etapas">
        <div class="etapa"><i>01</i><div><h3>Contato</h3><p>Você conta a demanda pelo telefone, e-mail ou formulário.</p></div></div>
        <div class="etapa"><i>02</i><div><h3>Análise técnica</h3><p>Nossa equipe estuda a estrutura e o problema a resolver.</p></div></div>
        <div class="etapa"><i>03</i><div><h3>Proposta</h3><p>Indicamos o sistema mais adequado, com escopo e prazo.</p></div></div>
        <div class="etapa"><i>04</i><div><h3>Execução e entrega</h3><p>Obra executada com plano de qualidade e inspeções em cada etapa.</p></div></div>
      </div>
    </div>
    <div class="etapas-foto rev d1">
      <img src="assets/obras/o05.webp" alt="Impermeabilização no Metrô de São Paulo, Linha 4 Amarela" loading="lazy">
      <div class="etapas-card">${I.capacete}<div><b>Equipe técnica própria</b><span>Planejamento, produção e qualidade dentro de casa.</span></div></div>
    </div>
  </div>
</section>

<section class="video-sec escuro">
  <div class="cx">
    <div class="video-topo rev">
      <div><span class="selo">Vídeo institucional</span><h2 class="tit">Veja a VOS <em>em campo</em></h2></div>
      <a class="bt bt-vidro" href="${YT}" target="_blank" rel="noopener">${I.yt} Canal no YouTube</a>
    </div>
    <div class="video rev" data-video="7SuLy_5L004">
      <img src="assets/fotos/video-capa.webp" alt="" loading="lazy">
      <button aria-label="Assistir ao vídeo institucional"><i>${I.play}</i><span>Assistir ao vídeo</span></button>
    </div>
  </div>
</section>

<section class="sec escuro" style="padding-top:70px">
  <div class="cx equip">
    <div class="equip-foto rev">
      <img src="assets/fotos/equip-foto4.webp" alt="Bomba de concreto projetado da VOS Equipamentos" loading="lazy">
      <div class="equip-pecas"><img src="assets/pecas/peca3.webp" alt="" loading="lazy"><img src="assets/pecas/peca8.webp" alt="" loading="lazy"><img src="assets/pecas/peca9.webp" alt="" loading="lazy"></div>
    </div>
    <div class="rev d1">
      <span class="selo">VOS Equipamentos e Peças</span>
      <h2 class="tit">Projeção de concreto <em>sem parar a obra</em></h2>
      <p class="lead">Prestação de serviços em projeção de concreto, com manutenção, locação e venda de equipamentos e sistemas de projeção.</p>
      <ul class="checks">${EQUIP_SERV.slice(0, 5).map(t => `<li>${t}</li>`).join('')}</ul>
      <a class="bt bt-am" href="equipamentos.html">Conhecer a VOS Equipamentos ${I.seta}</a>
    </div>
  </div>
</section>
${localHtml}
${faqHtml}
${ctaFinal(false)}`;

// ---------- EMPRESA ----------
const empresa = `
${cabecaInterna('Empresa', 'Uma empresa nacional de <em>obras especiais</em>', 'Técnicos que detêm tecnologia e know-how, com mais de 25 anos em impermeabilização, recuperação estrutural e injeções especiais.', 'hero/o26.webp')}
<section class="sec">
  <div class="cx sobre">
    <div class="mosaico rev">
      <img src="assets/obras/o02.webp" alt="Metro de Caracas" loading="lazy">
      <img src="assets/obras/o13.webp" alt="Ponte Serraria" loading="lazy">
      <img src="assets/obras/o07.webp" alt="SABESP ETE Limoeiro" loading="lazy">
      <div class="mosaico-selo"><b>+700</b><span>Obras entregues</span></div>
    </div>
    <div class="sobre-txt rev d1">
      <span class="selo">Quem somos</span>
      <h2 class="tit">Conhecimento técnico <em>que vira obra entregue</em></h2>
      <p>Empresa nacional composta por técnicos detentores de tecnologia e know-how, com mais de 25 anos em impermeabilizações especiais (PVC, PEAD, TPO e resinas), recuperação e reforço de estruturas de aço e concreto (pontes, viadutos e prédios industriais) e injeções em concreto com resinas especiais para ancoragem, tratamento de fissuras e bloqueio de infiltrações.</p>
      <p>Também executamos alargamentos de pontes e viadutos, juntas de dilatação e canalização de córregos.</p>
      <p>Para atender melhor nossos clientes, aprimoramos constantemente a qualidade dos produtos e serviços, investindo no aperfeiçoamento técnico, em novos métodos executivos e em dispositivos de testes que comprovam a eficácia e a durabilidade dos sistemas.</p>
    </div>
  </div>
</section>
<section class="sec escuro areas-sec">
  <img src="assets/hero/o15.webp" alt="" loading="lazy">
  <div class="cx">
    <div class="cabeca rev"><div><span class="selo">Áreas de atuação</span><h2 class="tit">8 frentes de <em>infraestrutura</em></h2></div><p>Metrô, rodovias, barragens, ferrovias, indústrias, obras hidráulicas, portuárias e edificações.</p></div>
    <div class="areas rev">${AREAS.map(([ic, t, d]) => `<div class="area"><div class="area-ic">${I[ic]}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>
</section>
<section class="sec cinza" id="qsms">
  <div class="cx">
    <div class="cabeca rev"><div><span class="selo">Governança</span><h2 class="tit">Ética, segurança e <em>meio ambiente</em></h2></div><p>Os princípios que guiam a VOS com colaboradores, clientes e fornecedores.</p></div>
    <div class="docs">
      <div class="doc rev"><div class="doc-ic">${I.doc}</div><h3>Código de Conduta</h3><p>A VOS e seus dirigentes apresentam a colaboradores, clientes e fornecedores os princípios e valores da empresa, para manter o bom relacionamento e a integridade da sua imagem como empresa sólida e confiável.</p><p>Nos comprometemos a combater qualquer desvio de conduta de todos os integrantes da empresa.</p><a class="link-seta" href="https://cdn.guiase.net/wp-content/uploads/sites/3268/2025/06/2025-Codigo-de-Conduta-VOS.pdf" target="_blank" rel="noopener">Ver o Código de Conduta ${I.seta}</a></div>
      <div class="doc rev d1"><div class="doc-ic">${I.escudo}</div><h3>Política de QSMS</h3><p>A excelência na gestão de segurança, saúde e meio ambiente é essencial para o bom desempenho da produção de bens e serviços.</p><p>Identificamos, registramos e classificamos os cenários de risco de acidentes, à saúde e ao meio ambiente, e implantamos os respectivos controles.</p></div>
      <div class="doc rev d2"><div class="doc-ic">${I.alerta}</div><h3>Canal de Denúncia</h3><p>Um canal para relatar condutas que vão contra o nosso Código de Conduta.</p><p>Também publicamos o Relatório de Transparência Salarial.</p><a class="link-seta" href="https://vosobras.com.br/canal-de-denuncia/" target="_blank" rel="noopener">Fazer uma denúncia ${I.seta}</a><a class="link-seta" style="padding-top:12px" href="https://cdn.guiase.net/wp-content/uploads/sites/3268/2025/09/RELATORIO-DE-TRANSPARENCIA-SALARIAL.pdf" target="_blank" rel="noopener">Transparência salarial ${I.seta}</a></div>
    </div>
  </div>
</section>
<section class="sec escuro" id="qualidade">
  <div class="cx">
    <div class="rev"><span class="selo">Programa de qualidade</span><h2 class="tit">Um plano de qualidade <em>para cada obra</em></h2><p class="lead" style="margin-top:18px">Cada obra recebe um plano com os requisitos abaixo, que identifica, planeja e estabelece os procedimentos de todas as atividades.</p></div>
    <div class="procs rev">
      <div class="proc">Procedimento para execução dos serviços</div>
      <div class="proc">Identificação e rastreabilidade de produtos</div>
      <div class="proc">Procedimento para inspeção e ensaios</div>
      <div class="proc">Controle de produtos não conformes</div>
      <div class="proc">Procedimento para ações corretivas</div>
    </div>
    <div class="qual-txt rev">
      <p>Os serviços controlados são os que podem interferir na qualidade de parte ou de toda a obra. Para cada um, a VOS mantém procedimentos operacionais que padronizam a execução e a inspeção.</p>
      <p>Os procedimentos são elaborados e revisados pelas áreas de Planejamento e Produção para atender às normas técnicas, com diretrizes de inspeção de qualidade, segurança, meio ambiente e saúde.</p>
      <p>Todas as atividades são inspecionadas durante a execução e verificadas depois de concluídas, avaliando o atendimento aos requisitos especificados.</p>
      <p>Os equipamentos de inspeção, medição e ensaios têm calibração controlada: condição de uso, frequência ou validade da aferição e registro das calibrações.</p>
    </div>
  </div>
</section>
${ctaFinal(false).replace('class="cta-sec"', 'class="cta-sec" style="padding-top:120px"')}`;

// ---------- SERVIÇOS ----------
const servicos = `
${cabecaInterna('Serviços', 'Serviços de engenharia para <em>estruturas críticas</em>', 'Os principais serviços executados pela VOS Obras e Serviços, com os sistemas e técnicas de cada especialidade.', 'hero/o19.webp')}
<section class="sec" style="padding-top:60px">
  <div class="cx">
    ${SERVICOS.map(s => `<div class="bloco-serv" id="${s.id}">
      <div class="bloco-foto rev"><img src="assets/${s.foto}" alt="${s.nome}" loading="lazy"><b>${s.n}</b></div>
      <div class="bloco-txt rev d1">
        <span class="selo">Especialidade ${s.n}</span>
        <h2 class="tit">${s.nome}</h2>
        <p>${s.longo}</p>
        <ul class="checks az${s.itens.length > 5 ? ' duas' : ''}">${s.itens.map(t => `<li>${t}</li>`).join('')}</ul>
        <a class="bt bt-linha" href="obras.html?f=${s.filtro}">Ver obras ${I.seta}</a>
      </div>
    </div>`).join('')}
  </div>
</section>
<section class="sec cinza" style="padding-top:60px">
  <div class="cx">
    <div class="cabeca rev"><div><span class="selo">Também fazemos</span><h2 class="tit">Projeção de concreto e <em>equipamentos</em></h2></div><p>Pela <b>VOS Equipamentos e Peças</b>: locação e venda de bombas de concreto projetado, peças, manutenção e treinamento.</p></div>
    <div class="servs"><a class="serv serv-equip rev" href="equipamentos.html"><div><span class="selo">VOS Equipamentos e Peças</span><h3>Locação e venda de bombas de concreto projetado e peças</h3><span class="link-seta">Conheça a VOS Equipamentos ${I.seta}</span></div><div class="serv-equip-fotos"><img class="peca" src="assets/pecas/peca8.webp" alt="" loading="lazy"><img class="peca" src="assets/pecas/peca9.webp" alt="" loading="lazy"><img class="peca" src="assets/fotos/equip-foto4.webp" alt="" loading="lazy"></div></a></div>
  </div>
</section>
${faqHtml}
${ctaFinal(false)}`;

// ---------- OBRAS ----------
const contagem = Object.fromEntries(Object.keys(CATS).map(k => [k, OBRAS.filter(o => o[1] === k).length]));
const obras = `
${cabecaInterna('Obras', 'Mais de 700 obras <em>entregues</em>', 'Metrôs, pontes, viadutos, túneis, estações de tratamento, coberturas e plantas industriais no Brasil e no exterior.', 'hero/o02.webp')}
<section class="sec">
  <div class="cx">
    <div class="filtros rev" role="tablist">
      <button class="on" data-f="todas">Todas <small>${OBRAS.length}</small></button>
      ${Object.entries(CATS).map(([k, t]) => `<button data-f="${k}">${t} <small>${contagem[k]}</small></button>`).join('')}
    </div>
    <div class="galeria">
      ${OBRAS.map(([f, c, t]) => `<figure class="obra" data-c="${c}" tabindex="0"><img src="assets/obras/${f}.webp" alt="${t}" loading="lazy"><figcaption><small>${CATS[c]}</small>${t}</figcaption></figure>`).join('')}
    </div>
  </div>
</section>
<section class="sec cinza" id="clientes">
  <div class="cx">
    <div class="cabeca rev"><div><span class="selo">Clientes</span><h2 class="tit">Quem já <em>contratou</em> a VOS</h2></div><p>Concessionárias de rodovias e ferrovias, metrôs, empresas de saneamento, construtoras e indústrias.</p></div>
    <div class="grade-cli rev">${CLIENTES.map((_, i) => cli(i)).join('')}</div>
  </div>
</section>
<div class="caixa" aria-hidden="true">
  <button class="cx-fechar" aria-label="Fechar">${I.fechar}</button>
  <button class="cx-ant" aria-label="Anterior">${I.esq}</button>
  <button class="cx-prox" aria-label="Próxima">${I.dir}</button>
  <figure><img alt=""><figcaption></figcaption></figure>
</div>
${ctaFinal(true).replace('class="cta-sec cinza"', 'class="cta-sec cinza" style="padding-top:0"')}`;

// ---------- EQUIPAMENTOS ----------
const equipamentos = `
${cabecaInterna('VOS Equipamentos', 'VOS Equipamentos <em>e Peças</em>', 'Serviços em projeção de concreto, com manutenção, locação e venda de equipamentos e sistemas de projeção.', 'fotos/equip-foto4.webp')}
<section class="sec cinza" style="padding-top:0">
  <div class="cx">
    <div class="pilares">
      <div class="pilar rev"><div class="pilar-ic">${I.caminhao}</div><h3>Locação de equipamentos</h3><p>Bombas de concreto projetado para a sua obra.</p></div>
      <div class="pilar rev d1"><div class="pilar-ic">${I.engrenagem}</div><h3>Comércio e peças</h3><p>Venda de equipamentos e peças de reposição.</p></div>
      <div class="pilar rev d2"><div class="pilar-ic">${I.aula}</div><h3>Treinamento</h3><p>Capacitação para operação e manutenção.</p></div>
      <div class="pilar rev d3"><div class="pilar-ic">${I.chave}</div><h3>Manutenção</h3><p>Preventiva e corretiva, com assistência técnica.</p></div>
    </div>
  </div>
</section>
<section class="sec">
  <div class="cx equip">
    <div class="equip-foto rev">
      <img src="assets/fotos/equip-foto4.webp" alt="Bomba de concreto projetado" loading="lazy">
      <div class="equip-pecas"><img src="assets/pecas/peca2.webp" alt="" loading="lazy"><img src="assets/pecas/peca5.webp" alt="" loading="lazy"><img src="assets/pecas/peca12.webp" alt="" loading="lazy"></div>
    </div>
    <div class="rev d1">
      <span class="selo">O que oferecemos</span>
      <h2 class="tit">Tudo para a <em>projeção de concreto</em></h2>
      <ul class="checks az">${EQUIP_SERV.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>Equipe técnica experiente e qualificada, focada em atender o cliente com comprometimento, qualidade e prazo. Todas as peças e componentes são fabricados com alto grau de qualidade e tecnologia, para mais durabilidade, produtividade e economia.</p>
    </div>
  </div>
</section>
<section class="sec cinza">
  <div class="cx">
    <div class="cabeca rev"><div><span class="selo">Peças de reposição</span><h2 class="tit">Peças para bombas de <em>concreto projetado</em></h2></div><p>Peças de manutenção e desgaste para bombas e sistemas de projeção. <b>Consulte disponibilidade e prazo.</b></p></div>
    <div class="pecas">${PECAS.map(([f, t], i) => `<div class="peca rev d${i % 4}"><img src="assets/pecas/${f}.webp" alt="${t}" loading="lazy"><p>${t}</p></div>`).join('')}</div>
  </div>
</section>
<section class="sec">
  <div class="cx form-sec">
    <div class="rev">
      <span class="selo">Contato</span>
      <h2 class="tit">Fale com a <em>VOS Equipamentos</em></h2>
      <div class="empresa" style="margin-top:24px"><div class="empresa-ic">${I.engrenagem}</div><div><h3>VOS Equipamentos e Peças Ltda.</h3><p>Rua Palacete das Águias, 494 – Vila Alexandria, São Paulo-SP</p><small>CNPJ 31.057.223/0001-19</small></div></div>
      <div class="empresa"><div class="empresa-ic">${I.tel}</div><div><h3>${TEL}</h3><p>${EMAIL}</p></div></div>
    </div>
    ${'FORMULARIO:equip'}
  </div>
</section>`;

// ---------- CONTATO ----------
const formulario = (assunto) => `<form class="form rev d1" data-form>
  <label>Nome<input name="nome" required autocomplete="name"></label>
  <label>Empresa<input name="empresa" autocomplete="organization"></label>
  <label>Telefone<input name="telefone" type="tel" required autocomplete="tel"></label>
  <label>E-mail<input name="email" type="email" required autocomplete="email"></label>
  <label class="cheia">Assunto<select name="assunto">
    <option${assunto === 'obras' ? ' selected' : ''}>VOS Obras e Serviços</option>
    <option${assunto === 'equip' ? ' selected' : ''}>VOS Equipamentos e Peças</option>
    <option>Trabalhe conosco</option>
  </select></label>
  <label class="cheia">Mensagem<textarea name="mensagem" required placeholder="Conte um pouco sobre a obra ou o que você precisa"></textarea></label>
  <button class="bt bt-am" type="submit">Enviar mensagem ${I.seta}</button>
  <p class="form-nota">Ao enviar, abrimos o seu e-mail com a mensagem pronta para ${EMAIL}.</p>
</form>`;
const contato = `
${cabecaInterna('Contato', 'Fale <em>conosco</em>', 'Aqui estão as formas de falar com a VOS. Se preferir, deixe os seus dados no formulário que a nossa equipe entra em contato.', 'hero/o13.webp')}
<section class="sec cinza" style="padding-top:0;padding-bottom:0">
  <div class="cx">
    <div class="contato-grade">
      <a class="ccard rev" href="${TEL_L}"><div class="pilar-ic">${I.tel}</div><small>Telefone</small><b>${TEL}</b><span>Segunda a sexta, horário comercial</span></a>
      <a class="ccard rev d1" href="mailto:${EMAIL}"><div class="pilar-ic">${I.email}</div><small>E-mail</small><b>${EMAIL}</b><span>Respondemos em horário comercial</span></a>
      <a class="ccard rev d2" href="#localizacao"><div class="pilar-ic">${I.pin}</div><small>Endereço</small><b>Rua Palacete das Águias, 578</b><span>Vila Alexandria · São Paulo-SP</span></a>
      <a class="ccard rev d3" href="${YT}" target="_blank" rel="noopener"><div class="pilar-ic">${I.yt}</div><small>YouTube</small><b>VOS Obras e Serviços</b><span>Veja as nossas obras em vídeo</span></a>
    </div>
  </div>
</section>
<section class="sec cinza">
  <div class="cx form-sec">
    <div class="rev">
      <span class="selo">Formulário</span>
      <h2 class="tit">Conte sobre a sua <em>obra</em></h2>
      <p class="lead">Escolha o assunto: VOS Obras e Serviços, VOS Equipamentos e Peças ou Trabalhe conosco. Para currículos, anexe o arquivo no e-mail que vai abrir.</p>
      <ul class="checks az" style="margin-top:28px"><li>Análise técnica feita pela nossa equipe</li><li>Atendimento em todo o Brasil</li><li>Mais de 25 anos em obras especiais</li></ul>
    </div>
    ${formulario('obras')}
  </div>
</section>
${localHtml.replace('class="sec cinza" id="localizacao"', 'class="sec" id="localizacao"')}`;

const PAGINAS = [
  { arq: 'index.html', titulo: 'VOS Obras e Serviços · Impermeabilização e recuperação estrutural', desc: 'Desde 1996: impermeabilização especial, recuperação estrutural, injeções especiais e obras de arte especiais em metrôs, rodovias, ferrovias, barragens e indústrias.', corpo: home },
  { arq: 'empresa.html', titulo: 'Empresa · VOS Obras e Serviços', desc: 'Quem somos, Código de Conduta, Política de QSMS e Programa de Qualidade da VOS Obras e Serviços.', corpo: empresa },
  { arq: 'servicos.html', titulo: 'Serviços · VOS Obras e Serviços', desc: 'Impermeabilização, recuperação e reforço estrutural, injeções especiais e obras de arte especiais.', corpo: servicos },
  { arq: 'obras.html', titulo: 'Obras e clientes · VOS Obras e Serviços', desc: 'Mais de 700 obras entregues em metrôs, pontes, viadutos, túneis, saneamento, edificações e indústrias.', corpo: obras },
  { arq: 'equipamentos.html', titulo: 'VOS Equipamentos e Peças · Bombas de concreto projetado', desc: 'Locação e venda de bombas de concreto projetado, peças de reposição, manutenção, retífica de discos e treinamento.', corpo: equipamentos.replace('FORMULARIO:equip', formulario('equip')) },
  { arq: 'contato.html', titulo: 'Contato · VOS Obras e Serviços', desc: 'Fale com a VOS Obras e Serviços: (11) 5035-5050 · vos@vosobras.com.br · Rua Palacete das Águias, 578, São Paulo-SP.', corpo: contato },
];
for (const p of PAGINAS) fs.writeFileSync(path.join(RAIZ, p.arq), pagina(p));
console.log('páginas:', PAGINAS.map(p => p.arq).join(', '), '| v=' + V);
