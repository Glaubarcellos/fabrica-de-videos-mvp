/* ==========================================================================
   Fábrica de Vídeos — MVP Executivo | js/app.js
   Casca principal, navegação 7 abas (padrão Vídeos & Página Real),
   Landing Page Comercial com mídia real, Preview Interativo do Site SEO
   (Habitese), Tour Guiado (7 passos) e Toasts.
   ========================================================================== */

(function () {
  'use strict';

  window.FabricaMVP = window.FabricaMVP || {};

  // Definição dos 7 capítulos do MVP Executivo
  var TABS = [
    {
      id: 'demo-real',
      num: 1,
      label: 'Vídeos & Página Real',
      tourTitle: '1. Vídeos Reais (Google Flow) & Página do Cliente',
      tourDesc: 'Assista ao vídeo explicativo oficial da Habitese, aos 4 vídeos MP4 reais (Flow + FFmpeg) e navegue pelas 3 visões reais: Comprador, Portal do Corretor e Nossa Operação.'
    },
    {
      id: 'landing',
      num: 2,
      label: 'Landing & Pacotes',
      tourTitle: '2. Landing & Pacotes Comerciais',
      tourDesc: 'Visão de negócio: transforme fotos de imóveis em vídeos, Site SEO e anúncios empacotados com entrada rápida e recorrência mensal.'
    },
    {
      id: 'simulador',
      num: 3,
      label: 'Sistema Ao Vivo',
      tourTitle: '3. Sistema Ao Vivo (Simulador Interativo)',
      tourDesc: 'Teste o fluxo completo no imóvel-piloto da Habitese: agentes em ação, Quality Gate anti-alucinação, player MP4 real 9:16/16:9 e aprovação humana.'
    },
    {
      id: 'agentes',
      num: 4,
      label: 'Agentes & Fluxo',
      tourTitle: '4. Arquitetura de Agentes em 2 Planos',
      tourDesc: 'Entenda como a VPS barata controla a operação e a GPU sob demanda só liga na hora do lote — com plugue trocável via providers.yaml.'
    },
    {
      id: 'operacao',
      num: 5,
      label: 'Operação & Redes',
      tourTitle: '5. Operação Diária & Motor de Redes Próprias',
      tourDesc: 'Veja como 1 pessoa opera 10 vídeos/dia em ~30 minutos e como a mesma máquina abastece nossas 4 marcas próprias com placar de 48h.'
    },
    {
      id: 'ferramentas',
      num: 6,
      label: 'Grátis vs. Pago',
      tourTitle: '6. Matriz de Ferramentas (Grátis, Pagas e Vetadas)',
      tourDesc: 'Transparência total da Fase 0: 100% open source comercial onde é possível, apenas 4 custos sob demanda e veto a ferramentas arriscadas.'
    },
    {
      id: 'escala',
      num: 7,
      label: 'Escala & Lucro',
      tourTitle: '7. Roadmap de Escala & Calculadora Financeira',
      tourDesc: 'Explore os 4 estágios de crescimento e mova os sliders da calculadora para simular faturamento, MRR, custos de GPU e margem líquida.'
    }
  ];

  // Fallbacks defensivos caso algum dado de js/data.js tenha formato distinto
  var FALLBACK_META = {
    projectName: 'Fábrica de Vídeos',
    partnerBrand: 'Habitese',
    updatedAt: '01/12/2026',
    exchangeRateUsdBrl: 5.58,
    gpuMonthlyBudgetBrl: 500,
    actionCapBrl: 25,
    targetDailyVideos: 10,
    rigorNotice: 'Tarifas, licenças e versões foram confirmadas em páginas oficiais em 01/12/2026. Tempos de GPU, custos por vídeo e receitas na calculadora são projeções editáveis (medição real na Fase 1).'
  };

  var FALLBACK_PACKAGES = [
    {
      id: 'essencial',
      name: 'Pacote Essencial — Vídeo Tour',
      badge: 'Entrada Rápida',
      highlight: false,
      suggestedPriceBrl: 350,
      monthlyFeeBrl: 0,
      estimatedGpuCostBrl: 0.9,
      whenMoneyEnters: 'Na entrega (por imóvel ou pacote de 5–10 imóveis)',
      modules: ['M6', 'M3', 'M2', 'M5'],
      deliverables: [
        'Vídeo Tour cinematográfico a partir das fotos reais do imóvel (9:16 + 16:9)',
        'Narração natural PT-BR + legenda sincronizada + música de fundo',
        'Quality Gate anti-alucinação (DINOv2 + LPIPS + SSIM) para preservar arquitetura real',
        'Roteiro e 3 legendas prontas para Instagram, TikTok e YouTube Shorts'
      ]
    },
    {
      id: 'pro',
      name: 'Pacote Pro — Tour + Avatar + Site SEO',
      badge: 'Mais Vendido',
      highlight: true,
      suggestedPriceBrl: 1200,
      monthlyFeeBrl: 297,
      estimatedGpuCostBrl: 2.2,
      whenMoneyEnters: 'Na entrega + mensalidade recorrente do site SEO',
      modules: ['M6', 'M3', 'M2', 'M1', 'M5', 'M9'],
      deliverables: [
        'Tudo do Pacote Essencial + Avatar apresentador (tela cheia ou PiP) com autorização registrada',
        'Site SEO do Corretor/Imobiliária gerado em Astro (hospedagem R$ 0/mês na Cloudflare Pages)',
        'Página otimizada por imóvel com Schema RealEstateListing, Sitemap e botão WhatsApp',
        'Painel de aprovação humana antes de publicar qualquer peça'
      ]
    },
    {
      id: 'completo',
      name: 'Pacote Completo — Máquina de Leads',
      badge: 'Recorrência Máxima',
      highlight: false,
      suggestedPriceBrl: 1800,
      monthlyFeeBrl: 597,
      estimatedGpuCostBrl: 2.5,
      whenMoneyEnters: 'Na entrega + mensalidade (site + redes + gestão de anúncios)',
      modules: ['M6', 'M3', 'M2', 'M1', 'M5', 'M9', 'M8', 'ADS'],
      deliverables: [
        'Tudo do Pacote Pro + agendamento multi-rede com APIs oficiais e selos obrigatórios de IA',
        'Rascunhos prontos de Meta Ads (HOUSING + PAUSED) e Google Ads (PAUSED)',
        'Placar automático de 48h para repostar e impulsionar apenas criativos já validados',
        'Aprovação humana obrigatória antes de gastar R$ 1 em mídia paga'
      ]
    }
  ];

  var FALLBACK_PROPERTY = {
    title: 'Apartamento Alto Padrão nos Jardins — 148 m²',
    shortTitle: 'Apartamento Jardins 148m²',
    brand: 'Habitese',
    neighborhood: 'Jardins, São Paulo — SP',
    priceBrl: 1890000,
    priceFormatted: 'R$ 1.890.000',
    suites: 3,
    areaM2: 148,
    parkingSpots: 2,
    seoPath: '/imoveis/jardins-apartamento-3-suites-148m2',
    seoUrl: 'habitese.com.br/imoveis/jardins-apartamento-3-suites-148m2',
    whatsappMessage: 'Olá! Vi o vídeo tour do Apartamento nos Jardins (148m², 3 suítes) no site da Habitese e gostaria de agendar uma visita.',
    scenes: [
      {
        name: 'Living Integrado com Varanda Gourmet',
        camera: 'Travelling suave + zoom lento',
        caption: 'Living amplo com luz natural o dia inteiro e integração total à varanda gourmet.'
      },
      {
        name: 'Cozinha Planejada em Quartzo',
        camera: 'Panorâmica horizontal estável',
        caption: 'Cozinha entregue com marcenaria sob medida e ilha central funcional.'
      },
      {
        name: 'Suíte Master com Closet',
        camera: 'Aproximação cinematográfica',
        caption: 'Três suítes amplas com isolamento acústico e vista livre para o verde dos Jardins.'
      },
      {
        name: 'Fachada & Lazer Completo',
        camera: 'Plano aberto estável',
        caption: 'A poucos passos da Oscar Freire. Clique no WhatsApp e agende sua visita com a Habitese.'
      }
    ]
  };

  // Estado interno da aplicação
  var appState = {
    activeTab: 'demo-real',
    navOptions: {},
    tourActive: false,
    inlineTourTimer: null,
    inlineSceneIdx: 0,
    inlinePlaying: false,
    modalTourTimer: null,
    modalSceneIdx: 0,
    modalPlaying: false,
    modalInspectorTab: null
  };

  // Mídia real (Google Flow + fotos fotorrealistas) usada na Landing e no Modal SEO
  var REAL_MEDIA_ITEMS = [
    {
      id: 'video',
      kind: 'video',
      label: 'Vídeo Tour (Flow)',
      src: 'assets/videos/casa-tour-flow.mp4',
      thumb: 'assets/images/casa-1-fachada.jpg',
      badge: '▶ MP4 Real'
    },
    {
      id: 'fachada',
      kind: 'image',
      label: 'Fachada & Piscina',
      src: 'assets/images/casa-1-fachada.jpg',
      thumb: 'assets/images/casa-1-fachada.jpg',
      badge: 'Foto Real'
    },
    {
      id: 'living',
      kind: 'image',
      label: 'Living & Cozinha',
      src: 'assets/images/casa-2-living.jpg',
      thumb: 'assets/images/casa-2-living.jpg',
      badge: 'Foto Real'
    },
    {
      id: 'loteamento',
      kind: 'image',
      label: 'Condomínio Pronto',
      src: 'assets/images/loteamento-3-pronto.jpg',
      thumb: 'assets/images/loteamento-3-pronto.jpg',
      badge: 'Foto Real'
    }
  ];

  // Helpers seguros
  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatBRL(num, decimals) {
    var n = Number(num);
    if (!isFinite(n)) return 'R$ 0';
    var digits = typeof decimals === 'number' ? decimals : (n % 1 === 0 ? 0 : 2);
    return 'R$ ' + n.toLocaleString('pt-BR', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  }

  function getData() {
    return (window.FabricaMVP && window.FabricaMVP.DATA) || {};
  }

  function getMeta() {
    var d = getData();
    return Object.assign({}, FALLBACK_META, d.meta || {});
  }

  function getPackages() {
    var d = getData();
    if (Array.isArray(d.packages) && d.packages.length > 0) {
      return d.packages;
    }
    return FALLBACK_PACKAGES;
  }

  function getSampleProperty(override) {
    var d = getData();
    var raw = Object.assign({}, FALLBACK_PROPERTY, d.sampleProperty || {}, override || {});
    var priceNum = raw.priceBrl || 1890000;
    raw.priceFormatted = raw.priceFormatted || raw.price || (typeof priceNum === 'number' ? formatBRL(priceNum, 0) : String(priceNum));
    raw.title = raw.title || raw.name || FALLBACK_PROPERTY.title;
    raw.neighborhood = raw.neighborhood || raw.location || FALLBACK_PROPERTY.neighborhood;
    raw.seoPath = raw.seoPath || raw.seoSlug || raw.slug || FALLBACK_PROPERTY.seoPath;
    if (raw.seoPath && raw.seoPath.charAt(0) !== '/') {
      raw.seoPath = '/' + raw.seoPath;
    }
    var rawUrl = raw.seoUrl || ('habitese.com.br' + raw.seoPath);
    raw.seoDisplayUrl = String(rawUrl).replace(/^https?:\/\//i, '');
    raw.seoFullUrl = 'https://' + raw.seoDisplayUrl;
    raw.whatsappMessage = raw.whatsappPrefillMessage || raw.whatsappMessage || FALLBACK_PROPERTY.whatsappMessage;
    raw.suites = raw.suites || 3;
    raw.areaM2 = raw.areaM2 || raw.area || 148;
    raw.parkingSpots = raw.parkingSpots || raw.vagas || raw.parking || 2;
    raw.scenes = Array.isArray(raw.scenes) && raw.scenes.length > 0 ? raw.scenes : FALLBACK_PROPERTY.scenes;
    return raw;
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || 'Copiado para a área de transferência.', 'success');
      }).catch(function () {
        showToast(successMsg || 'Ação registrada.', 'info');
      });
    } else {
      showToast(successMsg || 'Conteúdo pronto para colar.', 'info');
    }
  }

  // =========================================================================
  // 1. Toast System: window.FabricaMVP.showToast(msg, type)
  // =========================================================================

  function showToast(msg, type) {
    var container = document.getElementById('toast-container');
    if (!container) return;

    var normType = String(type || 'info').toLowerCase();
    if (normType === 'danger') normType = 'error';
    if (normType === 'amber' || normType === 'warn') normType = 'warning';
    if (normType === 'green') normType = 'success';
    if (['success', 'info', 'warning', 'error'].indexOf(normType) === -1) {
      normType = 'info';
    }

    var icons = {
      success: '✓',
      info: '✦',
      warning: '⚠',
      error: '✕'
    };

    // Mantém no máximo 4 toasts simultâneos
    while (container.children.length >= 4) {
      container.removeChild(container.firstChild);
    }

    var el = document.createElement('div');
    el.className = 'toast toast-' + normType;
    el.setAttribute('role', 'status');
    el.innerHTML =
      '<span class="toast-icon" aria-hidden="true">' + icons[normType] + '</span>' +
      '<span>' + escapeHtml(msg) + '</span>';

    var dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      el.classList.add('toast-exit');
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 220);
    }

    el.addEventListener('click', dismiss);
    container.appendChild(el);
    setTimeout(dismiss, 4000);
  }

  // =========================================================================
  // 2. Renderização da Aba 2 — Landing Page Comercial & Pacotes
  // =========================================================================

  function pauseVideosIn(el) {
    if (!el || !el.querySelectorAll) return;
    var vids = el.querySelectorAll('video');
    for (var i = 0; i < vids.length; i++) {
      try {
        if (typeof vids[i].pause === 'function') vids[i].pause();
      } catch (e) { /* ignora em ambientes sem player nativo */ }
    }
  }

  function stopInlineSeoTour() {
    if (appState.inlineTourTimer) {
      clearInterval(appState.inlineTourTimer);
      appState.inlineTourTimer = null;
    }
    appState.inlinePlaying = false;
    pauseVideosIn(document.getElementById('tab-root'));
  }

  function buildRealMediaStageHtml(prefix, activeId) {
    var selected = REAL_MEDIA_ITEMS[0];
    for (var i = 0; i < REAL_MEDIA_ITEMS.length; i++) {
      if (REAL_MEDIA_ITEMS[i].id === activeId) {
        selected = REAL_MEDIA_ITEMS[i];
        break;
      }
    }
    if (selected.kind === 'video') {
      return (
        '<video id="' + prefix + '-video-el" class="seo-real-video" controls playsinline preload="metadata" poster="' + escapeHtml(selected.thumb) + '">' +
          '<source src="' + escapeHtml(selected.src) + '" type="video/mp4">' +
          'Seu navegador não suporta reprodução de vídeo MP4.' +
        '</video>'
      );
    }
    return (
      '<img src="' + escapeHtml(selected.src) + '" alt="' + escapeHtml(selected.label) + '" class="real-photo-stage">'
    );
  }

  function buildRealMediaThumbsHtml(prefix, activeId) {
    return (
      '<div class="real-thumb-strip-4">' +
        REAL_MEDIA_ITEMS.map(function (item) {
          var isAct = item.id === activeId;
          return (
            '<button type="button" class="real-thumb-btn' + (isAct ? ' active' : '') + '" data-' + prefix + '-media="' + escapeHtml(item.id) + '">' +
              '<img src="' + escapeHtml(item.thumb) + '" alt="' + escapeHtml(item.label) + '" loading="lazy">' +
              (item.kind === 'video' ? '<span class="real-thumb-play-badge">▶ MP4</span>' : '') +
              '<span class="real-thumb-label">' + escapeHtml(item.label) + '</span>' +
            '</button>'
          );
        }).join('') +
      '</div>'
    );
  }

  function bindRealMediaSwitcher(rootEl, prefix) {
    if (!rootEl) return;
    var stage = rootEl.querySelector('#' + prefix + '-stage');
    var btns = rootEl.querySelectorAll('[data-' + prefix + '-media]');
    if (!stage || !btns.length) return;

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var mediaId = this.getAttribute('data-' + prefix + '-media');
        pauseVideosIn(stage);
        stage.innerHTML = buildRealMediaStageHtml(prefix, mediaId);
        for (var j = 0; j < btns.length; j++) {
          btns[j].classList.toggle('active', btns[j] === this);
        }
      });
    }
  }

  function renderLandingView(container) {
    stopInlineSeoTour();

    var meta = getMeta();
    var packages = getPackages();
    var prop = getSampleProperty();
    var firstScene = prop.scenes[0] || FALLBACK_PROPERTY.scenes[0];

    var kpisHtml =
      '<div class="grid-4 kpi-strip">' +
        '<div class="stat-box accent-amber">' +
          '<span class="stat-label">Orçamento Teto GPU</span>' +
          '<span class="stat-value">' + formatBRL(meta.gpuMonthlyBudgetBrl, 0) + '/mês</span>' +
          '<span class="stat-sub">Disjuntor automático em 80% e 95% · Escala a zero</span>' +
        '</div>' +
        '<div class="stat-box accent-indigo">' +
          '<span class="stat-label">Meta Inicial de Produção</span>' +
          '<span class="stat-value">' + escapeHtml(meta.targetDailyVideos) + ' vídeos/dia</span>' +
          '<span class="stat-sub">1 operador em ~30 min/dia usando lote diário</span>' +
        '</div>' +
        '<div class="stat-box accent-green">' +
          '<span class="stat-label">Hospedagem Site SEO</span>' +
          '<span class="stat-value">R$ 0/mês</span>' +
          '<span class="stat-sub">Astro + Cloudflare Pages com margem quase 100%</span>' +
        '</div>' +
        '<div class="stat-box accent-green">' +
          '<span class="stat-label">Segurança &amp; Compliance</span>' +
          '<span class="stat-value">100% Oficial</span>' +
          '<span class="stat-sub">APIs oficiais + Aprovação Humana + Ads PAUSED</span>' +
        '</div>' +
      '</div>';

    var packagesHtml = packages.map(function (pkg, idx) {
      var pkgId = pkg.id || ['essencial', 'pro', 'completo'][idx] || ('pkg-' + idx);
      var pkgName = pkg.name || pkg.title || 'Pacote Comercial';
      var badge = pkg.badge || (pkg.highlight ? 'Mais Vendido' : 'Pacote');
      var price = pkg.suggestedPriceBrl !== undefined ? pkg.suggestedPriceBrl : (pkg.priceBrl || 0);
      var monthly = pkg.monthlyFeeBrl !== undefined ? pkg.monthlyFeeBrl : (pkg.monthlyBrl || 0);
      var gpuEst = pkg.estimatedGpuCostBrl !== undefined ? pkg.estimatedGpuCostBrl : (pkg.gpuCostBrl || 1.5);
      var whenMoney = pkg.whenMoneyEnters || 'Na entrega do pacote';
      var modules = Array.isArray(pkg.modules) ? pkg.modules : [];
      var deliverables = Array.isArray(pkg.deliverables) ? pkg.deliverables : [];

      var cardClass = pkg.highlight ? 'card-highlight pkg-card' : 'card pkg-card';
      var badgeClass = pkg.highlight ? 'badge-green' : (idx === 2 ? 'badge-indigo' : 'badge-amber');
      var btnClass = pkg.highlight ? 'btn-success' : (idx === 2 ? 'btn-primary' : 'btn-secondary');

      return (
        '<article class="' + cardClass + '">' +
          '<div class="pkg-top">' +
            '<div>' +
              '<h3 class="pkg-name">' + escapeHtml(pkgName) + '</h3>' +
            '</div>' +
            '<span class="badge ' + badgeClass + '">' + escapeHtml(badge) + '</span>' +
          '</div>' +

          '<div class="pkg-price-box">' +
            '<div class="pkg-price-main">' +
              '<span class="pkg-price-value">' + formatBRL(price, 0) + '</span>' +
              '<span class="pkg-price-unit">entrega sugerida (editável)</span>' +
            '</div>' +
            (monthly > 0
              ? '<div class="pkg-mrr">+ ' + formatBRL(monthly, 0) + '/mês de recorrência (MRR)</div>'
              : '<div class="pkg-mrr" style="color:var(--text-muted);font-weight:500;">Sem mensalidade · Porta de entrada rápida</div>'
            ) +
            '<div class="pkg-gpu-est">⚡ Custo GPU estimado*: ~' + formatBRL(gpuEst, 2) + ' por imóvel</div>' +
          '</div>' +

          '<div class="pkg-cashflow">' +
            '<strong>Quando o dinheiro entra</strong>' +
            escapeHtml(whenMoney) +
          '</div>' +

          (modules.length > 0
            ? '<div class="pkg-modules">' +
                modules.map(function (m) {
                  return '<span class="badge badge-indigo">' + escapeHtml(m) + '</span>';
                }).join('') +
              '</div>'
            : ''
          ) +

          '<ul class="pkg-deliverables">' +
            deliverables.map(function (item) {
              return '<li>' + escapeHtml(item) + '</li>';
            }).join('') +
          '</ul>' +

          '<div class="pkg-footer">' +
            '<button type="button" class="btn ' + btnClass + ' js-sim-pkg" data-pkg="' + escapeHtml(pkgId) + '">' +
              'Simular este Pacote →' +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    container.innerHTML =
      // HERO EXECUTIVO
      '<section class="hero-shell">' +
        '<div class="hero-grid">' +
          '<div>' +
            '<div class="hero-eyebrow">' +
              '<span class="badge badge-green">Piloto Comercial · ' + escapeHtml(meta.partnerBrand) + '</span>' +
              '<span class="badge badge-indigo">Fase 0 Auditada · ' + escapeHtml(meta.updatedAt) + '</span>' +
            '</div>' +
            '<h1 class="hero-title">' +
              'Transformamos fotos de imóveis em <span class="gradient-text">Vídeos Tour, Avatar, Site SEO e Anúncios</span> prontos para vender.' +
            '</h1>' +
            '<p class="hero-lead">' +
              'Uma fábrica automatizada em 2 planos (VPS barata + GPU sob demanda) que entrega pacotes de alto valor para imobiliárias e corretores — com margem de escala, <strong>hospedagem SEO a R$ 0/mês</strong> e aprovação humana em cada publicação.' +
            '</p>' +
            '<div class="hero-ctas">' +
              '<button type="button" class="btn btn-success btn-lg" id="hero-cta-real">' +
                '🎬 Ver Todos os Vídeos Reais &amp; Página do Cliente' +
              '</button>' +
              '<button type="button" class="btn btn-primary btn-lg" id="hero-cta-sim">' +
                '▶ Testar o Sistema Agora' +
              '</button>' +
              '<button type="button" class="btn btn-secondary btn-lg" id="hero-cta-seo">' +
                '🌐 Preview do Site SEO (Habitese)' +
              '</button>' +
            '</div>' +
            '<div class="hero-trust-row">' +
              '<span class="hero-trust-item"><span class="check">✓</span> Vídeos MP4 reais gerados no Google Flow</span>' +
              '<span class="hero-trust-item"><span class="check">✓</span> Quality Gate anti-alucinação em imóveis</span>' +
              '<span class="hero-trust-item"><span class="check">✓</span> Meta/Google Ads sempre em PAUSED</span>' +
            '</div>' +
          '</div>' +

          '<div class="hero-media-card">' +
            '<div class="real-media-topbar">' +
              '<strong style="font-size:0.9rem;">🎬 Vídeo Explicativo Real — Habitese</strong>' +
              '<span class="badge badge-green">Google Flow · PT-BR</span>' +
            '</div>' +
            '<div class="real-video-frame">' +
              '<video class="real-video-el" controls playsinline preload="metadata" poster="assets/images/casa-1-fachada.jpg">' +
                '<source src="assets/videos/habitese-explicativo.mp4" type="video/mp4">' +
                'Seu navegador não suporta reprodução de vídeo MP4.' +
              '</video>' +
            '</div>' +
            '<div class="real-thumb-strip">' +
              '<button type="button" class="real-thumb-btn js-go-demo-real" title="Abrir galeria e página real do cliente">' +
                '<img src="assets/images/casa-1-fachada.jpg" alt="Fachada e piscina real" loading="lazy">' +
                '<span class="real-thumb-label">Fachada &amp; Piscina</span>' +
              '</button>' +
              '<button type="button" class="real-thumb-btn js-go-demo-real" title="Abrir galeria e página real do cliente">' +
                '<img src="assets/images/casa-2-living.jpg" alt="Living e cozinha gourmet real" loading="lazy">' +
                '<span class="real-thumb-label">Living &amp; Cozinha</span>' +
              '</button>' +
              '<button type="button" class="real-thumb-btn js-go-demo-real" title="Abrir galeria e página real do cliente">' +
                '<img src="assets/images/loteamento-3-pronto.jpg" alt="Condomínio pronto real" loading="lazy">' +
                '<span class="real-thumb-label">Loteamento Pronto</span>' +
              '</button>' +
            '</div>' +
            '<div class="hero-mini-steps">' +
              '<div class="hero-mini-step"><span class="flow-step-icon indigo">1</span><div><strong>Fotos + Ficha</strong><span>Sem edição manual</span></div></div>' +
              '<div class="hero-mini-step"><span class="flow-step-icon indigo">2</span><div><strong>Flow/GPU + QG</strong><span>Zero distorção</span></div></div>' +
              '<div class="hero-mini-step"><span class="flow-step-icon green">3</span><div><strong>Site SEO Astro</strong><span>R$ 0/mês infra</span></div></div>' +
              '<div class="hero-mini-step"><span class="flow-step-icon amber">4</span><div><strong>Social + Ads</strong><span>Aprovação humana</span></div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      // 4 NÚMEROS-CHAVE
      kpisHtml +

      // 3 PACOTES COMERCIAIS
      '<section class="section-block">' +
        '<div class="section-header">' +
          '<div>' +
            '<span class="section-kicker">Modelo Comercial · Caixa Rápido + Recorrência</span>' +
            '<h2>3 Pacotes Prontos para Vender a Imobiliárias e Corretores</h2>' +
            '<p>Começamos validando com a <strong>Habitese</strong> no mercado imobiliário (ticket alto e dor clara) e depois replicamos o mesmo motor para escala de agência e nossas redes próprias.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-go-calc">Abrir Calculadora de Lucro →</button>' +
        '</div>' +
        '<div class="grid-3">' + packagesHtml + '</div>' +
        '<p style="margin-top:12px;font-size:0.79rem;color:var(--text-muted);">* Custos de GPU por imóvel são estimativas de planejamento da Fase 0 com base nas tarifas oficiais de 01/12/2026; a medição real de segundos de GPU ocorre na Fase 1.</p>' +
      '</section>' +

      // PREVIEW DA LANDING PAGE & SITE SEO ENTREGUE AO CORRETOR
      '<section class="section-block">' +
        '<div class="section-header">' +
          '<div>' +
            '<span class="section-kicker">Entregável de Recorrência · Módulo M9 (Astro + Cloudflare Pages)</span>' +
            '<h2>Como será a Landing Page &amp; Site SEO entregue ao Corretor</h2>' +
            '<p>Cada imóvel processado pela Fábrica ganha automaticamente uma página ultra-rápida otimizada para Google, com vídeo tour embutido e botão WhatsApp — a custo de hospedagem <strong>R$ 0/mês</strong>.</p>' +
          '</div>' +
          '<button type="button" class="btn btn-primary" id="btn-open-seo-full">⛶ Abrir Preview em Tela Cheia</button>' +
        '</div>' +

        '<div class="seo-browser">' +
          '<div class="browser-chrome">' +
            '<div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>' +
            '<div class="browser-url">' +
              '<span style="color:var(--emerald-bright);">🔒</span>' +
              '<span class="browser-url-text">' + escapeHtml(prop.seoDisplayUrl) + '</span>' +
            '</div>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="btn-inline-open-modal">Inspecionar SEO &amp; Tela Cheia</button>' +
          '</div>' +

          '<div class="seo-badges-strip">' +
            '<span class="badge badge-green">⚡ Core Web Vitals 99/100</span>' +
            '<span class="badge badge-indigo">{ } Schema RealEstateListing</span>' +
            '<span class="badge badge-green">🗺 Sitemap automático</span>' +
            '<span class="badge badge-indigo">🔗 Open Graph (WhatsApp/Instagram)</span>' +
            '<span class="badge badge-amber">☁ Cloudflare Pages · R$ 0/mês</span>' +
          '</div>' +

          '<div class="habitese-site-body">' +
            '<div class="habitese-nav">' +
              '<div class="habitese-logo">' +
                '<span class="habitese-logo-mark">H</span>' +
                '<span>HABITESE <span style="font-weight:500;color:var(--text-muted);font-size:0.78rem;letter-spacing:0;">IMÓVEIS SELECIONADOS</span></span>' +
              '</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
                '<span class="badge badge-green">Página gerada automaticamente pelo M9</span>' +
              '</div>' +
            '</div>' +

            '<div class="habitese-listing-grid">' +
              // Player embutido real (MP4 Google Flow) + Galeria de Fotos Reais
              '<div>' +
                '<div class="real-video-frame" id="inline-seo-stage">' +
                  buildRealMediaStageHtml('inline-seo', 'video') +
                '</div>' +
                buildRealMediaThumbsHtml('inline-seo', 'video') +
              '</div>' +

              // Card de detalhes + WhatsApp
              '<div class="card" style="background:rgba(15,23,42,0.88);padding:18px;">' +
                '<span class="badge badge-green" style="margin-bottom:8px;">Disponível · Exclusividade Habitese</span>' +
                '<h3 style="font-size:1.15rem;margin-bottom:4px;">' + escapeHtml(prop.title) + '</h3>' +
                '<p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:10px;">📍 ' + escapeHtml(prop.neighborhood) + '</p>' +
                '<div class="habitese-price">' + escapeHtml(prop.priceFormatted) + '</div>' +

                '<div class="habitese-specs">' +
                  '<div class="habitese-spec-pill"><strong>' + escapeHtml(prop.suites) + '</strong><span>Suítes</span></div>' +
                  '<div class="habitese-spec-pill"><strong>' + escapeHtml(prop.areaM2) + ' m²</strong><span>Área útil</span></div>' +
                  '<div class="habitese-spec-pill"><strong>' + escapeHtml(prop.parkingSpots) + '</strong><span>Vagas</span></div>' +
                '</div>' +

                '<div style="display:flex;flex-direction:column;gap:9px;margin-top:14px;">' +
                  '<button type="button" class="btn whatsapp-btn" id="btn-inline-whatsapp">' +
                    '💬 Falar no WhatsApp com a Habitese' +
                  '</button>' +
                  '<button type="button" class="btn btn-secondary btn-sm" id="btn-inline-modal-2">' +
                    'Ver Site Completo + Schema JSON-LD' +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    // Bind eventos da Landing Page
    var heroRealBtn = document.getElementById('hero-cta-real');
    if (heroRealBtn) {
      heroRealBtn.addEventListener('click', function () {
        navigate('demo-real');
      });
    }

    var goDemoRealBtns = container.querySelectorAll('.js-go-demo-real');
    for (var g = 0; g < goDemoRealBtns.length; g++) {
      goDemoRealBtns[g].addEventListener('click', function () {
        navigate('demo-real');
      });
    }

    var heroSimBtn = document.getElementById('hero-cta-sim');
    if (heroSimBtn) {
      heroSimBtn.addEventListener('click', function () {
        navigate('simulador', { presetPackage: 'pro' });
      });
    }

    var heroSeoBtn = document.getElementById('hero-cta-seo');
    if (heroSeoBtn) {
      heroSeoBtn.addEventListener('click', function () {
        openSeoPreviewModal();
      });
    }

    var goCalcBtn = document.getElementById('btn-go-calc');
    if (goCalcBtn) {
      goCalcBtn.addEventListener('click', function () {
        navigate('escala', { scrollToCalculator: true });
      });
    }

    var simPkgBtns = container.querySelectorAll('.js-sim-pkg');
    for (var i = 0; i < simPkgBtns.length; i++) {
      simPkgBtns[i].addEventListener('click', function () {
        var pkgId = this.getAttribute('data-pkg');
        showToast('Pacote "' + pkgId.toUpperCase() + '" pré-selecionado no simulador ao vivo.', 'info');
        navigate('simulador', { presetPackage: pkgId });
      });
    }

    var openModalIds = ['btn-open-seo-full', 'btn-inline-open-modal', 'btn-inline-modal-2'];
    openModalIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function () { openSeoPreviewModal(); });
    });

    var inlineWaBtn = document.getElementById('btn-inline-whatsapp');
    if (inlineWaBtn) {
      inlineWaBtn.addEventListener('click', function () {
        showToast('WhatsApp pré-preenchido: "' + prop.whatsappMessage + '"', 'success');
      });
    }

    // Troca entre Vídeo Tour MP4 real e 3 fotos reais no preview inline da Landing
    bindRealMediaSwitcher(container, 'inline-seo');
  }

  // =========================================================================
  // 3. Modal Tela Cheia do Site SEO (Habitese): openSeoPreviewModal()
  // =========================================================================

  function closeSeoPreviewModal() {
    if (appState.modalTourTimer) {
      clearInterval(appState.modalTourTimer);
      appState.modalTourTimer = null;
    }
    appState.modalPlaying = false;
    appState.modalInspectorTab = null;

    var root = document.getElementById('seo-modal-root');
    if (root) {
      pauseVideosIn(root);
      root.innerHTML = '';
    }
    document.body.style.overflow = '';
  }

  function openSeoPreviewModal(propertyOverride) {
    closeSeoPreviewModal();
    var prop = getSampleProperty(propertyOverride);
    var root = document.getElementById('seo-modal-root');
    if (!root) return;

    var firstScene = prop.scenes[0] || FALLBACK_PROPERTY.scenes[0];

    var schemaJson = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'RealEstateListing',
      name: prop.title,
      url: prop.seoFullUrl,
      offers: {
        '@type': 'Offer',
        price: prop.priceBrl || 1890000,
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock'
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'São Paulo',
        addressRegion: 'SP',
        addressCountry: 'BR'
      },
      floorSize: {
        '@type': 'QuantitativeValue',
        value: prop.areaM2,
        unitCode: 'MTK'
      },
      numberOfRooms: prop.suites
    }, null, 2);

    var ogTags = [
      '<meta property="og:type" content="website" />',
      '<meta property="og:title" content="' + prop.title + ' | Habitese" />',
      '<meta property="og:description" content="' + prop.suites + ' suítes · ' + prop.areaM2 + 'm² · ' + prop.priceFormatted + ' em ' + prop.neighborhood + '. Assista ao vídeo tour completo." />',
      '<meta property="og:url" content="' + prop.seoFullUrl + '" />',
      '<meta property="og:image" content="https://cdn.habitese.com.br/imoveis/jardins-148m2-og.jpg" />'
    ].join('\n');

    var sitemapSnippet = [
      '<url>',
      '  <loc>' + prop.seoFullUrl + '</loc>',
      '  <lastmod>2026-12-01</lastmod>',
      '  <changefreq>weekly</changefreq>',
      '  <priority>0.9</priority>',
      '</url>'
    ].join('\n');

    root.innerHTML =
      '<div class="modal-backdrop" id="seo-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="seo-modal-title">' +
        '<div class="modal-panel">' +
          '<div class="modal-header-bar">' +
            '<div>' +
              '<span class="badge badge-green" style="margin-bottom:4px;">Preview Realista · Site SEO Astro (M9)</span>' +
              '<h3 id="seo-modal-title" style="margin:0;font-size:1.05rem;">Site SEO Entregue ao Corretor — Habitese</h3>' +
            '</div>' +
            '<div style="display:flex;gap:8px;align-items:center;">' +
              '<button type="button" class="btn btn-secondary btn-sm" id="modal-copy-url">Copiar URL SEO</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" id="modal-close-btn" aria-label="Fechar preview">✕ Fechar</button>' +
            '</div>' +
          '</div>' +

          '<div class="modal-body-pad">' +
            '<div class="seo-browser">' +
              '<div class="browser-chrome">' +
                '<div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>' +
                '<div class="browser-url">' +
                  '<span style="color:var(--emerald-bright);">🔒</span>' +
                  '<span class="browser-url-text">' + escapeHtml(prop.seoDisplayUrl) + '</span>' +
                '</div>' +
                '<span class="badge badge-green">HTML Estático · 0ms cold start</span>' +
              '</div>' +

              '<div class="seo-badges-strip">' +
                '<button type="button" class="pill-btn active js-seo-inspect" data-inspect="vitals">⚡ Core Web Vitals 99/100</button>' +
                '<button type="button" class="pill-btn js-seo-inspect" data-inspect="schema">{ } Schema RealEstateListing</button>' +
                '<button type="button" class="pill-btn js-seo-inspect" data-inspect="sitemap">🗺 Sitemap automático</button>' +
                '<button type="button" class="pill-btn js-seo-inspect" data-inspect="og">🔗 Open Graph</button>' +
              '</div>' +

              '<div class="habitese-site-body">' +
                '<div class="habitese-nav">' +
                  '<div class="habitese-logo">' +
                    '<span class="habitese-logo-mark">H</span>' +
                    '<span>HABITESE <span style="font-weight:500;color:var(--text-muted);font-size:0.78rem;letter-spacing:0;">ALTO PADRÃO · SP</span></span>' +
                  '</div>' +
                  '<div style="display:flex;gap:14px;font-size:0.82rem;color:var(--text-muted);flex-wrap:wrap;">' +
                    '<span>Imóveis</span><span>Bairros</span><span>Vídeo Tours</span>' +
                    '<strong style="color:var(--emerald-bright);">CRECI-SP Verificado</strong>' +
                  '</div>' +
                '</div>' +

                '<div class="habitese-listing-grid">' +
                  // Esquerda: Player MP4 Real + Galeria de Fotos Reais + Inspetor Técnico
                  '<div>' +
                    '<div class="real-video-frame" id="modal-seo-stage">' +
                      buildRealMediaStageHtml('modal-seo', 'video') +
                    '</div>' +
                    buildRealMediaThumbsHtml('modal-seo', 'video') +

                    '<div class="seo-inspector-box" id="modal-seo-inspector">' +
                      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">' +
                        '<strong style="font-size:0.86rem;color:var(--emerald-bright);">⚡ Performance Astro + Cloudflare Pages</strong>' +
                        '<span class="badge badge-green">Hospedagem R$ 0/mês</span>' +
                      '</div>' +
                      '<p style="font-size:0.83rem;margin:0;">Site 100% estático compilado sob demanda quando um novo imóvel entra na fábrica. Carregamento instantâneo no 4G do comprador (LCP &lt; 0.8s), indexação automática no Google e zero custo de servidor mesmo com 100 corretores clientes.</p>' +
                    '</div>' +
                  '</div>' +

                  // Direita: Card de Conversão do Corretor
                  '<div class="card" style="background:rgba(15,23,42,0.92);padding:20px;">' +
                    '<span class="badge badge-green" style="margin-bottom:8px;">Tour Verificado · Sem Distorção</span>' +
                    '<h3 style="font-size:1.25rem;margin-bottom:4px;">' + escapeHtml(prop.title) + '</h3>' +
                    '<p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:12px;">📍 ' + escapeHtml(prop.neighborhood) + '</p>' +
                    '<div class="habitese-price">' + escapeHtml(prop.priceFormatted) + '</div>' +

                    '<div class="habitese-specs">' +
                      '<div class="habitese-spec-pill"><strong>' + escapeHtml(prop.suites) + '</strong><span>Suítes</span></div>' +
                      '<div class="habitese-spec-pill"><strong>' + escapeHtml(prop.areaM2) + ' m²</strong><span>Área útil</span></div>' +
                      '<div class="habitese-spec-pill"><strong>' + escapeHtml(prop.parkingSpots) + '</strong><span>Vagas</span></div>' +
                    '</div>' +

                    '<ul class="pkg-deliverables" style="margin:14px 0 18px;">' +
                      '<li>Vídeo Tour embutido direto do Cloudflare R2 (egress R$ 0)</li>' +
                      '<li>Lead chega no WhatsApp com nome do imóvel + origem (UTM/PostHog)</li>' +
                      '<li>Atualização automática de sitemap.xml e dados estruturados</li>' +
                    '</ul>' +

                    '<div style="display:flex;flex-direction:column;gap:10px;">' +
                      '<button type="button" class="btn whatsapp-btn btn-lg" id="modal-whatsapp-btn" style="width:100%;">' +
                        '💬 Agendar Visita pelo WhatsApp' +
                      '</button>' +
                      '<button type="button" class="btn btn-primary btn-sm" id="modal-go-sim-btn" style="width:100%;">' +
                        'Rodar este imóvel no Simulador Ao Vivo →' +
                      '</button>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.style.overflow = 'hidden';

    // Liga a troca entre Vídeo Tour MP4 real e 3 fotos reais no modal
    bindRealMediaSwitcher(root, 'modal-seo');

    // Inspetor interativo dos selos de SEO
    var inspectBtns = root.querySelectorAll('.js-seo-inspect');
    var inspectorBox = document.getElementById('modal-seo-inspector');
    for (var i = 0; i < inspectBtns.length; i++) {
      inspectBtns[i].addEventListener('click', function () {
        for (var j = 0; j < inspectBtns.length; j++) inspectBtns[j].classList.remove('active');
        this.classList.add('active');
        var kind = this.getAttribute('data-inspect');
        if (!inspectorBox) return;

        if (kind === 'schema') {
          inspectorBox.innerHTML =
            '<strong style="display:block;font-size:0.84rem;color:#a5b4fc;margin-bottom:8px;">{ } JSON-LD Gerado Automaticamente (Schema.org RealEstateListing)</strong>' +
            '<pre class="code-block">' + escapeHtml(schemaJson) + '</pre>';
        } else if (kind === 'og') {
          inspectorBox.innerHTML =
            '<strong style="display:block;font-size:0.84rem;color:#a5b4fc;margin-bottom:8px;">🔗 Meta Tags Open Graph (Card rico ao enviar no WhatsApp)</strong>' +
            '<pre class="code-block">' + escapeHtml(ogTags) + '</pre>';
        } else if (kind === 'sitemap') {
          inspectorBox.innerHTML =
            '<strong style="display:block;font-size:0.84rem;color:var(--emerald-bright);margin-bottom:8px;">🗺 Entrada automática no sitemap.xml do domínio</strong>' +
            '<pre class="code-block">' + escapeHtml(sitemapSnippet) + '</pre>';
        } else {
          inspectorBox.innerHTML =
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">' +
              '<strong style="font-size:0.86rem;color:var(--emerald-bright);">⚡ Performance Astro + Cloudflare Pages</strong>' +
              '<span class="badge badge-green">Hospedagem R$ 0/mês</span>' +
            '</div>' +
            '<p style="font-size:0.83rem;margin:0;">Site 100% estático compilado sob demanda quando um novo imóvel entra na fábrica. Carregamento instantâneo no 4G do comprador (LCP &lt; 0.8s), indexação automática no Google e zero custo de servidor mesmo com 100 corretores clientes.</p>';
        }
      });
    }

    var closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeSeoPreviewModal);

    var backdrop = document.getElementById('seo-modal-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function (ev) {
        if (ev.target === backdrop) closeSeoPreviewModal();
      });
    }

    var copyUrlBtn = document.getElementById('modal-copy-url');
    if (copyUrlBtn) {
      copyUrlBtn.addEventListener('click', function () {
        copyToClipboard(prop.seoFullUrl, 'URL SEO copiada: ' + prop.seoFullUrl);
      });
    }

    var waBtn = document.getElementById('modal-whatsapp-btn');
    if (waBtn) {
      waBtn.addEventListener('click', function () {
        showToast('WhatsApp pronto (com rastreio PostHog): "' + prop.whatsappMessage + '"', 'success');
      });
    }

    var goSimBtn = document.getElementById('modal-go-sim-btn');
    if (goSimBtn) {
      goSimBtn.addEventListener('click', function () {
        closeSeoPreviewModal();
        navigate('simulador', { presetPackage: 'pro' });
      });
    }
  }

  // =========================================================================
  // 4. Navegação das 6 Abas + Próximo Capítulo: window.FabricaMVP.navigate()
  // =========================================================================

  function getTabIndex(tabId) {
    for (var i = 0; i < TABS.length; i++) {
      if (TABS[i].id === tabId) return i;
    }
    return 0;
  }

  function renderChapterNav(activeId) {
    var navRoot = document.getElementById('chapter-nav');
    if (!navRoot) return;

    var idx = getTabIndex(activeId);
    var prevTab = idx > 0 ? TABS[idx - 1] : null;
    var nextTab = idx < TABS.length - 1 ? TABS[idx + 1] : null;

    var html = '';
    if (prevTab) {
      html +=
        '<button type="button" class="chapter-btn prev" data-nav-tab="' + prevTab.id + '">' +
          '<span class="chapter-btn-kicker">← Capítulo Anterior</span>' +
          '<span class="chapter-btn-title">' + prevTab.num + '. ' + escapeHtml(prevTab.label) + '</span>' +
        '</button>';
    }

    if (nextTab) {
      html +=
        '<button type="button" class="chapter-btn next" data-nav-tab="' + nextTab.id + '">' +
          '<span class="chapter-btn-kicker">Próximo Capítulo →</span>' +
          '<span class="chapter-btn-title">' + nextTab.num + '. ' + escapeHtml(nextTab.label) + '</span>' +
        '</button>';
    } else {
      html +=
        '<button type="button" class="chapter-btn next" data-nav-tab="simulador">' +
          '<span class="chapter-btn-kicker">Voltar para a Prática ↺</span>' +
          '<span class="chapter-btn-title">Testar no Sistema Ao Vivo →</span>' +
        '</button>';
    }

    navRoot.innerHTML = html;
    var btns = navRoot.querySelectorAll('[data-nav-tab]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        navigate(this.getAttribute('data-nav-tab'));
      });
    }
  }

  function renderMissingModuleNotice(container, moduleLabel, fnName) {
    container.innerHTML =
      '<div class="card" style="text-align:center;padding:36px 20px;">' +
        '<span class="badge badge-amber" style="margin-bottom:10px;">Módulo ainda não carregado</span>' +
        '<h3>' + escapeHtml(moduleLabel) + '</h3>' +
        '<p>Verifique se o script correspondente está na pasta <code>js/</code> e expõe <code>window.FabricaMVP.' + escapeHtml(fnName) + '</code>.</p>' +
      '</div>';
  }

  function navigate(tabId, options) {
    var idx = getTabIndex(tabId);
    var targetTab = TABS[idx];
    appState.activeTab = targetTab.id;
    appState.navOptions = options || {};

    stopInlineSeoTour();

    // Atualiza botões da barra superior
    var tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      var isMatch = tabBtns[i].getAttribute('data-tab') === targetTab.id;
      tabBtns[i].classList.toggle('active', isMatch);
      tabBtns[i].setAttribute('aria-selected', isMatch ? 'true' : 'false');
      if (isMatch && tabBtns[i].scrollIntoView) {
        try {
          tabBtns[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        } catch (e) { /* browsers antigos */ }
      }
    }

    // Atualiza hash da URL de forma segura (funciona em file:// e https://)
    try {
      if (window.location.hash !== '#' + targetTab.id) {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + targetTab.id);
        } else {
          window.location.hash = targetTab.id;
        }
      }
    } catch (e) { /* ignora restrições em contextos sandboxed */ }

    var root = document.getElementById('tab-root');
    if (!root) return;

    // Reinicia animação sutil de entrada da aba
    root.classList.remove('tab-stage');
    void root.offsetWidth;
    root.classList.add('tab-stage');
    root.innerHTML = '';

    var api = window.FabricaMVP || {};

    try {
      if (targetTab.id === 'demo-real') {
        if (typeof api.renderRealShowcaseView === 'function') {
          api.renderRealShowcaseView(root, appState.navOptions);
        } else {
          renderMissingModuleNotice(root, '1. Vídeos & Página Real', 'renderRealShowcaseView');
        }
      } else if (targetTab.id === 'landing') {
        renderLandingView(root);
      } else if (targetTab.id === 'simulador') {
        if (typeof api.renderSimulator === 'function') {
          api.renderSimulator(root, appState.navOptions);
        } else {
          renderMissingModuleNotice(root, '3. Sistema Ao Vivo', 'renderSimulator');
        }
      } else if (targetTab.id === 'agentes') {
        if (typeof api.renderAgentsView === 'function') {
          api.renderAgentsView(root);
        } else {
          renderMissingModuleNotice(root, '4. Agentes & Fluxo', 'renderAgentsView');
        }
      } else if (targetTab.id === 'operacao') {
        if (typeof api.renderOperationGrowthView === 'function') {
          api.renderOperationGrowthView(root);
        } else {
          renderMissingModuleNotice(root, '5. Operação & Redes', 'renderOperationGrowthView');
        }
      } else if (targetTab.id === 'ferramentas') {
        if (typeof api.renderToolsView === 'function') {
          api.renderToolsView(root);
        } else {
          renderMissingModuleNotice(root, '6. Grátis vs. Pago', 'renderToolsView');
        }
      } else if (targetTab.id === 'escala') {
        if (typeof api.renderScaleView === 'function') {
          api.renderScaleView(root);
        } else {
          renderMissingModuleNotice(root, '7. Escala & Lucro', 'renderScaleView');
        }

        // Monta a Calculadora Financeira no slot obrigatório
        var calcSlot = document.getElementById('scale-calculator-slot');
        if (!calcSlot) {
          calcSlot = document.createElement('div');
          calcSlot.id = 'scale-calculator-slot';
          calcSlot.className = 'section-block';
          root.appendChild(calcSlot);
        }

        if (typeof api.renderCalculator === 'function') {
          api.renderCalculator(calcSlot);
        }

        if (appState.navOptions && appState.navOptions.scrollToCalculator && calcSlot) {
          setTimeout(function () {
            calcSlot.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        }
      }
    } catch (err) {
      root.innerHTML =
        '<div class="card" style="border-color:var(--rose-border);">' +
          '<span class="badge badge-red" style="margin-bottom:8px;">Erro ao renderizar seção</span>' +
          '<h3>' + escapeHtml(targetTab.label) + '</h3>' +
          '<p>' + escapeHtml(err && err.message ? err.message : String(err)) + '</p>' +
        '</div>';
    }

    renderChapterNav(targetTab.id);
    updateTourBar();

    if (!(appState.navOptions && appState.navOptions.scrollToCalculator)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // =========================================================================
  // 5. Tour Guiado de 7 Passos
  // =========================================================================

  function updateTourBar() {
    var bar = document.getElementById('guided-tour-bar');
    if (!bar) return;

    if (!appState.tourActive) {
      bar.hidden = true;
      document.body.classList.remove('tour-active');
      return;
    }

    bar.hidden = false;
    document.body.classList.add('tour-active');

    var idx = getTabIndex(appState.activeTab);
    var tab = TABS[idx];

    var stepBadge = document.getElementById('tour-step-badge');
    var stepTitle = document.getElementById('tour-step-title');
    var stepDesc = document.getElementById('tour-step-desc');
    var dotsEl = document.getElementById('tour-dots');
    var prevBtn = document.getElementById('tour-prev');
    var nextBtn = document.getElementById('tour-next');

    if (stepBadge) stepBadge.textContent = 'Passo ' + (idx + 1) + ' de ' + TABS.length;
    if (stepTitle) stepTitle.textContent = tab.tourTitle;
    if (stepDesc) stepDesc.textContent = tab.tourDesc;

    if (dotsEl) {
      dotsEl.innerHTML = TABS.map(function (t, i) {
        var cls = 'tour-dot' + (i === idx ? ' active' : (i < idx ? ' done' : ''));
        return '<span class="' + cls + '"></span>';
      }).join('');
    }

    if (prevBtn) {
      prevBtn.disabled = idx === 0;
    }

    if (nextBtn) {
      nextBtn.textContent = idx === TABS.length - 1 ? 'Concluir Tour ✓' : 'Próximo →';
    }
  }

  function startTour() {
    appState.tourActive = true;
    updateTourBar();
    showToast('Tour guiado ativado! Use Anterior/Próximo para percorrer os 7 capítulos.', 'info');
  }

  function closeTour() {
    appState.tourActive = false;
    updateTourBar();
  }

  // =========================================================================
  // 6. Exposição Pública no Contrato window.FabricaMVP & Inicialização
  // =========================================================================

  window.FabricaMVP.navigate = navigate;
  window.FabricaMVP.showToast = showToast;
  window.FabricaMVP.openSeoPreviewModal = openSeoPreviewModal;

  function init() {
    var meta = getMeta();
    var updatedEl = document.getElementById('footer-updated-at');
    var noticeEl = document.getElementById('footer-rigor-notice');
    if (updatedEl && meta.updatedAt) updatedEl.textContent = meta.updatedAt;
    if (noticeEl && meta.rigorNotice) noticeEl.textContent = meta.rigorNotice;

    // Clique nas 7 abas
    var tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].addEventListener('click', function () {
        navigate(this.getAttribute('data-tab'));
      });
    }

    // Logo volta para a aba padrão (Vídeos & Página Real)
    var homeLink = document.getElementById('brand-home-link');
    if (homeLink) {
      homeLink.addEventListener('click', function (ev) {
        ev.preventDefault();
        navigate('demo-real');
      });
    }

    // Botão rápido Site SEO na barra superior
    var topbarSeoBtn = document.getElementById('btn-topbar-seo');
    if (topbarSeoBtn) {
      topbarSeoBtn.addEventListener('click', function () {
        openSeoPreviewModal();
      });
    }

    // Controles do Tour Guiado
    var startTourBtn = document.getElementById('btn-start-tour');
    if (startTourBtn) {
      startTourBtn.addEventListener('click', function () {
        if (appState.tourActive) {
          closeTour();
        } else {
          startTour();
        }
      });
    }

    var tourPrev = document.getElementById('tour-prev');
    if (tourPrev) {
      tourPrev.addEventListener('click', function () {
        var idx = getTabIndex(appState.activeTab);
        if (idx > 0) navigate(TABS[idx - 1].id);
      });
    }

    var tourNext = document.getElementById('tour-next');
    if (tourNext) {
      tourNext.addEventListener('click', function () {
        var idx = getTabIndex(appState.activeTab);
        if (idx < TABS.length - 1) {
          navigate(TABS[idx + 1].id);
        } else {
          closeTour();
          showToast('Tour concluído! Agora fique à vontade para simular cenários na calculadora ou no sistema ao vivo.', 'success');
        }
      });
    }

    var tourClose = document.getElementById('tour-close');
    if (tourClose) {
      tourClose.addEventListener('click', closeTour);
    }

    // Tecla Escape fecha modal do Site SEO
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        closeSeoPreviewModal();
      }
    });

    // Sincronização por hash da URL
    window.addEventListener('hashchange', function () {
      var hashTab = (window.location.hash || '').replace(/^#/, '');
      if (hashTab && hashTab !== appState.activeTab) {
        for (var j = 0; j < TABS.length; j++) {
          if (TABS[j].id === hashTab) {
            navigate(hashTab);
            break;
          }
        }
      }
    });

    // Render inicial (respeita hash se o link já apontar para uma aba; padrão: demo-real)
    var initialHash = (window.location.hash || '').replace(/^#/, '');
    var validInitial = 'demo-real';
    for (var k = 0; k < TABS.length; k++) {
      if (TABS[k].id === initialHash) {
        validInitial = initialHash;
        break;
      }
    }
    navigate(validInitial);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
