(function () {
  'use strict';

  window.FabricaMVP = window.FabricaMVP || {};

  // =========================================================================
  // 1. UTILITÁRIOS SEGUROS E FORMATAÇÃO (PT-BR)
  // =========================================================================

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatBRL(value, decimals) {
    var d = typeof decimals === 'number' ? decimals : 2;
    var num = Number(value) || 0;
    try {
      return num.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: d,
        maximumFractionDigits: d
      });
    } catch (e) {
      return 'R$ ' + num.toFixed(d).replace('.', ',');
    }
  }

  function formatInt(value) {
    var num = Math.round(Number(value) || 0);
    try {
      return num.toLocaleString('pt-BR');
    } catch (e) {
      return String(num);
    }
  }

  function toast(msg, type) {
    if (window.FabricaMVP && typeof window.FabricaMVP.showToast === 'function') {
      window.FabricaMVP.showToast(msg, type || 'info');
      return;
    }
    var existing = document.getElementById('sim-fallback-toast');
    if (existing) existing.remove();
    var el = document.createElement('div');
    el.id = 'sim-fallback-toast';
    el.className = 'sim-toast sim-toast-' + (type || 'info');
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3400);
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {
      // Silencioso
    }
    document.body.removeChild(ta);
  }

  function generateIdempotencyKey(brandId, pkgId) {
    var now = new Date();
    var datePart =
      now.getFullYear() +
      String(now.getMonth() + 1).padStart(2, '0') +
      String(now.getDate()).padStart(2, '0');
    var rand = Math.random().toString(16).slice(2, 8);
    return 'job_' + brandId + '_' + pkgId + '_' + datePart + '_' + rand;
  }

  function formatClock(sec) {
    var s = Math.max(0, Math.floor(sec));
    var mm = String(Math.floor(s / 60)).padStart(2, '0');
    var ss = String(s % 60).padStart(2, '0');
    return mm + ':' + ss;
  }

  function slugify(text) {
    return String(text || 'imovel-piloto')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 52) || 'imovel-habitese';
  }

  // =========================================================================
  // 2. LEITURA DEFENSIVA DE window.FabricaMVP.DATA
  // =========================================================================

  var BRAND_PRESETS = {
    habitese: {
      id: 'habitese',
      label: 'Habitese (Imóveis — Piloto)',
      shortName: 'HABITESE',
      badge: 'Piloto Comercial',
      defaultTitle: 'Apartamento Jardins 148m² — 3 Suítes',
      defaultNeighborhood: 'Jardins, São Paulo',
      defaultPrice: 'R$ 1.890.000',
      defaultDetails: '3 suítes · 2 vagas · Varanda gourmet · Andar alto',
      ctaLabel: 'Agendar visita no WhatsApp',
      accent: '#10b981',
      isHousing: true
    },
    tiktok_shop: {
      id: 'tiktok_shop',
      label: 'TikTok Shop (UGC)',
      shortName: 'TIKTOK SHOP',
      badge: 'Escala Afiliado/UGC',
      defaultTitle: 'Luminária LED Touch Recarregável Premium',
      defaultNeighborhood: 'Oferta Relâmpago · Frete Grátis',
      defaultPrice: 'R$ 129,90',
      defaultDetails: '3 tons de luz · Bateria 24h · Acabamento alumínio',
      ctaLabel: 'Comprar no Carrinho Laranja',
      accent: '#6366f1',
      isHousing: false
    },
    viral_instagram: {
      id: 'viral_instagram',
      label: 'Viral Instagram',
      shortName: 'VIRAL REELS',
      badge: 'Alcance Orgânico',
      defaultTitle: '3 Detalhes Que Valorizam Qualquer Apartamento em 20%',
      defaultNeighborhood: 'Arquitetura & Mercado Imobiliário',
      defaultPrice: 'Conteúdo Orgânico',
      defaultDetails: 'Gancho 3s · Corte dinâmico · Legenda retentiva',
      ctaLabel: 'Comente "GUIA" para receber',
      accent: '#f59e0b',
      isHousing: false
    },
    youtube_shorts: {
      id: 'youtube_shorts',
      label: 'YouTube Shorts',
      shortName: 'YT SHORTS',
      badge: 'Busca + Retenção',
      defaultTitle: 'Tour Completo em 24s: Apartamento Reformado nos Jardins',
      defaultNeighborhood: 'Canal Habitese Oficial',
      defaultPrice: 'R$ 1.890.000',
      defaultDetails: 'Narração PT-BR · 16:9 + 9:16 · SEO no título',
      ctaLabel: 'Link da ficha completa na bio',
      accent: '#f43f5e',
      isHousing: true
    }
  };

  var SIM_VIDEO_CLIPS = [
    {
      id: 'casa',
      label: '🏠 Tour da Casa (Flow)',
      shortLabel: 'Tour da Casa',
      src: 'assets/videos/casa-tour-flow.mp4',
      poster: 'assets/images/casa-1-fachada.jpg',
      hasSpeech: false
    },
    {
      id: 'loteamento',
      label: '🏗️ Loteamento Time-lapse (Flow)',
      shortLabel: 'Loteamento Time-lapse',
      src: 'assets/videos/loteamento-flow.mp4',
      poster: 'assets/images/loteamento-3-pronto.jpg',
      hasSpeech: false
    },
    {
      id: 'apresentadora',
      label: '🎙️ Apresentadora PT-BR (Flow)',
      shortLabel: 'Apresentadora PT-BR',
      src: 'assets/videos/apresentadora-habitese-flow.mp4',
      poster: 'assets/images/avatar-apresentadora.jpg',
      hasSpeech: true
    }
  ];

  function getNormalizedData() {
    var raw = (window.FabricaMVP && window.FabricaMVP.DATA) || {};
    var meta = raw.meta || {};
    var sample = raw.sampleProperty || {};

    var defaultPackages = [
      {
        id: 'essencial',
        name: 'Pacote Essencial — Vídeo Tour',
        shortName: 'Essencial',
        badge: 'Entrada Rápida',
        suggestedPriceBrl: 350,
        monthlyFeeBrl: 0,
        estimatedGpuCostBrl: 0.90,
        gpuSeconds: 48,
        modules: ['M6', 'M3', 'M2', 'M5'],
        deliverables: [
          'Vídeo Tour 9:16 (Reels/TikTok/Shorts) em Full HD',
          'Vídeo Tour 16:9 (YouTube/Portal) em Full HD',
          'Narração PT-BR natural + legendas sincronizadas',
          'Quality Gate anti-alucinação (DINOv2 + LPIPS + SSIM)',
          'Roteiro e legendas otimizadas prontas para copiar'
        ]
      },
      {
        id: 'pro',
        name: 'Pacote Pro — Tour + Avatar + Site SEO',
        shortName: 'Pro',
        badge: 'Mais Vendido',
        highlight: true,
        suggestedPriceBrl: 1200,
        monthlyFeeBrl: 297,
        estimatedGpuCostBrl: 2.20,
        gpuSeconds: 118,
        modules: ['M6', 'M3', 'M2', 'M1', 'M5', 'M9'],
        deliverables: [
          'Tudo do Pacote Essencial (9:16 + 16:9 + Quality Gate)',
          'Avatar Apresentador com consent_id auditável (PiP ou Tela Cheia)',
          'Página Exclusiva do Imóvel em Astro (Site SEO rápido)',
          'Schema RealEstateListing + Sitemap + WhatsApp direto',
          'Hospedagem Cloudflare Pages a R$ 0/mês de custo infra'
        ]
      },
      {
        id: 'completo',
        name: 'Pacote Completo — Máquina de Leads',
        shortName: 'Completo',
        badge: 'Recorrência Máxima',
        suggestedPriceBrl: 1800,
        monthlyFeeBrl: 597,
        estimatedGpuCostBrl: 2.50,
        gpuSeconds: 126,
        modules: ['M6', 'M3', 'M2', 'M1', 'M5', 'M9', 'M8', 'ADS'],
        deliverables: [
          'Tudo do Pacote Pro (Tour + Avatar + Site SEO Astro)',
          'Fila de publicação oficial com selos de IA (IG/TikTok/YT)',
          'Rascunhos Meta Ads (HOUSING + PAUSED) e Google Ads (PAUSED)',
          'Placar automático de 48h + repostagem do vídeo campeão',
          'Relatório de entrega pronto para enviar no WhatsApp'
        ]
      }
    ];

    var packages = defaultPackages;
    if (Array.isArray(raw.packages) && raw.packages.length >= 3) {
      packages = defaultPackages.map(function (defPkg, idx) {
        var found =
          raw.packages.find(function (p) {
            return String(p.id || '').toLowerCase() === defPkg.id;
          }) || raw.packages[idx] || {};
        return {
          id: defPkg.id,
          name: found.name || defPkg.name,
          shortName: defPkg.shortName,
          badge: found.badge || defPkg.badge,
          highlight: typeof found.highlight === 'boolean' ? found.highlight : !!defPkg.highlight,
          suggestedPriceBrl: Number(found.suggestedPriceBrl) || defPkg.suggestedPriceBrl,
          monthlyFeeBrl:
            typeof found.monthlyFeeBrl === 'number' ? found.monthlyFeeBrl : defPkg.monthlyFeeBrl,
          estimatedGpuCostBrl:
            Number(found.estimatedGpuCostBrl) || defPkg.estimatedGpuCostBrl,
          gpuSeconds: defPkg.gpuSeconds,
          modules: Array.isArray(found.modules) && found.modules.length ? found.modules : defPkg.modules,
          deliverables:
            Array.isArray(found.deliverables) && found.deliverables.length
              ? found.deliverables
              : defPkg.deliverables
        };
      });
    }

    var sampleProperty = {
      title: sample.title || sample.name || 'Apartamento Jardins 148m² — 3 Suítes',
      neighborhood: sample.neighborhood || sample.location || 'Jardins, São Paulo',
      price:
        sample.price ||
        (sample.priceBrl ? formatBRL(sample.priceBrl, 0) : 'R$ 1.890.000'),
      details:
        sample.details ||
        sample.subtitle ||
        sample.specs ||
        (sample.suites && sample.parkingSpots
          ? sample.suites + ' suítes · ' + sample.parkingSpots + ' vagas · ' + (sample.areaM2 ? sample.areaM2 + 'm² · ' : '') + 'Varanda gourmet'
          : '3 suítes · 2 vagas · Varanda gourmet · Andar alto'),
      seoUrl:
        sample.seoPath ||
        sample.seoUrl ||
        sample.slug ||
        '/imoveis/jardins-apartamento-3-suites-148m2',
      whatsappCta:
        sample.whatsappPrefillMessage ||
        sample.whatsappCta ||
        'Olá! Vi o vídeo tour do Apartamento Jardins 148m² e quero agendar uma visita.',
      consentId:
        (sample.consentRecord && sample.consentRecord.consentId) ||
        'CONSENT-HAB-2026-001'
    };

    var defaultScoreboard = [
      {
        id: 'sb-1',
        brand: 'Habitese',
        channel: 'Instagram Reels',
        hook: 'Você moraria neste 148m² com varanda gourmet nos Jardins?',
        views: 18420,
        retention: '49%',
        whatsappClicks: 34,
        status: 'Vencedor — Pronto p/ Repostar + Impulsionar',
        isWinner: true
      },
      {
        id: 'sb-2',
        brand: 'Habitese',
        channel: 'TikTok',
        hook: 'Tour de 24 segundos: 3 suítes e luz natural nos Jardins',
        views: 11290,
        retention: '41%',
        whatsappClicks: 19,
        status: 'Bom desempenho — Manter orgânico',
        isWinner: false
      },
      {
        id: 'sb-3',
        brand: 'Habitese',
        channel: 'YouTube Shorts',
        hook: 'Quanto custa um apartamento reformado de 148m² em SP?',
        views: 6840,
        retention: '52%',
        whatsappClicks: 14,
        status: 'Retenção alta — Candidato a corte SEO',
        isWinner: false
      },
      {
        id: 'sb-4',
        brand: 'Habitese',
        channel: 'Instagram Reels (Teste B)',
        hook: 'Cozinha integrada + suíte master: conheça este imóvel',
        views: 3180,
        retention: '28%',
        whatsappClicks: 4,
        status: 'Descartado p/ tráfego pago (economizou verba)',
        isWinner: false
      }
    ];

    var scoreboard = defaultScoreboard;
    if (Array.isArray(raw.scoreboard48h) && raw.scoreboard48h.length > 0) {
      scoreboard = raw.scoreboard48h.map(function (row, idx) {
        var statusText = row.status || 'Em teste';
        var winner =
          typeof row.isWinner === 'boolean'
            ? row.isWinner
            : row.statusType === 'winner' || /vencedor|campe|pronto/i.test(statusText) || idx === 0;
        var retVal =
          typeof row.retentionPct === 'number'
            ? row.retentionPct + '%'
            : typeof row.retention === 'number'
            ? row.retention + '%'
            : row.retention || '45%';
        return {
          id: row.id || 'sb-' + (idx + 1),
          brand: row.brand || 'Habitese',
          title: row.title || '',
          channel: row.channel || row.network || row.platform || 'Instagram Reels',
          hook: row.hook || row.title || 'Vídeo Tour Piloto Habitese',
          views: Number(row.views) || 0,
          retention: retVal,
          whatsappClicks: Number(row.whatsappClicks || row.clicks || 0),
          status: statusText,
          isWinner: winner
        };
      });
    }

    return {
      meta: {
        updatedAt: meta.updatedAt || '01/12/2026',
        exchangeRateUsdBrl: Number(meta.exchangeRateUsdBrl) || 5.58,
        gpuMonthlyBudgetBrl: Number(meta.gpuMonthlyBudgetBrl) || 500,
        actionCapBrl: Number(meta.actionCapBrl) || 25,
        rigorNotice:
          meta.rigorNotice ||
          'Simulação interativa baseada nas tarifas oficiais de 01/12/2026; medições reais na Fase 1.'
      },
      packages: packages,
      sampleProperty: sampleProperty,
      scoreboard48h: scoreboard
    };
  }

  // =========================================================================
  // 3. INJEÇÃO DE ESTILOS DEDICADOS DO SIMULADOR, PLAYER E CALCULADORA
  // =========================================================================

  function ensureStyles() {
    if (document.getElementById('sim-styles')) return;
    var style = document.createElement('style');
    style.id = 'sim-styles';
    style.textContent = [
      '/* ===== FabricaMVP Simulator & Calculator Scoped Styles ===== */',
      '.sim-wrap { display: flex; flex-direction: column; gap: 1.5rem; }',
      '.sim-panel-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 1rem; padding-bottom: 0.75rem; border-bottom: 1px solid rgba(148,163,184,0.14); }',
      '.sim-step-num { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 999px; background: linear-gradient(135deg, #6366f1, #10b981); color: #fff; font-weight: 700; font-size: 0.85rem; margin-right: 0.5rem; flex-shrink: 0; }',
      '.sim-panel-title { display: flex; align-items: center; font-size: 1.15rem; font-weight: 700; color: #f8fafc; margin: 0; }',
      '.sim-sub { font-size: 0.86rem; color: #94a3b8; margin: 0.2rem 0 0; }',

      /* Package cards & form */
      '.sim-pkg-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.75rem; margin-top: 0.5rem; }',
      '.sim-pkg-opt { position: relative; text-align: left; padding: 0.85rem; border-radius: 12px; border: 1.5px solid rgba(148,163,184,0.2); background: rgba(15,23,42,0.65); color: #e2e8f0; cursor: pointer; transition: all 0.2s ease; width: 100%; }',
      '.sim-pkg-opt:hover { border-color: rgba(99,102,241,0.65); transform: translateY(-1px); }',
      '.sim-pkg-opt.is-selected { border-color: #10b981; background: rgba(16,185,129,0.1); box-shadow: 0 0 0 1px rgba(16,185,129,0.4); }',
      '.sim-pkg-opt-top { display: flex; justify-content: space-between; align-items: center; gap: 0.4rem; margin-bottom: 0.35rem; }',
      '.sim-pkg-price { font-size: 1rem; font-weight: 800; color: #34d399; }',
      '.sim-pkg-mods { display: flex; flex-wrap: wrap; gap: 0.25rem; margin-top: 0.45rem; }',
      '.sim-mod-chip { font-size: 0.68rem; font-weight: 700; padding: 0.14rem 0.42rem; border-radius: 6px; background: rgba(99,102,241,0.18); color: #c7d2fe; border: 1px solid rgba(99,102,241,0.3); }',

      '.sim-field { display: flex; flex-direction: column; gap: 0.35rem; }',
      '.sim-label { font-size: 0.8rem; font-weight: 600; color: #cbd5e1; }',
      '.sim-input, .sim-select { width: 100%; padding: 0.62rem 0.8rem; border-radius: 10px; border: 1px solid rgba(148,163,184,0.25); background: #0b1020; color: #f8fafc; font-size: 0.9rem; outline: none; transition: border-color 0.2s; box-sizing: border-box; }',
      '.sim-input:focus, .sim-select:focus { border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99,102,241,0.2); }',

      /* Compliance box */
      '.sim-compliance-box { padding: 0.9rem 1rem; border-radius: 12px; border: 1px solid rgba(99,102,241,0.32); background: rgba(99,102,241,0.08); transition: all 0.25s ease; }',
      '.sim-compliance-box.is-blocked { border-color: #f43f5e; background: rgba(244,63,94,0.14); animation: simShake 0.42s ease; }',
      '.sim-compliance-box.is-disabled { opacity: 0.55; }',
      '.sim-check-row { display: flex; align-items: flex-start; gap: 0.6rem; cursor: pointer; font-size: 0.88rem; color: #f1f5f9; }',
      '.sim-check-row input[type="checkbox"] { width: 18px; height: 18px; margin-top: 2px; accent-color: #10b981; cursor: pointer; flex-shrink: 0; }',
      '.sim-block-alert { margin-top: 0.7rem; padding: 0.75rem 0.85rem; border-radius: 10px; background: rgba(244,63,94,0.18); border: 1px solid rgba(244,63,94,0.5); color: #fecdd3; font-size: 0.84rem; line-height: 1.45; }',
      '@keyframes simShake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)} }',

      /* Pipeline stepper & live log */
      '.sim-stepper { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 0.6rem; margin: 0.9rem 0; }',
      '.sim-agent-node { padding: 0.7rem 0.75rem; border-radius: 11px; border: 1px solid rgba(148,163,184,0.16); background: rgba(11,16,32,0.7); transition: all 0.25s ease; }',
      '.sim-agent-node.is-running { border-color: #6366f1; background: rgba(99,102,241,0.16); box-shadow: 0 0 18px rgba(99,102,241,0.22); }',
      '.sim-agent-node.is-done { border-color: rgba(16,185,129,0.55); background: rgba(16,185,129,0.1); }',
      '.sim-agent-node.is-skipped { opacity: 0.45; border-style: dashed; }',
      '.sim-agent-head { display: flex; justify-content: space-between; align-items: center; gap: 0.3rem; font-weight: 700; font-size: 0.82rem; color: #f8fafc; }',
      '.sim-agent-status { font-size: 0.72rem; color: #94a3b8; margin-top: 0.3rem; line-height: 1.3; }',
      '.sim-dot { width: 8px; height: 8px; border-radius: 50%; background: #475569; display: inline-block; flex-shrink: 0; }',
      '.sim-agent-node.is-running .sim-dot { background: #818cf8; box-shadow: 0 0 8px #818cf8; animation: simPulse 0.9s infinite; }',
      '.sim-agent-node.is-done .sim-dot { background: #10b981; }',
      '@keyframes simPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.45;transform:scale(1.35)} }',

      '.sim-progress-track { width: 100%; height: 10px; border-radius: 999px; background: rgba(148,163,184,0.15); overflow: hidden; margin: 0.5rem 0; }',
      '.sim-progress-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #6366f1, #10b981); transition: width 0.35s ease; }',

      /* Quality Gate grid */
      '.sim-qg-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.65rem; margin-top: 0.75rem; }',
      '.sim-qg-card { padding: 0.7rem; border-radius: 10px; border: 1px solid rgba(148,163,184,0.18); background: rgba(11,16,32,0.85); font-size: 0.78rem; transition: all 0.3s ease; }',
      '.sim-qg-card.qg-pass { border-color: rgba(16,185,129,0.5); background: rgba(16,185,129,0.08); }',
      '.sim-qg-card.qg-fail { border-color: rgba(244,63,94,0.7); background: rgba(244,63,94,0.12); }',
      '.sim-qg-card.qg-fixed { border-color: rgba(245,158,11,0.65); background: rgba(245,158,11,0.1); }',
      '.sim-qg-metrics { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.72rem; color: #cbd5e1; margin-top: 0.35rem; line-height: 1.45; }',

      /* Terminal log */
      '.sim-log { max-height: 185px; overflow-y: auto; padding: 0.75rem 0.9rem; border-radius: 10px; background: #070b16; border: 1px solid rgba(148,163,184,0.16); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.76rem; line-height: 1.55; color: #cbd5e1; }',
      '.sim-log-line { display: flex; gap: 0.5rem; margin-bottom: 0.2rem; }',
      '.sim-log-time { color: #64748b; flex-shrink: 0; }',
      '.sim-log-ok { color: #34d399; }',
      '.sim-log-warn { color: #fbbf24; }',
      '.sim-log-err { color: #fb7185; }',
      '.sim-log-info { color: #a5b4fc; }',

      /* Telemetry bar */
      '.sim-telemetry { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.65rem; margin-top: 0.85rem; }',
      '.sim-tel-item { padding: 0.65rem 0.75rem; border-radius: 10px; background: rgba(15,23,42,0.8); border: 1px solid rgba(148,163,184,0.16); }',
      '.sim-tel-k { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.04em; color: #94a3b8; }',
      '.sim-tel-v { font-size: 0.95rem; font-weight: 700; color: #f8fafc; margin-top: 0.2rem; word-break: break-all; }',
      '.sim-tel-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.76rem; color: #a5b4fc; }',

      /* ===== Video Player (Real MP4 Google Flow + Overlays) ===== */
      '.sim-player-layout { display: grid; grid-template-columns: minmax(270px, 380px) minmax(0, 1fr); gap: 1.25rem; align-items: start; }',
      '.sim-player-layout.is-wide { grid-template-columns: minmax(320px, 520px) minmax(0, 1fr); }',
      '.sim-player-shell { display: flex; flex-direction: column; align-items: center; gap: 0.75rem; }',
      '.sim-clip-switcher { display: flex; flex-wrap: wrap; gap: 0.4rem; justify-content: center; width: 100%; }',
      '.sim-clip-btn { font-size: 0.73rem; padding: 0.34rem 0.68rem; border-radius: 999px; border: 1px solid rgba(148,163,184,0.24); background: rgba(15,23,42,0.82); color: #cbd5e1; cursor: pointer; font-weight: 600; transition: all 0.16s ease; }',
      '.sim-clip-btn:hover { border-color: rgba(99,102,241,0.58); color: #ffffff; }',
      '.sim-clip-btn.is-active { background: rgba(16,185,129,0.18); border-color: #10b981; color: #d1fae5; box-shadow: 0 0 0 1px rgba(16,185,129,0.28); }',
      '.sim-stage { position: relative; width: 100%; max-width: 310px; aspect-ratio: 9 / 16; border-radius: 18px; overflow: hidden; background: #060913; border: 2px solid rgba(148,163,184,0.28); box-shadow: 0 22px 50px rgba(0,0,0,0.55); transition: aspect-ratio 0.35s ease, max-width 0.35s ease; cursor: pointer; }',
      '.sim-stage.is-16-9 { max-width: 100%; aspect-ratio: 16 / 9; }',
      '.sim-real-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; background: #060913; }',
      '.sim-stage-vignette { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(6,9,19,0.58) 0%, rgba(6,9,19,0.04) 30%, rgba(6,9,19,0.12) 64%, rgba(6,9,19,0.84) 100%); pointer-events: none; z-index: 1; }',

      /* Player overlays */
      '.sim-ov-top { position: absolute; top: 12px; left: 12px; right: 12px; display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; z-index: 3; }',
      '.sim-brand-pill { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.3rem 0.65rem; border-radius: 999px; background: rgba(11,16,32,0.78); backdrop-filter: blur(6px); border: 1px solid rgba(255,255,255,0.18); font-weight: 800; font-size: 0.72rem; letter-spacing: 0.08em; color: #fff; }',
      '.sim-brand-dot { width: 8px; height: 8px; border-radius: 50%; background: #10b981; }',
      '.sim-scene-tag { padding: 0.24rem 0.55rem; border-radius: 8px; background: rgba(99,102,241,0.85); color: #fff; font-size: 0.68rem; font-weight: 700; }',

      '.sim-ov-price { position: absolute; top: 52px; left: 12px; z-index: 3; padding: 0.42rem 0.7rem; border-radius: 10px; background: rgba(11,16,32,0.82); backdrop-filter: blur(6px); border-left: 3px solid #10b981; max-width: 82%; }',
      '.sim-ov-price-val { font-size: 0.95rem; font-weight: 800; color: #34d399; line-height: 1.15; }',
      '.sim-ov-price-loc { font-size: 0.72rem; color: #e2e8f0; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',

      '.sim-ov-captions { position: absolute; left: 12px; right: 12px; bottom: 56px; z-index: 4; text-align: center; pointer-events: none; transition: right 0.25s ease; }',
      '.sim-ov-captions.has-pip { right: 98px; text-align: left; }',
      '.sim-caption-box { display: inline-block; padding: 0.42rem 0.72rem; border-radius: 10px; background: rgba(7,11,22,0.84); border: 1px solid rgba(255,255,255,0.12); color: #fff; font-size: 0.84rem; font-weight: 700; line-height: 1.35; text-shadow: 0 1px 2px rgba(0,0,0,0.8); }',
      '.sim-caption-hi { color: #34d399; }',

      /* Avatar PiP & Fullscreen (Foto fotorrealista real) */
      '.sim-avatar-pip { position: absolute; right: 12px; bottom: 52px; width: 78px; height: 104px; border-radius: 14px; overflow: hidden; border: 2px solid #10b981; background: #0f172a; z-index: 5; box-shadow: 0 8px 24px rgba(0,0,0,0.55); display: flex; flex-direction: column; align-items: center; justify-content: flex-end; }',
      '.sim-stage.is-16-9 .sim-avatar-pip { width: 88px; height: 96px; bottom: 48px; }',
      '.sim-avatar-photo { width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block; }',
      '.sim-avatar-full { position: absolute; inset: 0; z-index: 2; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.45rem; background: radial-gradient(circle at 50% 35%, rgba(99,102,241,0.38), rgba(11,16,32,0.86)); backdrop-filter: blur(4px); }',
      '.sim-avatar-full-photo { width: 156px; height: 156px; border-radius: 50%; object-fit: cover; object-position: top center; border: 3px solid #10b981; box-shadow: 0 12px 32px rgba(16,185,129,0.34); display: block; }',
      '.sim-stage.is-16-9 .sim-avatar-full-photo { width: 112px; height: 112px; }',
      '.sim-avatar-badge { position: absolute; bottom: 3px; left: 3px; right: 3px; text-align: center; font-size: 0.56rem; font-weight: 800; padding: 2px 3px; border-radius: 5px; background: rgba(16,185,129,0.92); color: #052e16; }',
      '.sim-voice-bars { position: absolute; top: 5px; right: 5px; display: flex; gap: 2px; align-items: flex-end; height: 14px; padding: 2px 4px; border-radius: 6px; background: rgba(7,11,22,0.72); z-index: 2; }',
      '.sim-voice-bars span { width: 2.5px; background: #34d399; border-radius: 2px; height: 4px; }',
      '.sim-stage.is-playing .sim-voice-bars span:nth-child(1) { animation: simEq 0.55s infinite ease-in-out; }',
      '.sim-stage.is-playing .sim-voice-bars span:nth-child(2) { animation: simEq 0.42s 0.1s infinite ease-in-out; }',
      '.sim-stage.is-playing .sim-voice-bars span:nth-child(3) { animation: simEq 0.62s 0.2s infinite ease-in-out; }',
      '@keyframes simEq { 0%,100%{height:4px} 50%{height:12px} }',

      '.sim-ov-cta { position: absolute; left: 12px; right: 12px; bottom: 12px; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.48rem 0.72rem; border-radius: 10px; background: linear-gradient(90deg, #059669, #10b981); color: #022c22; font-weight: 800; font-size: 0.76rem; box-shadow: 0 6px 20px rgba(16,185,129,0.4); opacity: 0.95; }',
      '.sim-ov-cta.is-finale { animation: simCtaPulse 1.1s infinite ease-in-out; }',
      '@keyframes simCtaPulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.025)} }',

      /* Player controls */
      '.sim-controls { width: 100%; max-width: 440px; padding: 0.7rem 0.85rem; border-radius: 12px; background: rgba(11,16,32,0.85); border: 1px solid rgba(148,163,184,0.18); display: flex; flex-direction: column; gap: 0.55rem; }',
      '.sim-controls-row { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap; }',
      '.sim-scrubber { width: 100%; height: 7px; border-radius: 999px; background: rgba(148,163,184,0.2); cursor: pointer; position: relative; overflow: hidden; }',
      '.sim-scrubber-fill { height: 100%; background: linear-gradient(90deg, #10b981, #6366f1); border-radius: 999px; transition: width 0.12s linear; }',
      '.sim-scene-pills { display: flex; gap: 0.35rem; flex-wrap: wrap; }',
      '.sim-scene-pill { font-size: 0.7rem; padding: 0.24rem 0.5rem; border-radius: 7px; border: 1px solid rgba(148,163,184,0.22); background: transparent; color: #cbd5e1; cursor: pointer; }',
      '.sim-scene-pill.is-active { background: rgba(99,102,241,0.25); border-color: #818cf8; color: #fff; font-weight: 700; }',

      /* Side tabs */
      '.sim-tab-panel { padding: 1rem; border-radius: 12px; background: rgba(11,16,32,0.72); border: 1px solid rgba(148,163,184,0.16); min-height: 360px; }',
      '.sim-script-line { padding: 0.55rem 0.7rem; border-radius: 8px; border-left: 3px solid rgba(99,102,241,0.45); background: rgba(15,23,42,0.6); margin-bottom: 0.55rem; font-size: 0.85rem; }',
      '.sim-script-line.is-now { border-left-color: #10b981; background: rgba(16,185,129,0.12); }',

      /* Approval queue */
      '.sim-queue-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 0.9rem; margin-top: 0.9rem; }',
      '.sim-q-card { display: flex; flex-direction: column; justify-content: space-between; gap: 0.7rem; padding: 1rem; border-radius: 13px; background: rgba(11,16,32,0.85); border: 1px solid rgba(148,163,184,0.2); transition: border-color 0.2s ease, transform 0.2s ease; }',
      '.sim-q-card.st-approved { border-color: rgba(16,185,129,0.65); background: rgba(16,185,129,0.06); }',
      '.sim-q-card.st-rejected { border-color: rgba(244,63,94,0.55); opacity: 0.75; }',
      '.sim-q-card.is-new-winner { border-color: #f59e0b; box-shadow: 0 0 22px rgba(245,158,11,0.22); }',
      '.sim-q-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; }',
      '.sim-q-caption { font-size: 0.82rem; color: #cbd5e1; background: rgba(15,23,42,0.75); padding: 0.65rem; border-radius: 8px; border: 1px solid rgba(148,163,184,0.12); white-space: pre-line; line-height: 1.45; }',
      '.sim-details summary { cursor: pointer; font-size: 0.8rem; font-weight: 600; color: #a5b4fc; padding: 0.35rem 0; user-select: none; }',
      '.sim-details pre { margin-top: 0.45rem; max-height: 220px; overflow: auto; font-size: 0.73rem; }',
      '.sim-q-actions { display: flex; flex-wrap: wrap; gap: 0.45rem; }',

      /* Calculator */
      '.calc-wrap { display: flex; flex-direction: column; gap: 1.25rem; }',
      '.calc-slider-card { padding: 0.95rem 1rem; border-radius: 12px; background: rgba(11,16,32,0.8); border: 1px solid rgba(148,163,184,0.18); display: flex; flex-direction: column; gap: 0.55rem; }',
      '.calc-slider-head { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; flex-wrap: wrap; }',
      '.calc-range { width: 100%; accent-color: #10b981; cursor: pointer; height: 6px; }',
      '.calc-ticket-row { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; font-size: 0.78rem; color: #94a3b8; }',
      '.calc-mini-input { width: 88px; padding: 0.24rem 0.45rem; border-radius: 7px; border: 1px solid rgba(148,163,184,0.28); background: #070b16; color: #f8fafc; font-size: 0.8rem; font-weight: 700; }',
      '.calc-kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.85rem; }',
      '.calc-kpi { padding: 1.05rem; border-radius: 14px; background: rgba(11,16,32,0.88); border: 1px solid rgba(148,163,184,0.2); }',
      '.calc-kpi.is-primary { border-color: rgba(16,185,129,0.6); background: linear-gradient(145deg, rgba(16,185,129,0.14), rgba(11,16,32,0.92)); }',
      '.calc-kpi.is-indigo { border-color: rgba(99,102,241,0.55); background: linear-gradient(145deg, rgba(99,102,241,0.14), rgba(11,16,32,0.92)); }',
      '.calc-kpi-label { font-size: 0.76rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.04em; font-weight: 600; }',
      '.calc-kpi-val { font-size: 1.55rem; font-weight: 800; color: #f8fafc; margin-top: 0.3rem; line-height: 1.15; }',
      '.calc-kpi-sub { font-size: 0.78rem; color: #cbd5e1; margin-top: 0.35rem; }',
      '.calc-bar-wrap { display: flex; width: 100%; height: 14px; border-radius: 999px; overflow: hidden; background: rgba(148,163,184,0.15); margin: 0.6rem 0; }',
      '.calc-bar-cost { background: #f59e0b; transition: width 0.25s ease; }',
      '.calc-bar-margin { background: #10b981; transition: width 0.25s ease; }',
      '.calc-breakdown { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 0.5rem; margin-top: 0.65rem; }',
      '.calc-b-item { display: flex; justify-content: space-between; gap: 0.5rem; padding: 0.45rem 0.65rem; border-radius: 8px; background: rgba(15,23,42,0.75); font-size: 0.78rem; color: #cbd5e1; }',
      '.calc-payback-box { padding: 1rem 1.15rem; border-radius: 14px; border: 1.5px solid rgba(16,185,129,0.55); background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(99,102,241,0.12)); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.85rem; }',

      /* Fallback toast */
      '.sim-toast { position: fixed; bottom: 20px; right: 20px; z-index: 9999; padding: 0.75rem 1.1rem; border-radius: 10px; background: #1e293b; color: #f8fafc; border: 1px solid #6366f1; box-shadow: 0 12px 30px rgba(0,0,0,0.45); font-size: 0.88rem; font-weight: 600; max-width: 360px; }',
      '.sim-toast-success { border-color: #10b981; }',
      '.sim-toast-error { border-color: #f43f5e; }',

      '@media (max-width: 860px) {',
      '  .sim-pkg-grid { grid-template-columns: 1fr; }',
      '  .sim-qg-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }',
      '  .sim-telemetry { grid-template-columns: repeat(2, minmax(0, 1fr)); }',
      '  .sim-player-layout, .sim-player-layout.is-wide { grid-template-columns: 1fr; }',
      '  .sim-stage { max-width: 280px; }',
      '  .sim-stage.is-16-9 { max-width: 100%; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  // =========================================================================
  // 4. CENAS ARQUITETÔNICAS SVG PARA O PLAYER DE VÍDEO ANIMADO
  // =========================================================================

  function buildSceneSvg(sceneIdx, brandId) {
    var palettes = [
      // 0: Sala de Estar Panorâmica
      { bg1: '#1c2541', bg2: '#3a506b', glow: '#f59e0b', floor: '#2a221d', accent: '#fbbf24' },
      // 1: Cozinha Gourmet com Ilha de Mármore
      { bg1: '#18222f', bg2: '#2c3e50', glow: '#38bdf8', floor: '#1f2937', accent: '#e2e8f0' },
      // 2: Suíte Master Iluminada
      { bg1: '#231f34', bg2: '#3b3355', glow: '#c084fc', floor: '#2b2421', accent: '#fde68a' },
      // 3: Varanda Gourmet ao Pôr do Sol
      { bg1: '#1e1b4b', bg2: '#7c2d12', glow: '#fb923c', floor: '#27201c', accent: '#34d399' }
    ];

    if (brandId === 'tiktok_shop') {
      palettes = [
        { bg1: '#1e1b4b', bg2: '#312e81', glow: '#818cf8', floor: '#111827', accent: '#fbbf24' },
        { bg1: '#0f172a', bg2: '#1e3a8a', glow: '#38bdf8', floor: '#0b1020', accent: '#34d399' },
        { bg1: '#2e1065', bg2: '#4c1d95', glow: '#f472b6', floor: '#170f2e', accent: '#fde047' },
        { bg1: '#064e3b', bg2: '#0f766e', glow: '#10b981', floor: '#042f2e', accent: '#a7f3d0' }
      ];
    }

    var p = palettes[sceneIdx % palettes.length];

    if (sceneIdx === 0) {
      // Sala de estar alto padrão com janelão panorâmico, sofá e luminária
      return (
        '<svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">' +
        '<defs>' +
        '<linearGradient id="sg0" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + p.bg1 + '"/><stop offset="100%" stop-color="' + p.bg2 + '"/></linearGradient>' +
        '<radialGradient id="gl0" cx="65%" cy="28%" r="55%"><stop offset="0%" stop-color="' + p.glow + '" stop-opacity="0.45"/><stop offset="100%" stop-color="' + p.glow + '" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<rect width="600" height="800" fill="url(#sg0)"/>' +
        '<rect x="70" y="95" width="460" height="340" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.22)" stroke-width="4"/>' +
        '<rect x="85" y="110" width="210" height="310" fill="#1e3a5f" opacity="0.85"/>' +
        '<rect x="305" y="110" width="210" height="310" fill="#234873" opacity="0.85"/>' +
        '<!-- Skyline ao fundo -->' +
        '<rect x="105" y="250" width="45" height="170" fill="#0b132b" opacity="0.7"/>' +
        '<rect x="165" y="210" width="58" height="210" fill="#0b132b" opacity="0.65"/>' +
        '<rect x="325" y="230" width="65" height="190" fill="#0b132b" opacity="0.7"/>' +
        '<rect x="410" y="190" width="70" height="230" fill="#0b132b" opacity="0.6"/>' +
        '<circle cx="430" cy="175" r="36" fill="' + p.accent + '" opacity="0.75"/>' +
        '<rect width="600" height="800" fill="url(#gl0)"/>' +
        '<!-- Piso de madeira -->' +
        '<polygon points="0,520 600,520 600,800 0,800" fill="' + p.floor + '"/>' +
        '<line x1="0" y1="520" x2="600" y2="520" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>' +
        '<!-- Sofá moderno -->' +
        '<rect x="88" y="455" width="424" height="115" rx="22" fill="#e2e8f0" opacity="0.92"/>' +
        '<rect x="108" y="425" width="180" height="65" rx="14" fill="#cbd5e1"/>' +
        '<rect x="312" y="425" width="180" height="65" rx="14" fill="#cbd5e1"/>' +
        '<rect x="125" y="470" width="350" height="62" rx="12" fill="#f8fafc"/>' +
        '<!-- Mesa de centro -->' +
        '<rect x="175" y="595" width="250" height="32" rx="10" fill="#94a3b8" opacity="0.85"/>' +
        '<rect x="200" y="627" width="14" height="44" fill="#475569"/>' +
        '<rect x="386" y="627" width="14" height="44" fill="#475569"/>' +
        '<!-- Lustre pendente -->' +
        '<line x1="300" y1="0" x2="300" y2="120" stroke="#fbbf24" stroke-width="3"/>' +
        '<ellipse cx="300" cy="128" rx="76" ry="12" fill="#fde68a" opacity="0.85"/>' +
        '</svg>'
      );
    }

    if (sceneIdx === 1) {
      // Cozinha gourmet com ilha de mármore
      return (
        '<svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">' +
        '<defs>' +
        '<linearGradient id="sg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + p.bg1 + '"/><stop offset="100%" stop-color="' + p.bg2 + '"/></linearGradient>' +
        '<radialGradient id="gl1" cx="50%" cy="22%" r="55%"><stop offset="0%" stop-color="' + p.glow + '" stop-opacity="0.32"/><stop offset="100%" stop-color="' + p.glow + '" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<rect width="600" height="800" fill="url(#sg1)"/>' +
        '<rect width="600" height="800" fill="url(#gl1)"/>' +
        '<!-- Armários planejados -->' +
        '<rect x="55" y="135" width="490" height="130" rx="8" fill="#334155" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>' +
        '<line x1="218" y1="135" x2="218" y2="265" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>' +
        '<line x1="382" y1="135" x2="382" y2="265" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>' +
        '<!-- Fita LED sob armário -->' +
        '<rect x="65" y="268" width="470" height="6" rx="3" fill="#fde68a" opacity="0.9"/>' +
        '<!-- Bancada fundo -->' +
        '<rect x="55" y="340" width="490" height="170" fill="#1e293b"/>' +
        '<rect x="55" y="332" width="490" height="16" fill="#e2e8f0"/>' +
        '<!-- Piso porcelanato -->' +
        '<rect x="0" y="510" width="600" height="290" fill="' + p.floor + '"/>' +
        '<!-- Ilha de Mármore Central (fiel sem deformação!) -->' +
        '<rect x="92" y="455" width="416" height="150" rx="10" fill="#f1f5f9"/>' +
        '<path d="M110,485 Q230,520 340,475 T490,545" stroke="#cbd5e1" stroke-width="4" fill="none"/>' +
        '<path d="M140,565 Q280,535 460,585" stroke="#cbd5e1" stroke-width="3" fill="none"/>' +
        '<rect x="86" y="446" width="428" height="18" rx="4" fill="#ffffff"/>' +
        '<!-- Pendentes modernos -->' +
        '<line x1="200" y1="0" x2="200" y2="195" stroke="#94a3b8" stroke-width="2"/>' +
        '<circle cx="200" cy="205" r="18" fill="#fef08a"/>' +
        '<line x1="400" y1="0" x2="400" y2="195" stroke="#94a3b8" stroke-width="2"/>' +
        '<circle cx="400" cy="205" r="18" fill="#fef08a"/>' +
        '</svg>'
      );
    }

    if (sceneIdx === 2) {
      // Suíte Master
      return (
        '<svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">' +
        '<defs>' +
        '<linearGradient id="sg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + p.bg1 + '"/><stop offset="100%" stop-color="' + p.bg2 + '"/></linearGradient>' +
        '<radialGradient id="gl2" cx="50%" cy="38%" r="55%"><stop offset="0%" stop-color="' + p.glow + '" stop-opacity="0.34"/><stop offset="100%" stop-color="' + p.glow + '" stop-opacity="0"/></radialGradient>' +
        '</defs>' +
        '<rect width="600" height="800" fill="url(#sg2)"/>' +
        '<rect width="600" height="800" fill="url(#gl2)"/>' +
        '<!-- Painel ripado de madeira -->' +
        '<rect x="75" y="170" width="450" height="275" rx="10" fill="#44332a" opacity="0.9"/>' +
        '<rect x="95" y="170" width="12" height="275" fill="#2e211b" opacity="0.5"/>' +
        '<rect x="145" y="170" width="12" height="275" fill="#2e211b" opacity="0.5"/>' +
        '<rect x="195" y="170" width="12" height="275" fill="#2e211b" opacity="0.5"/>' +
        '<rect x="245" y="170" width="12" height="275" fill="#2e211b" opacity="0.5"/>' +
        '<rect x="345" y="170" width="12" height="275" fill="#2e211b" opacity="0.5"/>' +
        '<rect x="395" y="170" width="12" height="275" fill="#2e211b" opacity="0.5"/>' +
        '<rect x="445" y="170" width="12" height="275" fill="#2e211b" opacity="0.5"/>' +
        '<rect x="495" y="170" width="12" height="275" fill="#2e211b" opacity="0.5"/>' +
        '<!-- Piso -->' +
        '<rect x="0" y="510" width="600" height="290" fill="' + p.floor + '"/>' +
        '<!-- Cama King -->' +
        '<rect x="115" y="395" width="370" height="90" rx="16" fill="#e2e8f0"/>' +
        '<rect x="145" y="415" width="135" height="52" rx="12" fill="#ffffff"/>' +
        '<rect x="320" y="415" width="135" height="52" rx="12" fill="#ffffff"/>' +
        '<rect x="95" y="468" width="410" height="145" rx="18" fill="#f8fafc"/>' +
        '<rect x="95" y="545" width="410" height="68" rx="14" fill="#6366f1" opacity="0.72"/>' +
        '<!-- Abajures quentes -->' +
        '<circle cx="95" cy="365" r="24" fill="#fde68a" opacity="0.88"/>' +
        '<circle cx="505" cy="365" r="24" fill="#fde68a" opacity="0.88"/>' +
        '</svg>'
      );
    }

    // Scene 3: Varanda Gourmet ao Pôr do Sol
    return (
      '<svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">' +
      '<defs>' +
      '<linearGradient id="sg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + p.bg1 + '"/><stop offset="58%" stop-color="' + p.bg2 + '"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>' +
      '<radialGradient id="sun3" cx="50%" cy="42%" r="42%"><stop offset="0%" stop-color="#fde047" stop-opacity="0.85"/><stop offset="50%" stop-color="#fb923c" stop-opacity="0.35"/><stop offset="100%" stop-color="#fb923c" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<rect width="600" height="800" fill="url(#sg3)"/>' +
      '<rect width="600" height="800" fill="url(#sun3)"/>' +
      '<circle cx="300" cy="335" r="64" fill="#fef08a" opacity="0.9"/>' +
      '<!-- Horizonte cidade Jardins -->' +
      '<rect x="20" y="340" width="70" height="170" fill="#0f172a" opacity="0.8"/>' +
      '<rect x="110" y="295" width="82" height="215" fill="#0f172a" opacity="0.75"/>' +
      '<rect x="220" y="355" width="60" height="155" fill="#0f172a" opacity="0.7"/>' +
      '<rect x="330" y="310" width="90" height="200" fill="#0f172a" opacity="0.75"/>' +
      '<rect x="445" y="270" width="85" height="240" fill="#0f172a" opacity="0.82"/>' +
      '<!-- Guarda-corpo de vidro -->' +
      '<rect x="0" y="455" width="600" height="115" fill="rgba(255,255,255,0.14)"/>' +
      '<line x1="0" y1="455" x2="600" y2="455" stroke="#e2e8f0" stroke-width="5"/>' +
      '<!-- Deck da varanda -->' +
      '<rect x="0" y="570" width="600" height="230" fill="#2c211b"/>' +
      '<!-- Mesa varanda gourmet + plantas -->' +
      '<rect x="165" y="520" width="270" height="24" rx="8" fill="#d6d3d1"/>' +
      '<circle cx="72" cy="515" r="46" fill="#059669" opacity="0.85"/>' +
      '<circle cx="528" cy="510" r="52" fill="#10b981" opacity="0.8"/>' +
      '</svg>'
    );
  }

  function buildAvatarSvg(isFull) {
    var size = isFull ? 'width:155px;height:175px;' : 'width:70px;height:86px;';
    return (
      '<svg viewBox="0 0 120 140" style="' + size + 'display:block">' +
      '<defs><linearGradient id="avSuit" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>' +
      '<!-- Ombros / Blazer executivo -->' +
      '<path d="M12,140 C16,102 36,92 60,92 C84,92 104,102 108,140 Z" fill="url(#avSuit)"/>' +
      '<polygon points="48,92 60,118 72,92" fill="#f8fafc"/>' +
      '<polygon points="57,104 63,104 61,130 59,130" fill="#10b981"/>' +
      '<!-- Pescoço e Rosto -->' +
      '<rect x="51" y="75" width="18" height="20" rx="6" fill="#e2b493"/>' +
      '<ellipse cx="60" cy="54" rx="24" ry="28" fill="#f1c5a4"/>' +
      '<!-- Cabelo -->' +
      '<path d="M35,50 C34,26 50,18 65,20 C82,22 87,34 85,50 C81,38 74,33 60,33 C46,33 39,40 35,50 Z" fill="#1e293b"/>' +
      '<!-- Olhos e sorriso -->' +
      '<circle cx="51" cy="52" r="2.7" fill="#0f172a"/>' +
      '<circle cx="69" cy="52" r="2.7" fill="#0f172a"/>' +
      '<path d="M51,65 Q60,73 69,65" stroke="#7c2d12" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  // =========================================================================
  // 5. renderSimulator(container, options) — CORAÇÃO CLICÁVEL DO MVP
  // =========================================================================

  var activeCleanup = null;

  window.FabricaMVP.renderSimulator = function (container, options) {
    if (!container) return;
    ensureStyles();

    // Limpa timers de renderizações anteriores
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }

    var data = getNormalizedData();
    var opts = options || {};

    // Normaliza presetPackage vindo da Landing Page
    var initialPkg = 'completo';
    if (opts.presetPackage) {
      var norm = String(opts.presetPackage).toLowerCase();
      if (norm === 'essencial' || norm === 'pro' || norm === 'completo') {
        initialPkg = norm;
      }
    }

    var defaultBrand = BRAND_PRESETS.habitese;

    // Estado completo do simulador
    var state = {
      brandId: 'habitese',
      packageId: initialPkg,
      title: data.sampleProperty.title || defaultBrand.defaultTitle,
      neighborhood: data.sampleProperty.neighborhood || defaultBrand.defaultNeighborhood,
      price: data.sampleProperty.price || defaultBrand.defaultPrice,
      details: data.sampleProperty.details || defaultBrand.defaultDetails,
      useAvatar: initialPkg !== 'essencial',
      avatarMode: 'pip', // 'pip' | 'fullscreen'
      consentChecked: true,
      complianceBlocked: false,

      // Pipeline state
      pipelineStatus: 'idle', // 'idle' | 'running' | 'done'
      pipelineProgress: 0,
      activeStepIndex: -1,
      completedSteps: {},
      logs: [],
      qgState: [
        { id: 1, room: 'Sala de Estar', camera: 'Dolly In suave', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Aguardando M2' },
        { id: 2, room: 'Cozinha Gourmet', camera: 'Pan Ilha Mármore', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Aguardando M2' },
        { id: 3, room: 'Suíte Master', camera: 'Tilt Luz Natural', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Aguardando M2' },
        { id: 4, room: 'Varanda & Vista', camera: 'Pull Back Pôr do Sol', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Aguardando M2' }
      ],
      idempotencyKey: generateIdempotencyKey('habitese', initialPkg),
      billedGpuSeconds: 0,
      estimatedOrderCostBrl: 0,

      // Player state (vídeo MP4 real Google Flow)
      activeVideoId: 'casa', // 'casa' | 'loteamento' | 'apresentadora'
      isMuted: true,
      aspect: '9:16', // '9:16' | '16:9'
      isPlaying: false,
      currentTime: 0,
      duration: 24,
      sideTab: 'script', // 'script' | 'seo' | 'kit'
      captionNetwork: 'instagram',

      // Approval queue & Scoreboard
      queueItems: [],
      scoreboard: data.scoreboard48h.map(function (s) {
        return Object.assign({}, s, { reposted: false });
      })
    };

    var pipelineTimers = [];
    var playerInterval = null;

    function clearPipelineTimers() {
      pipelineTimers.forEach(function (t) {
        clearTimeout(t);
      });
      pipelineTimers = [];
    }

    function getActiveClip() {
      return (
        SIM_VIDEO_CLIPS.find(function (c) {
          return c.id === state.activeVideoId;
        }) || SIM_VIDEO_CLIPS[0]
      );
    }

    function pauseStageVideo() {
      var vid = container.querySelector('#sim-real-video');
      if (vid && typeof vid.pause === 'function') {
        try {
          vid.pause();
        } catch (e) { /* silencioso */ }
      }
    }

    function stopPlayerTimer() {
      if (playerInterval) {
        clearInterval(playerInterval);
        playerInterval = null;
      }
      pauseStageVideo();
      state.isPlaying = false;
    }

    activeCleanup = function () {
      clearPipelineTimers();
      stopPlayerTimer();
    };

    function getSelectedPackage() {
      return (
        data.packages.find(function (p) {
          return p.id === state.packageId;
        }) || data.packages[2]
      );
    }

    function getBrand() {
      return BRAND_PRESETS[state.brandId] || BRAND_PRESETS.habitese;
    }

    function getScenesContent() {
      var b = getBrand();
      var t = state.title || b.defaultTitle;
      var loc = state.neighborhood || b.defaultNeighborhood;
      var pr = state.price || b.defaultPrice;
      if (state.brandId === 'tiktok_shop') {
        return [
          {
            room: 'Cena 1 · Gancho 3s',
            start: 0,
            end: 6,
            caption: 'Olha como essa ' + t + ' transforma qualquer ambiente na hora!',
            highlight: 'transforma qualquer ambiente'
          },
          {
            room: 'Cena 2 · Detalhe Real',
            start: 6,
            end: 12,
            caption: 'Qualidade validada sem distorção: ' + state.details + '.',
            highlight: 'sem distorção'
          },
          {
            room: 'Cena 3 · Uso no Dia a Dia',
            start: 12,
            end: 18,
            caption: 'Sem fio, recarregável e com ' + loc + ' direto pelo link.',
            highlight: loc
          },
          {
            room: 'Cena 4 · Oferta + CTA',
            start: 18,
            end: 24,
            caption: 'Hoje por apenas ' + pr + '. Toque no carrinho laranja antes que acabe!',
            highlight: pr
          }
        ];
      }
      return [
        {
          room: 'Cena 1 · Sala de Estar',
          start: 0,
          end: 6,
          caption: 'Conheça o ' + t + ' em ' + loc + ': luz natural e amplitude real.',
          highlight: loc
        },
        {
          room: 'Cena 2 · Cozinha Gourmet',
          start: 6,
          end: 12,
          caption: 'Cozinha integrada com ilha de mármore — 100% fiel às fotos reais do imóvel.',
          highlight: '100% fiel às fotos reais'
        },
        {
          room: 'Cena 3 · Suíte Master',
          start: 12,
          end: 18,
          caption: state.details + ' pensados para conforto absoluto.',
          highlight: 'conforto absoluto'
        },
        {
          room: 'Cena 4 · Varanda & Visita',
          start: 18,
          end: 24,
          caption: 'Disponível por ' + pr + '. Toque no WhatsApp e agende sua visita hoje!',
          highlight: pr
        }
      ];
    }

    function buildSocialCaptions() {
      var b = getBrand();
      var slug = slugify(state.title);
      var seoUrl = 'habitese.com.br/imoveis/' + slug;
      return {
        instagram:
          '✨ ' + state.title + ' — ' + state.neighborhood + '\n' +
          '💰 ' + state.price + ' | ' + state.details + '\n\n' +
          'Tour produzido com qualidade cinematográfica e fiel às fotos reais do imóvel.\n' +
          '📲 Comente "VISITA" ou chame no link da bio para agendar!\n\n' +
          '#' + b.shortName.replace(/\s+/g, '') + ' #ImoveisAltoPadrao #TourVirtual #MercadoImobiliario',
        tiktok:
          'Tour de 24s por dentro desse imóvel em ' + state.neighborhood + ' 👀✨\n' +
          state.title + ' (' + state.price + '). Você moraria aqui?\n' +
          'Link da ficha completa + WhatsApp na bio! #imoveis #decoracao #tourimovel',
        youtube:
          state.title + ' | Tour Completo em ' + state.neighborhood + ' (' + state.price + ')\n\n' +
          'Detalhes: ' + state.details + '.\n' +
          'Ficha técnica e fotos oficiais em: https://' + seoUrl + '\n' +
          'Agende sua visita pelo WhatsApp na descrição.'
      };
    }

    function buildMetaAdsPayload(override) {
      var ov = override || {};
      var b = getBrand();
      var isHousing = typeof ov.isHousing === 'boolean' ? ov.isHousing : b.isHousing;
      var brandName = ov.brandName || b.shortName;
      var itemTitle = ov.title || state.title;
      var slug = slugify(itemTitle);
      return {
        api: 'Meta Marketing API v27.0 (Oficial)',
        campaign: {
          name: '[RASCUNHO] ' + brandName + ' - ' + itemTitle.slice(0, 32),
          objective: isHousing ? 'OUTCOME_LEADS' : 'OUTCOME_SALES',
          status: 'PAUSED',
          special_ad_categories: isHousing ? ['HOUSING'] : [],
          special_ad_category_country: ['BR']
        },
        ad_set: {
          status: 'PAUSED',
          daily_budget_brl: 35.00,
          billing_event: 'IMPRESSIONS',
          targeting_note: isHousing
            ? 'Política HOUSING aplicada: raio mínimo 15 km, sem segmentação por idade/gênero/CEP restrito.'
            : 'Público amplo Brasil 18+ (política padrão de anúncios).'
        },
        creative: {
          video_asset: 'r2://fabrica-videos/' + (ov.brandSlug || state.brandId) + '/' + slug + '_9x16.mp4',
          destination_url: isHousing
            ? 'https://habitese.com.br/imoveis/' + slug
            : 'https://ofertas.fabricadevideos.com.br/' + slug,
          cta: isHousing ? 'WHATSAPP_MESSAGE' : 'SHOP_NOW',
          ai_disclosure: { is_ai_generated: true }
        },
        human_gate: 'VERBA R$ 0,00 — Requer ativação manual no Gerenciador de Anúncios.'
      };
    }

    function buildGoogleAdsPayload() {
      var b = getBrand();
      var slug = slugify(state.title);
      return {
        api: 'Google Ads API (Oficial)',
        campaign: {
          name: '[RASCUNHO] ' + b.shortName + ' - ' + state.neighborhood,
          advertising_channel_type: 'DEMAND_GEN',
          status: 'PAUSED',
          policy_compliance: b.isHousing
            ? 'Housing Policy (Imóveis — sem segmentação demográfica/CEP restrito)'
            : 'Política padrão de anúncios'
        },
        budget: {
          amount_brl_day: 30.00,
          delivery_method: 'STANDARD'
        },
        ad_group_ad: {
          status: 'PAUSED',
          final_url: b.isHousing
            ? 'https://habitese.com.br/imoveis/' + slug
            : 'https://ofertas.fabricadevideos.com.br/' + slug,
          video_assets: ['9x16_shorts.mp4', '16x9_youtube.mp4'],
          synthetic_media_disclosure: true
        },
        human_gate: 'VERBA R$ 0,00 — Entra PAUSADO; humano revisa e ativa no painel.'
      };
    }

    function createInitialQueue() {
      var caps = buildSocialCaptions();
      var b = getBrand();
      return [
        {
          id: 'q-ig',
          kind: 'social',
          channel: 'Instagram Reels',
          apiLabel: 'Meta Graph API Oficial',
          complianceTag: 'is_ai_generated=true',
          complianceStyle: 'badge-indigo',
          schedule: 'Sugestão: Hoje às 18:30',
          caption: caps.instagram,
          status: 'pending',
          approveLabel: 'Aprovar e Agendar'
        },
        {
          id: 'q-tt',
          kind: 'social',
          channel: 'TikTok',
          apiLabel: 'Content Posting API · Modo Rascunho/Auditoria',
          complianceTag: 'is_aigc: true',
          complianceStyle: 'badge-amber',
          schedule: 'Envia para caixa de rascunhos até auditoria comercial',
          caption: caps.tiktok,
          status: 'pending',
          approveLabel: 'Aprovar e Agendar'
        },
        {
          id: 'q-yt',
          kind: 'social',
          channel: 'YouTube Shorts',
          apiLabel: 'YouTube Data API v3 Oficial',
          complianceTag: 'containsSyntheticMedia: true',
          complianceStyle: 'badge-indigo',
          schedule: 'Sugestão: Hoje às 19:15 (9:16 + link 16:9)',
          caption: caps.youtube,
          status: 'pending',
          approveLabel: 'Aprovar e Agendar'
        },
        {
          id: 'q-meta-ads',
          kind: 'ads',
          channel: 'Meta Ads (Rascunho)',
          apiLabel: 'Marketing API v27.0 · Trava R$ 0,00 gasto automático',
          complianceTag: b.isHousing
            ? 'status: "PAUSED" · special_ad_categories: ["HOUSING"]'
            : 'status: "PAUSED" · special_ad_categories: [] (Padrão)',
          complianceStyle: 'badge-green',
          schedule: 'R$ 0 de verba é gasto sem seu clique final no Gerenciador de Anúncios.',
          payload: buildMetaAdsPayload(),
          status: 'pending',
          approveLabel: 'Enviar como PAUSADO para Meta Ads'
        },
        {
          id: 'q-google-ads',
          kind: 'ads',
          channel: 'Google Ads (Rascunho)',
          apiLabel: b.isHousing
            ? 'Google Ads API · Política Housing aplicada'
            : 'Google Ads API · Política Padrão aplicada',
          complianceTag: b.isHousing
            ? 'status: "PAUSED" · Política Housing'
            : 'status: "PAUSED" · Política Padrão',
          complianceStyle: 'badge-green',
          schedule: 'R$ 0 de verba é gasto sem ativação manual no painel Google Ads.',
          payload: buildGoogleAdsPayload(),
          status: 'pending',
          approveLabel: 'Enviar como PAUSADO para Google Ads'
        }
      ];
    }

    state.queueItems = createInitialQueue();

    function getPipelineStepDefs() {
      var pkg = getSelectedPackage();
      var mods = pkg.modules || [];
      var hasM1 = state.useAvatar;
      var hasM9 = mods.indexOf('M9') !== -1;
      var hasM8 = mods.indexOf('M8') !== -1 || mods.indexOf('ADS') !== -1;

      return [
        {
          code: 'M6',
          name: 'Roteiro & Copy',
          tool: 'Groq / DeepSeek',
          active: true,
          logStart: 'M6 iniciando roteiro PT-BR + legendas IG/TikTok/YT + copy de anúncios...',
          logDone: 'M6 concluído: 4 cenas roteirizadas + 3 legendas nativas + copy de anúncio (custo LLM ~R$ 0,03).'
        },
        {
          code: 'M3',
          name: 'Voz PT-BR',
          tool: 'Qwen3-TTS / Kokoro-82M',
          active: true,
          logStart: 'M3 sintetizando narração PT-BR em 24 kHz (crédito grátis Modal Starter)...',
          logDone: 'M3 concluído: áudio PT-BR natural (24,0 s) com marcação de timestamps.'
        },
        {
          code: 'M2',
          name: 'Foto→Vídeo + Quality Gate',
          tool: 'Wan 2.2 + DINOv2/LPIPS/SSIM',
          active: true,
          isQualityGate: true,
          logStart: 'M2 animando 4 fotos reais na GPU (RunPod Serverless) + checagem Quality Gate...',
          logDone: 'M2 concluído: 4/4 cenas aprovadas após reprocessamento automático da Cena 2 (Cozinha Gourmet).'
        },
        {
          code: 'M1',
          name: 'Avatar Apresentador',
          tool: 'LongCat-Video-Avatar 1.6',
          active: hasM1,
          logStart:
            'M1 validando consent_id (' + data.sampleProperty.consentId + ') e sincronizando apresentador (' +
            (state.avatarMode === 'pip' ? 'PiP' : 'Tela Cheia') + ')...',
          logDone: 'M1 concluído: lip-sync em português sincronizado e salvo no Cloudflare R2.'
        },
        {
          code: 'M5',
          name: 'Montagem Final',
          tool: 'FFmpeg + HyperFrames v0.10.1',
          active: true,
          logStart: 'M5 montando na VPS (custo GPU R$ 0): versões 9:16 e 16:9 + legendas + CTA...',
          logDone: 'M5 concluído: arquivos 9:16 (1080×1920) e 16:9 (1920×1080) publicados no R2 (egress R$ 0).'
        },
        {
          code: 'M9',
          name: 'Site SEO Astro',
          tool: 'Astro + Cloudflare Pages',
          active: hasM9,
          logStart: 'M9 gerando página estática SEO + Schema RealEstateListing + Sitemap...',
          logDone: 'M9 concluído: página publicada no Cloudflare Pages (Core Web Vitals 99/100 · custo R$ 0/mês).'
        },
        {
          code: 'M8',
          name: 'Social & Ads (PAUSED)',
          tool: 'APIs Oficiais + Trava Humana',
          active: hasM8,
          logStart: 'M8 montando fila de aprovação com selos de IA e rascunhos PAUSED (Meta HOUSING + Google)...',
          logDone: 'M8 concluído: 5 itens prontos na Fila de Aprovação Humana. Nenhuma verba gasta!'
        }
      ];
    }

    function pushLog(text, level) {
      var now = new Date();
      var ts =
        String(now.getHours()).padStart(2, '0') + ':' +
        String(now.getMinutes()).padStart(2, '0') + ':' +
        String(now.getSeconds()).padStart(2, '0');
      state.logs.push({ time: ts, text: text, level: level || 'info' });
    }

    // =========================================================================
    // 6. EXECUÇÃO DO PIPELINE PASSO A PASSO (~4,6 SEGUNDOS)
    // =========================================================================

    function runPipeline() {
      // Trava real de compliance — Regra Inegociável #2
      if (state.useAvatar && !state.consentChecked) {
        state.complianceBlocked = true;
        renderAll();
        toast(
          'BLOQUEADO (Regra Inegociável #2): Marque a autorização de rosto e voz (consent_id) antes de gerar Avatar.',
          'error'
        );
        var box = container.querySelector('#sim-compliance-box');
        if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      state.complianceBlocked = false;
      clearPipelineTimers();
      stopPlayerTimer();

      var pkg = getSelectedPackage();
      state.pipelineStatus = 'running';
      state.pipelineProgress = 4;
      state.activeStepIndex = 0;
      state.completedSteps = {};
      state.logs = [];
      state.idempotencyKey = generateIdempotencyKey(state.brandId, state.packageId);
      state.billedGpuSeconds = 0;
      state.estimatedOrderCostBrl = 0;
      state.queueItems = createInitialQueue();
      state.qgState = [
        { id: 1, room: 'Sala de Estar', camera: 'Dolly In suave', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Na fila...' },
        { id: 2, room: 'Cozinha Gourmet', camera: 'Pan Ilha Mármore', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Na fila...' },
        { id: 3, room: 'Suíte Master', camera: 'Tilt Luz Natural', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Na fila...' },
        { id: 4, room: 'Varanda & Vista', camera: 'Pull Back Pôr do Sol', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Na fila...' }
      ];

      pushLog(
        'Pedido registrado [' + pkg.shortName.toUpperCase() + '] · idempotency_key=' + state.idempotencyKey,
        'info'
      );
      if (state.useAvatar) {
        pushLog('Compliance OK: consent_id=' + data.sampleProperty.consentId + ' verificado (Regra #2).', 'ok');
      }
      renderAll();

      var steps = getPipelineStepDefs();
      var activeSteps = steps.filter(function (s) {
        return s.active;
      });

      var totalActive = activeSteps.length;
      var targetGpuSec = state.useAvatar ? Math.max(pkg.gpuSeconds, 118) : 48;
      var targetCostBrl = state.useAvatar ? Math.max(pkg.estimatedGpuCostBrl, 2.20) : 0.90;
      if (state.packageId === 'completo' && state.useAvatar) {
        targetGpuSec = 126;
        targetCostBrl = 2.50;
      }

      var cursorMs = 150;

      activeSteps.forEach(function (step, idx) {
        var stepDur = step.isQualityGate ? 1350 : 580;

        pipelineTimers.push(
          setTimeout(function () {
            if (!container.querySelector('#sim-pipeline-body')) {
              clearPipelineTimers();
              stopPlayerTimer();
              return;
            }
            state.activeStepIndex = idx;
            state.pipelineProgress = Math.round(((idx + 0.3) / totalActive) * 100);
            pushLog(step.logStart, 'info');
            updatePipelineDom();
          }, cursorMs)
        );

        // Animação detalhada do Quality Gate dentro de M2
        if (step.isQualityGate) {
          pipelineTimers.push(
            setTimeout(function () {
              if (!container.querySelector('#sim-pipeline-body')) {
                clearPipelineTimers();
                stopPlayerTimer();
                return;
              }
              state.qgState[0] = {
                id: 1, room: 'Sala de Estar', camera: 'Dolly In suave', status: 'pass',
                dino: '0.94', lpips: '0.08', ssim: '0.92', note: 'Aprovada (fidelidade alta)'
              };
              state.qgState[1] = {
                id: 2, room: 'Cozinha Gourmet', camera: 'Pan Ilha Mármore', status: 'fail',
                dino: '0.71', lpips: '0.31', ssim: '0.74', note: 'REPROVADA: deformação na ilha!'
              };
              state.billedGpuSeconds = Math.round(targetGpuSec * 0.35);
              state.estimatedOrderCostBrl = +(targetCostBrl * 0.35).toFixed(2);
              pushLog(
                '⚠️ Quality Gate BLOQUEOU Cena 2 (Cozinha Gourmet): DINOv2 0.71 < 0.85 (deformação de móvel detectada). Reprocessando com controle de câmera...',
                'err'
              );
              updatePipelineDom();
            }, cursorMs + 420)
          );

          pipelineTimers.push(
            setTimeout(function () {
              if (!container.querySelector('#sim-pipeline-body')) {
                clearPipelineTimers();
                stopPlayerTimer();
                return;
              }
              state.qgState[1] = {
                id: 2, room: 'Cozinha Gourmet', camera: 'Ken Burns + I2V Fiel', status: 'fixed',
                dino: '0.96', lpips: '0.06', ssim: '0.95', note: 'Substituída automaticamente ✓'
              };
              state.qgState[2] = {
                id: 3, room: 'Suíte Master', camera: 'Tilt Luz Natural', status: 'pass',
                dino: '0.93', lpips: '0.09', ssim: '0.91', note: 'Aprovada (fidelidade alta)'
              };
              state.qgState[3] = {
                id: 4, room: 'Varanda & Vista', camera: 'Pull Back Pôr do Sol', status: 'pass',
                dino: '0.95', lpips: '0.07', ssim: '0.94', note: 'Aprovada (fidelidade alta)'
              };
              state.billedGpuSeconds = Math.round(targetGpuSec * 0.65);
              state.estimatedOrderCostBrl = +(targetCostBrl * 0.65).toFixed(2);
              pushLog(
                '✅ Cena 2 reprocessada e APROVADA (DINOv2 0.96 · LPIPS 0.06 · SSIM 0.95). Nenhuma foto distorcida vai ao ar!',
                'ok'
              );
              updatePipelineDom();
            }, cursorMs + 980)
          );
        }

        cursorMs += stepDur;

        pipelineTimers.push(
          setTimeout(function () {
            if (!container.querySelector('#sim-pipeline-body')) {
              clearPipelineTimers();
              stopPlayerTimer();
              return;
            }
            state.completedSteps[step.code] = true;
            state.pipelineProgress = Math.round(((idx + 1) / totalActive) * 100);
            state.billedGpuSeconds = Math.round(targetGpuSec * ((idx + 1) / totalActive));
            state.estimatedOrderCostBrl = +(targetCostBrl * ((idx + 1) / totalActive)).toFixed(2);
            pushLog(step.logDone, 'ok');

            if (idx === totalActive - 1) {
              state.pipelineStatus = 'done';
              state.pipelineProgress = 100;
              state.billedGpuSeconds = targetGpuSec;
              state.estimatedOrderCostBrl = targetCostBrl;
              pushLog(
                '🏁 Pipeline finalizado! Vídeo 9:16 + 16:9, Kit do Cliente e Fila de Aprovação prontos.',
                'ok'
              );
              renderAll();
              startPlayback(true);
              toast('Pipeline concluído! Vídeo gerado e fila de aprovação pronta.', 'success');
            } else {
              updatePipelineDom();
            }
          }, cursorMs)
        );
      });
    }

    function resetSimulation() {
      clearPipelineTimers();
      stopPlayerTimer();
      var b = BRAND_PRESETS.habitese;
      state.brandId = 'habitese';
      state.packageId = initialPkg;
      state.title = data.sampleProperty.title || b.defaultTitle;
      state.neighborhood = data.sampleProperty.neighborhood || b.defaultNeighborhood;
      state.price = data.sampleProperty.price || b.defaultPrice;
      state.details = data.sampleProperty.details || b.defaultDetails;
      state.useAvatar = initialPkg !== 'essencial';
      state.avatarMode = 'pip';
      state.consentChecked = true;
      state.complianceBlocked = false;
      state.pipelineStatus = 'idle';
      state.pipelineProgress = 0;
      state.activeStepIndex = -1;
      state.completedSteps = {};
      state.logs = [];
      state.billedGpuSeconds = 0;
      state.estimatedOrderCostBrl = 0;
      state.idempotencyKey = generateIdempotencyKey('habitese', initialPkg);
      state.activeVideoId = 'casa';
      state.isMuted = true;
      state.currentTime = 0;
      state.qgState = [
        { id: 1, room: 'Sala de Estar', camera: 'Dolly In suave', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Aguardando M2' },
        { id: 2, room: 'Cozinha Gourmet', camera: 'Pan Ilha Mármore', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Aguardando M2' },
        { id: 3, room: 'Suíte Master', camera: 'Tilt Luz Natural', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Aguardando M2' },
        { id: 4, room: 'Varanda & Vista', camera: 'Pull Back Pôr do Sol', status: 'pending', dino: '—', lpips: '—', ssim: '—', note: 'Aguardando M2' }
      ];
      state.queueItems = createInitialQueue();
      state.scoreboard = data.scoreboard48h.map(function (s) {
        return Object.assign({}, s, { reposted: false });
      });
      renderAll();
      toast('Simulador resetado para o imóvel-piloto da Habitese.', 'info');
    }

    // =========================================================================
    // 7. MOTOR DE REPRODUÇÃO DO PLAYER DE VÍDEO REAL MP4 (PLAY/PAUSE/CENAS)
    // =========================================================================

    function syncVideoSeek(ratio) {
      var vid = container.querySelector('#sim-real-video');
      if (vid && isFinite(vid.duration) && vid.duration > 0.5) {
        try {
          vid.currentTime = Math.max(0, Math.min(vid.duration - 0.05, ratio * vid.duration));
        } catch (e) { /* ignora antes de metadata carregar */ }
      }
    }

    function startPlayback(fromZero) {
      if (fromZero) {
        state.currentTime = 0;
        syncVideoSeek(0);
      }
      if (playerInterval) clearInterval(playerInterval);
      state.isPlaying = true;

      var vid = container.querySelector('#sim-real-video');
      if (vid) {
        vid.muted = !!state.isMuted;
        if (typeof vid.play === 'function') {
          try {
            var p = vid.play();
            if (p && typeof p.catch === 'function') {
              p.catch(function () {
                // Se o navegador bloqueou autoplay com som, garante reprodução silenciosa
                if (!vid.muted) {
                  state.isMuted = true;
                  vid.muted = true;
                  try { vid.play().catch(function () {}); } catch (e2) {}
                  updatePlayerVisuals();
                }
              });
            }
          } catch (e) { /* ambientes sem player de mídia */ }
        }
      }

      updatePlayerVisuals();
      playerInterval = setInterval(function () {
        if (!container.querySelector('#sim-video-stage')) {
          stopPlayerTimer();
          return;
        }
        state.currentTime += 0.25;
        if (state.currentTime >= state.duration) {
          state.currentTime = 0;
        }
        updatePlayerVisuals();
      }, 250);
    }

    function togglePlayback() {
      if (state.isPlaying) {
        stopPlayerTimer();
        updatePlayerVisuals();
      } else {
        startPlayback(false);
      }
    }

    function updatePlayerVisuals() {
      var stage = container.querySelector('#sim-video-stage');
      if (!stage) return;

      var scenes = getScenesContent();
      var sceneIdx = Math.min(3, Math.floor((state.currentTime / state.duration) * 4));
      var currentScene = scenes[sceneIdx] || scenes[0];
      var isPresenterVideo = state.activeVideoId === 'apresentadora';

      stage.classList.toggle('is-playing', state.isPlaying);

      var tag = stage.querySelector('#sim-ov-scene-tag');
      if (tag) {
        tag.textContent = isPresenterVideo ? 'Apresentadora Real PT-BR' : currentScene.room;
      }

      var cap = stage.querySelector('#sim-ov-caption-text');
      if (cap) {
        var safeText = escapeHtml(currentScene.caption);
        var hi = escapeHtml(currentScene.highlight);
        cap.innerHTML = safeText.replace(hi, '<span class="sim-caption-hi">' + hi + '</span>');
      }

      var cta = stage.querySelector('#sim-ov-cta');
      if (cta) cta.classList.toggle('is-finale', sceneIdx === 3);

      // Avatar PiP / Tela Cheia usa foto real; oculta quando o vídeo principal já é a Apresentadora PT-BR
      var avFull = stage.querySelector('#sim-avatar-full');
      if (avFull) {
        var showFull =
          !isPresenterVideo &&
          state.useAvatar &&
          state.avatarMode === 'fullscreen' &&
          (sceneIdx === 0 || sceneIdx === 3);
        avFull.style.display = showFull ? 'flex' : 'none';
      }
      var avPip = stage.querySelector('#sim-avatar-pip');
      var showPip =
        !isPresenterVideo &&
        state.useAvatar &&
        (state.avatarMode === 'pip' ||
          (state.avatarMode === 'fullscreen' && sceneIdx !== 0 && sceneIdx !== 3));
      if (avPip) {
        avPip.style.display = showPip ? 'flex' : 'none';
      }
      var capWrap = stage.querySelector('.sim-ov-captions');
      if (capWrap) {
        capWrap.classList.toggle('has-pip', showPip);
      }

      var playBtn = container.querySelector('#sim-btn-play');
      if (playBtn) playBtn.textContent = state.isPlaying ? '⏸ Pausar' : '▶ Reproduzir MP4';

      var muteBtn = container.querySelector('#sim-btn-mute');
      if (muteBtn) muteBtn.textContent = state.isMuted ? '🔇 Ativar Som' : '🔊 Som Ativo';

      var timeEl = container.querySelector('#sim-player-time');
      if (timeEl) timeEl.textContent = formatClock(state.currentTime) + ' / ' + formatClock(state.duration);

      var fill = container.querySelector('#sim-scrubber-fill');
      if (fill) fill.style.width = Math.min(100, (state.currentTime / state.duration) * 100) + '%';

      var pills = container.querySelectorAll('.sim-scene-pill');
      pills.forEach(function (p, i) {
        p.classList.toggle('is-active', i === sceneIdx);
      });

      var scriptLines = container.querySelectorAll('.sim-script-line');
      scriptLines.forEach(function (line, i) {
        line.classList.toggle('is-now', i === sceneIdx);
      });
    }

    // =========================================================================
    // 8. ATUALIZAÇÃO LEVE DO PAINEL 2 DURANTE A ANIMAÇÃO DO PIPELINE
    // =========================================================================

    function renderPipelineInnerHtml() {
      var steps = getPipelineStepDefs();
      var activeCount = 0;
      var stepCards = steps
        .map(function (s) {
          var cls = 'sim-agent-node';
          var statusText = 'Pronto para executar';
          if (!s.active) {
            cls += ' is-skipped';
            statusText = 'Fora deste pacote';
          } else {
            var myActiveIdx = activeCount++;
            if (state.completedSteps[s.code]) {
              cls += ' is-done';
              statusText = 'Concluído ✓';
            } else if (state.pipelineStatus === 'running' && state.activeStepIndex === myActiveIdx) {
              cls += ' is-running';
              statusText = 'Executando...';
            }
          }
          return (
            '<div class="' + cls + '">' +
            '<div class="sim-agent-head"><span>' + escapeHtml(s.code + ' · ' + s.name) + '</span><span class="sim-dot"></span></div>' +
            '<div class="sim-agent-status">' + escapeHtml(s.tool) + '<br><strong>' + escapeHtml(statusText) + '</strong></div>' +
            '</div>'
          );
        })
        .join('');

      var qgCards = state.qgState
        .map(function (c) {
          var cls = 'sim-qg-card';
          var badge = '<span class="badge">Pendente</span>';
          if (c.status === 'pass') {
            cls += ' qg-pass';
            badge = '<span class="badge badge-green">Aprovada</span>';
          } else if (c.status === 'fail') {
            cls += ' qg-fail';
            badge = '<span class="badge badge-red">Reprovada</span>';
          } else if (c.status === 'fixed') {
            cls += ' qg-fixed';
            badge = '<span class="badge badge-amber">Auto-corrigida</span>';
          }
          return (
            '<div class="' + cls + '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.35rem;flex-wrap:wrap">' +
            '<strong style="color:#f8fafc">Cena ' + c.id + ': ' + escapeHtml(c.room) + '</strong>' + badge +
            '</div>' +
            '<div style="color:#94a3b8;font-size:0.72rem;margin-top:0.2rem">' + escapeHtml(c.camera) + '</div>' +
            '<div class="sim-qg-metrics">DINOv2: <strong>' + escapeHtml(c.dino) + '</strong> · LPIPS: <strong>' + escapeHtml(c.lpips) + '</strong> · SSIM: <strong>' + escapeHtml(c.ssim) + '</strong></div>' +
            '<div style="margin-top:0.25rem;font-size:0.72rem;color:#e2e8f0">' + escapeHtml(c.note) + '</div>' +
            '</div>'
          );
        })
        .join('');

      var logLines =
        state.logs.length === 0
          ? '<div class="sim-log-line"><span class="sim-log-time">[pronto]</span><span class="sim-log-info">Clique em "Executar Pipeline dos Agentes" no Painel 1 para assistir os agentes rodando ao vivo.</span></div>'
          : state.logs
              .map(function (l) {
                return (
                  '<div class="sim-log-line">' +
                  '<span class="sim-log-time">[' + escapeHtml(l.time) + ']</span>' +
                  '<span class="sim-log-' + escapeHtml(l.level) + '">' + escapeHtml(l.text) + '</span>' +
                  '</div>'
                );
              })
              .join('');

      var pctCap = Math.min(100, Math.round((state.estimatedOrderCostBrl / data.meta.actionCapBrl) * 100));

      return (
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem">' +
        '<span style="font-size:0.84rem;color:#cbd5e1">Progresso da esteira: <strong>' + state.pipelineProgress + '%</strong></span>' +
        '<span class="badge ' + (state.pipelineStatus === 'done' ? 'badge-green' : state.pipelineStatus === 'running' ? 'badge-indigo' : 'badge-amber') + '">' +
        (state.pipelineStatus === 'done' ? 'Execução concluída' : state.pipelineStatus === 'running' ? 'Agentes trabalhando...' : 'Aguardando disparo') +
        '</span>' +
        '</div>' +
        '<div class="sim-progress-track"><div class="sim-progress-fill" style="width:' + state.pipelineProgress + '%"></div></div>' +
        '<div class="sim-stepper">' + stepCards + '</div>' +
        '<div style="margin-top:0.75rem">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem">' +
        '<strong style="font-size:0.86rem;color:#f8fafc">🛡️ Quality Gate Anti-Alucinação (M2 · DINOv2 + LPIPS + SSIM)</strong>' +
        '<span style="font-size:0.76rem;color:#94a3b8">Bloqueia qualquer móvel ou parede deformada antes de entregar ao corretor</span>' +
        '</div>' +
        '<div class="sim-qg-grid">' + qgCards + '</div>' +
        '</div>' +
        '<div style="margin-top:0.85rem">' +
        '<div style="font-size:0.78rem;font-weight:600;color:#94a3b8;margin-bottom:0.35rem">Log de Execução em Tempo Real</div>' +
        '<div class="sim-log" id="sim-live-log">' + logLines + '</div>' +
        '</div>' +
        '<div class="sim-telemetry">' +
        '<div class="sim-tel-item"><div class="sim-tel-k">Custo do Pedido (Est. Fase 0)</div><div class="sim-tel-v" style="color:#34d399">' + formatBRL(state.estimatedOrderCostBrl, 2) + '</div><div style="font-size:0.7rem;color:#94a3b8">' + pctCap + '% da trava de R$ ' + data.meta.actionCapBrl + '/ação</div></div>' +
        '<div class="sim-tel-item"><div class="sim-tel-k">gpu_seconds (Simulado)</div><div class="sim-tel-v">' + state.billedGpuSeconds + ' s</div><div style="font-size:0.7rem;color:#94a3b8">RunPod Serverless + Modal Free</div></div>' +
        '<div class="sim-tel-item"><div class="sim-tel-k">idempotency_key</div><div class="sim-tel-v sim-tel-mono">' + escapeHtml(state.idempotencyKey) + '</div><div style="font-size:0.7rem;color:#94a3b8">Evita cobrança dupla em retry</div></div>' +
        '<div class="sim-tel-item"><div class="sim-tel-k">Teto GPU Mensal</div><div class="sim-tel-v">' + formatBRL(data.meta.gpuMonthlyBudgetBrl, 0) + '/mês</div><div style="font-size:0.7rem;color:#94a3b8">Disjuntor em 80% / 95%</div></div>' +
        '</div>' +
        '<div style="margin-top:0.65rem;padding:0.55rem 0.75rem;border-radius:9px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3);font-size:0.77rem;color:#fde68a">' +
        'ℹ️ <strong>Transparência:</strong> Simulação interativa baseada nas tarifas oficiais de 01/12/2026; medições reais na Fase 1.' +
        '</div>'
      );
    }

    function updatePipelineDom() {
      var body = container.querySelector('#sim-pipeline-body');
      if (body) {
        body.innerHTML = renderPipelineInnerHtml();
        var logBox = body.querySelector('#sim-live-log');
        if (logBox) logBox.scrollTop = logBox.scrollHeight;
      }
    }

    // =========================================================================
    // 9. RENDERIZAÇÃO COMPLETA DOS 4 PAINÉIS
    // =========================================================================

    function renderSideTabHtml() {
      var pkg = getSelectedPackage();
      var scenes = getScenesContent();
      var caps = buildSocialCaptions();
      var slug = slugify(state.title);
      var seoPath = '/imoveis/' + slug;

      if (state.sideTab === 'script') {
        var sceneIdx = Math.min(3, Math.floor((state.currentTime / state.duration) * 4));
        return (
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem">' +
          '<strong style="color:#f8fafc">Roteiro Narrado PT-BR (M6 + M3)</strong>' +
          '<span class="badge badge-indigo">24 segundos · 4 cenas</span>' +
          '</div>' +
          scenes
            .map(function (sc, i) {
              return (
                '<div class="sim-script-line' + (i === sceneIdx ? ' is-now' : '') + '">' +
                '<div style="font-size:0.73rem;font-weight:700;color:#a5b4fc">' + escapeHtml(sc.room) + ' (' + sc.start + 's–' + sc.end + 's)</div>' +
                '<div style="color:#f1f5f9;margin-top:2px">"' + escapeHtml(sc.caption) + '"</div>' +
                '</div>'
              );
            })
            .join('') +
          '<div style="margin-top:0.9rem">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.5rem">' +
          '<strong style="font-size:0.84rem;color:#f8fafc">Legenda Adaptada por Rede</strong>' +
          '<div class="pill-tabs" style="margin:0">' +
          ['instagram', 'tiktok', 'youtube']
            .map(function (net) {
              var labels = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube' };
              return (
                '<button type="button" class="pill-btn' + (state.captionNetwork === net ? ' active' : '') + '" data-cap-net="' + net + '" style="padding:0.25rem 0.6rem;font-size:0.75rem">' +
                labels[net] +
                '</button>'
              );
            })
            .join('') +
          '</div>' +
          '</div>' +
          '<div class="sim-q-caption">' + escapeHtml(caps[state.captionNetwork]) + '</div>' +
          '<button type="button" class="btn btn-secondary" id="sim-copy-caption" style="margin-top:0.55rem;font-size:0.8rem">📋 Copiar Legenda</button>' +
          '</div>'
        );
      }

      if (state.sideTab === 'seo') {
        var hasSeo = pkg.modules.indexOf('M9') !== -1;
        return (
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem">' +
          '<strong style="color:#f8fafc">Página SEO Exclusiva do Imóvel (M9 · Astro)</strong>' +
          '<span class="badge ' + (hasSeo ? 'badge-green' : 'badge-amber') + '">' +
          (hasSeo ? 'Incluso no Pacote ' + pkg.shortName : 'Disponível a partir do Pacote Pro') +
          '</span>' +
          '</div>' +
          '<div style="padding:0.75rem;border-radius:10px;background:#070b16;border:1px solid rgba(148,163,184,0.2);font-family:monospace;font-size:0.78rem;color:#34d399;margin-bottom:0.8rem">' +
          'https://habitese.com.br' + escapeHtml(seoPath) +
          '</div>' +
          '<div class="grid-2" style="gap:0.55rem;margin-bottom:0.85rem">' +
          '<div class="sim-tel-item"><div class="sim-tel-k">Velocidade</div><div class="sim-tel-v" style="color:#34d399">Core Web Vitals 99/100</div></div>' +
          '<div class="sim-tel-item"><div class="sim-tel-k">Hospedagem</div><div class="sim-tel-v" style="color:#34d399">R$ 0/mês (Cloudflare Pages)</div></div>' +
          '<div class="sim-tel-item"><div class="sim-tel-k">Dados Estruturados</div><div class="sim-tel-v" style="font-size:0.82rem">Schema RealEstateListing</div></div>' +
          '<div class="sim-tel-item"><div class="sim-tel-k">Conversão</div><div class="sim-tel-v" style="font-size:0.82rem">Botão WhatsApp + Vídeo 16:9</div></div>' +
          '</div>' +
          '<p style="font-size:0.84rem;color:#cbd5e1;line-height:1.5;margin-bottom:0.9rem">' +
          'Cada imóvel ganha sua própria landing page ultrarrápida indexável no Google, com o vídeo tour embutido, galeria fiel e captura direta no WhatsApp do corretor — gerando mensalidade recorrente com custo de servidor <strong>R$ 0</strong>.' +
          '</p>' +
          '<button type="button" class="btn btn-primary" id="sim-open-seo-modal">🌐 Abrir Preview Interativo do Site SEO</button>'
        );
      }

      // tab === 'kit'
      return (
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem">' +
        '<strong style="color:#f8fafc">Kit de Entrega do Cliente (' + escapeHtml(pkg.shortName) + ')</strong>' +
        '<span class="badge badge-green">Cloudflare R2 · Egress R$ 0</span>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:0.45rem;margin-bottom:0.9rem">' +
        pkg.deliverables
          .map(function (item) {
            return (
              '<div style="display:flex;align-items:flex-start;gap:0.5rem;padding:0.5rem 0.65rem;border-radius:8px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.22);font-size:0.83rem;color:#e2e8f0">' +
              '<span style="color:#34d399;font-weight:800">✓</span><span>' + escapeHtml(item) + '</span></div>'
            );
          })
          .join('') +
        '</div>' +
        '<div style="padding:0.65rem;border-radius:9px;background:#070b16;border:1px solid rgba(148,163,184,0.16);font-size:0.78rem;color:#94a3b8;margin-bottom:0.85rem">' +
        '📦 Link da pasta de entrega: <span style="color:#a5b4fc;font-family:monospace">https://entrega.habitese.com.br/' + escapeHtml(slug) + '</span>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.6rem">' +
        '<button type="button" class="btn btn-success" id="sim-copy-kit-wa">📲 Copiar Resumo do Kit para WhatsApp</button>' +
        '<button type="button" class="btn btn-secondary" id="sim-open-seo-from-kit">🌐 Ver Site SEO</button>' +
        '</div>'
      );
    }

    function renderQueueHtml() {
      var counts = { approved: 0, pending: 0, rejected: 0 };
      state.queueItems.forEach(function (item) {
        if (item.status === 'approved') counts.approved++;
        else if (item.status === 'rejected') counts.rejected++;
        else counts.pending++;
      });

      var pkg = getSelectedPackage();
      var hasM8 = pkg.modules.indexOf('M8') !== -1 || pkg.modules.indexOf('ADS') !== -1;

      var cards = state.queueItems
        .map(function (item) {
          var stClass =
            item.status === 'approved'
              ? 'st-approved'
              : item.status === 'rejected'
              ? 'st-rejected'
              : '';
          if (item.isFromWinner) stClass += ' is-new-winner';

          var stBadge =
            item.status === 'approved'
              ? '<span class="badge badge-green">' + (item.kind === 'ads' ? 'Enviado PAUSADO ✓' : 'Aprovado & Agendado ✓') + '</span>'
              : item.status === 'rejected'
              ? '<span class="badge badge-red">Reprovado</span>'
              : '<span class="badge badge-amber">Aguardando Humano</span>';

          var bodyBlock = '';
          if (item.kind === 'ads') {
            bodyBlock =
              '<div style="font-size:0.8rem;color:#fde68a;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.28);padding:0.55rem 0.65rem;border-radius:8px">' +
              '🔒 ' + escapeHtml(item.schedule) +
              '</div>' +
              '<details class="sim-details">' +
              '<summary>Ver payload JSON oficial (status: "PAUSED")</summary>' +
              '<pre class="code-block">' + escapeHtml(JSON.stringify(item.payload, null, 2)) + '</pre>' +
              '</details>';
          } else {
            bodyBlock =
              '<div style="font-size:0.76rem;color:#94a3b8">' + escapeHtml(item.schedule) + '</div>' +
              '<div class="sim-q-caption">' + escapeHtml(item.caption) + '</div>';
          }

          return (
            '<div class="sim-q-card ' + stClass + '">' +
            '<div>' +
            '<div class="sim-q-head">' +
            '<div><strong style="color:#f8fafc;font-size:0.95rem">' + escapeHtml(item.channel) + '</strong>' +
            '<div style="font-size:0.73rem;color:#94a3b8;margin-top:2px">' + escapeHtml(item.apiLabel) + '</div></div>' +
            stBadge +
            '</div>' +
            '<div style="margin:0.55rem 0"><span class="badge ' + item.complianceStyle + '">' + escapeHtml(item.complianceTag) + '</span>' +
            (item.isFromWinner ? ' <span class="badge badge-amber">🏆 Criado do Placar 48h</span>' : '') +
            '</div>' +
            bodyBlock +
            '</div>' +
            '<div class="sim-q-actions">' +
            '<button type="button" class="btn btn-success" data-q-action="approve" data-q-id="' + escapeHtml(item.id) + '" style="font-size:0.78rem;padding:0.45rem 0.75rem"' +
            (item.status === 'approved' ? ' disabled' : '') + '>' +
            escapeHtml(item.status === 'approved' ? '✓ Concluído' : item.approveLabel) +
            '</button>' +
            '<button type="button" class="btn btn-danger" data-q-action="reject" data-q-id="' + escapeHtml(item.id) + '" style="font-size:0.78rem;padding:0.45rem 0.7rem"' +
            (item.status === 'rejected' ? ' disabled' : '') + '>Reprovar</button>' +
            (item.status !== 'pending'
              ? '<button type="button" class="btn btn-ghost" data-q-action="reset" data-q-id="' + escapeHtml(item.id) + '" style="font-size:0.75rem;padding:0.4rem 0.55rem">Desfazer</button>'
              : '') +
            '</div>' +
            '</div>'
          );
        })
        .join('');

      return (
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem">' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.45rem">' +
        '<span class="badge badge-green">Aprovados: ' + counts.approved + '</span>' +
        '<span class="badge badge-amber">Pendentes: ' + counts.pending + '</span>' +
        '<span class="badge badge-red">Reprovados: ' + counts.rejected + '</span>' +
        '</div>' +
        (!hasM8
          ? '<span style="font-size:0.78rem;color:#fbbf24">💡 M8 + Ads entram no Pacote Completo — liberados abaixo para demonstração clicável ao sócio.</span>'
          : '<span style="font-size:0.78rem;color:#34d399">✓ Todos os 5 canais ativos no Pacote Completo (APIs oficiais + aprovação humana).</span>') +
        '</div>' +
        '<div class="sim-queue-grid">' + cards + '</div>'
      );
    }

    function renderScoreboardHtml() {
      var rows = state.scoreboard
        .map(function (row) {
          var actionCell = row.isWinner
            ? '<button type="button" class="btn ' + (row.reposted ? 'btn-secondary' : 'btn-primary') + '" data-repost-id="' + escapeHtml(row.id) + '" style="font-size:0.76rem;padding:0.42rem 0.7rem;white-space:normal;text-align:left"' +
              (row.reposted ? ' disabled' : '') + '>' +
              (row.reposted
                ? '✓ Repost + Rascunho Ads criados na fila acima!'
                : '🚀 Repostar Vencedor com Legenda Nova + Criar Rascunho de Anúncio') +
              '</button>'
            : '<span style="font-size:0.76rem;color:#94a3b8">Monitoramento automático</span>';

          return (
            '<tr>' +
            '<td><strong>' + escapeHtml(row.channel) + '</strong></td>' +
            '<td style="max-width:280px">' + escapeHtml(row.hook) + '</td>' +
            '<td><strong>' + formatInt(row.views) + '</strong></td>' +
            '<td><span class="badge badge-indigo">' + escapeHtml(row.retention) + '</span></td>' +
            '<td><strong style="color:#34d399">' + formatInt(row.whatsappClicks) + '</strong></td>' +
            '<td><span class="badge ' + (row.isWinner ? 'badge-green' : 'badge-amber') + '">' + escapeHtml(row.status) + '</span></td>' +
            '<td>' + actionCell + '</td>' +
            '</tr>'
          );
        })
        .join('');

      return (
        '<div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid rgba(148,163,184,0.16)">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.8rem">' +
        '<div>' +
        '<h4 style="margin:0;color:#f8fafc;font-size:1rem">🏆 Placar de 48 Horas — Motor de Crescimento</h4>' +
        '<p class="sim-sub">Só investimos tráfego pago nos vídeos que já provaram retenção e cliques no orgânico.</p>' +
        '</div>' +
        '<span class="badge badge-amber">Dados ilustrativos de demonstração</span>' +
        '</div>' +
        '<div class="table-wrap">' +
        '<table>' +
        '<thead><tr><th>Rede</th><th>Gancho do Vídeo</th><th>Views (48h)</th><th>Retenção</th><th>Cliques WhatsApp</th><th>Diagnóstico</th><th>Ação em 1 Clique</th></tr></thead>' +
        '<tbody>' + rows + '</tbody>' +
        '</table>' +
        '</div>' +
        '</div>'
      );
    }

    function renderAll() {
      var brand = getBrand();
      var scenes = getScenesContent();
      var sceneIdx = Math.min(3, Math.floor((state.currentTime / state.duration) * 4));
      var currentScene = scenes[sceneIdx] || scenes[0];

      var brandOptions = Object.keys(BRAND_PRESETS)
        .map(function (k) {
          var b = BRAND_PRESETS[k];
          return (
            '<option value="' + k + '"' + (state.brandId === k ? ' selected' : '') + '>' +
            escapeHtml(b.label) +
            '</option>'
          );
        })
        .join('');

      var pkgCards = data.packages
        .map(function (p) {
          var isSel = state.packageId === p.id;
          return (
            '<button type="button" class="sim-pkg-opt' + (isSel ? ' is-selected' : '') + '" data-pkg-id="' + p.id + '">' +
            '<div class="sim-pkg-opt-top">' +
            '<strong style="font-size:0.95rem">' + escapeHtml(p.shortName) + '</strong>' +
            '<span class="badge ' + (isSel ? 'badge-green' : 'badge-indigo') + '" style="font-size:0.68rem">' + escapeHtml(p.badge) + '</span>' +
            '</div>' +
            '<div class="sim-pkg-price">' + formatBRL(p.suggestedPriceBrl, 0) +
            (p.monthlyFeeBrl > 0
              ? ' <span style="font-size:0.75rem;color:#cbd5e1;font-weight:600">+ ' + formatBRL(p.monthlyFeeBrl, 0) + '/mês</span>'
              : ' <span style="font-size:0.75rem;color:#94a3b8;font-weight:500">por entrega</span>') +
            '</div>' +
            '<div class="sim-pkg-mods">' +
            p.modules.map(function (m) { return '<span class="sim-mod-chip">' + escapeHtml(m) + '</span>'; }).join('') +
            '</div>' +
            '</button>'
          );
        })
        .join('');

      var activeClip = getActiveClip();
      var isPresenterVideo = state.activeVideoId === 'apresentadora';

      var showFullNow =
        !isPresenterVideo &&
        state.useAvatar &&
        state.avatarMode === 'fullscreen' &&
        (sceneIdx === 0 || sceneIdx === 3);
      var showPipNow =
        !isPresenterVideo &&
        state.useAvatar &&
        (state.avatarMode === 'pip' ||
          (state.avatarMode === 'fullscreen' && sceneIdx !== 0 && sceneIdx !== 3));

      var clipSwitcherHtml = SIM_VIDEO_CLIPS.map(function (clip) {
        return (
          '<button type="button" class="sim-clip-btn' + (clip.id === state.activeVideoId ? ' is-active' : '') + '" data-video-clip="' + escapeHtml(clip.id) + '">' +
          escapeHtml(clip.label) +
          '</button>'
        );
      }).join('');

      container.innerHTML =
        '<div class="sim-wrap">' +

        // ================= PAINEL 1: FORMULÁRIO INTERATIVO =================
        '<section class="card">' +
        '<div class="sim-panel-head">' +
        '<div>' +
        '<h3 class="sim-panel-title"><span class="sim-step-num">1</span>Novo Pedido por Pacote</h3>' +
        '<p class="sim-sub">Já pré-preenchido com o imóvel-piloto da Habitese: edite se quiser ou clique direto em <strong>Executar Pipeline</strong>.</p>' +
        '</div>' +
        '<span class="badge badge-green">Imóvel-piloto pronto p/ teste</span>' +
        '</div>' +

        '<div class="grid-2" style="gap:1rem">' +
        '<div class="sim-field">' +
        '<label class="sim-label" for="sim-brand">Marca / Frente de Operação</label>' +
        '<select id="sim-brand" class="sim-select">' + brandOptions + '</select>' +
        '</div>' +
        '<div class="sim-field">' +
        '<label class="sim-label" for="sim-title">Título do Imóvel ou Produto</label>' +
        '<input id="sim-title" class="sim-input" type="text" value="' + escapeHtml(state.title) + '">' +
        '</div>' +
        '<div class="sim-field">' +
        '<label class="sim-label" for="sim-neighborhood">Bairro / Localização (ou Subtítulo)</label>' +
        '<input id="sim-neighborhood" class="sim-input" type="text" value="' + escapeHtml(state.neighborhood) + '">' +
        '</div>' +
        '<div class="sim-field">' +
        '<label class="sim-label" for="sim-price">Preço / Oferta em Destaque</label>' +
        '<input id="sim-price" class="sim-input" type="text" value="' + escapeHtml(state.price) + '">' +
        '</div>' +
        '</div>' +

        '<div style="margin-top:1rem">' +
        '<div class="sim-label">Escolha o Pacote Comercial</div>' +
        '<div class="sim-pkg-grid">' + pkgCards + '</div>' +
        '</div>' +

        '<div class="grid-2" style="gap:1rem;margin-top:1rem;align-items:stretch">' +
        '<div class="sim-compliance-box">' +
        '<label class="sim-check-row">' +
        '<input type="checkbox" id="sim-use-avatar"' + (state.useAvatar ? ' checked' : '') + '>' +
        '<span><strong>Ativar Avatar Apresentador (M1 — LongCat-Video-Avatar 1.6)</strong><br>' +
        '<span style="font-size:0.78rem;color:#94a3b8">Apresentador em português falando sobre o imóvel com lip-sync natural.</span></span>' +
        '</label>' +
        '<div style="display:flex;gap:0.5rem;margin-top:0.7rem;flex-wrap:wrap">' +
        '<button type="button" class="pill-btn' + (state.avatarMode === 'pip' ? ' active' : '') + '" data-av-mode="pip"' + (!state.useAvatar ? ' disabled' : '') + ' style="font-size:0.78rem">Picture-in-Picture (PiP)</button>' +
        '<button type="button" class="pill-btn' + (state.avatarMode === 'fullscreen' ? ' active' : '') + '" data-av-mode="fullscreen"' + (!state.useAvatar ? ' disabled' : '') + ' style="font-size:0.78rem">Tela Cheia (Abertura/Fechamento)</button>' +
        '</div>' +
        '</div>' +

        '<div id="sim-compliance-box" class="sim-compliance-box' +
        (state.complianceBlocked ? ' is-blocked' : '') +
        (!state.useAvatar ? ' is-disabled' : '') + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.45rem;flex-wrap:wrap">' +
        '<span class="badge badge-indigo">Regra Inegociável #2 · Compliance</span>' +
        (state.useAvatar && state.consentChecked
          ? '<button type="button" class="btn btn-ghost" id="sim-test-block" style="font-size:0.72rem;padding:0.15rem 0.45rem;color:#fbbf24">Testar trava de bloqueio</button>'
          : '') +
        '</div>' +
        '<label class="sim-check-row">' +
        '<input type="checkbox" id="sim-consent"' + (state.consentChecked ? ' checked' : '') + (!state.useAvatar ? ' disabled' : '') + '>' +
        '<span><strong>Autorização de rosto e voz registrada (<code>consent_id</code>)</strong><br>' +
        '<span style="font-size:0.77rem;color:#94a3b8">Termo assinado salvo no banco: <code>' + escapeHtml(data.sampleProperty.consentId) + '</code>. Obrigatório para qualquer rosto/voz real.</span></span>' +
        '</label>' +
        (state.complianceBlocked
          ? '<div class="sim-block-alert"><strong>⛔ EXECUÇÃO BLOQUEADA — Regra Inegociável #2:</strong> O sistema impede tecnicamente gerar qualquer vídeo com Avatar Apresentador sem autorização expressa de rosto e voz registrada (<code>consent_id</code>). Marque a caixa acima para liberar a esteira.</div>'
          : '') +
        '</div>' +
        '</div>' +

        '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;margin-top:1.1rem">' +
        '<button type="button" class="btn btn-primary" id="sim-btn-run"' + (state.pipelineStatus === 'running' ? ' disabled' : '') + '>' +
        (state.pipelineStatus === 'running' ? '⏳ Executando Agentes...' : '▶ Executar Pipeline dos Agentes') +
        '</button>' +
        '<button type="button" class="btn btn-secondary" id="sim-btn-reset">↺ Resetar</button>' +
        '<span style="font-size:0.8rem;color:#94a3b8">Duração da simulação ao vivo: ~4,5 segundos</span>' +
        '</div>' +
        '</section>' +

        // ================= PAINEL 2: ESTEIRA DOS AGENTES AO VIVO =================
        '<section class="card">' +
        '<div class="sim-panel-head">' +
        '<div>' +
        '<h3 class="sim-panel-title"><span class="sim-step-num">2</span>Esteira dos Agentes Ao Vivo</h3>' +
        '<p class="sim-sub">Acompanhe cada módulo trabalhando, o Quality Gate bloqueando deformação de móvel e o custo estimado por pedido.</p>' +
        '</div>' +
        '<span class="badge badge-indigo">GPU Escala a ZERO</span>' +
        '</div>' +
        '<div id="sim-pipeline-body">' + renderPipelineInnerHtml() + '</div>' +
        '</section>' +

        // ================= PAINEL 3: PLAYER MP4 REAL + SEO + KIT DE ENTREGA =================
        '<section class="card">' +
        '<div class="sim-panel-head">' +
        '<div>' +
        '<h3 class="sim-panel-title"><span class="sim-step-num">3</span>Player do Vídeo Gerado (MP4 Real) + Site SEO + Kit do Cliente</h3>' +
        '<p class="sim-sub">Vídeos reais em MP4 do Google Flow com overlays da Habitese: alterne entre 9:16 Vertical e 16:9 Horizontal ou troque o clipe real.</p>' +
        '</div>' +
        '<div class="pill-tabs" style="margin:0">' +
        '<button type="button" class="pill-btn' + (state.aspect === '9:16' ? ' active' : '') + '" data-aspect="9:16">📱 9:16 Vertical (Reels/TikTok)</button>' +
        '<button type="button" class="pill-btn' + (state.aspect === '16:9' ? ' active' : '') + '" data-aspect="16:9">🖥️ 16:9 Horizontal (YouTube/Site)</button>' +
        '</div>' +
        '</div>' +

        '<div class="sim-player-layout' + (state.aspect === '16:9' ? ' is-wide' : '') + '">' +
        // Coluna esquerda: Seletor de MP4 Real + Player com Overlays
        '<div class="sim-player-shell">' +
        '<div class="sim-clip-switcher">' + clipSwitcherHtml + '</div>' +
        '<div id="sim-video-stage" class="sim-stage' + (state.aspect === '16:9' ? ' is-16-9' : '') + (state.isPlaying ? ' is-playing' : '') + '">' +
        '<video id="sim-real-video" class="sim-real-video" playsinline loop preload="metadata" poster="' + escapeHtml(activeClip.poster) + '"' + (state.isMuted ? ' muted' : '') + '>' +
        '<source src="' + escapeHtml(activeClip.src) + '" type="video/mp4">' +
        '</video>' +
        '<div class="sim-stage-vignette"></div>' +

        // Avatar Tela Cheia com foto fotorrealista real (cenas 0 e 3 quando fullscreen)
        '<div id="sim-avatar-full" class="sim-avatar-full" style="display:' + (showFullNow ? 'flex' : 'none') + '">' +
        '<img src="assets/images/avatar-apresentadora.jpg" alt="Apresentadora Virtual Habitese" class="sim-avatar-full-photo">' +
        '<span class="badge badge-green">Apresentadora · consent_id OK</span>' +
        '</div>' +

        // Topo: Logo Habitese + Cena
        '<div class="sim-ov-top">' +
        '<div class="sim-brand-pill"><span class="sim-brand-dot" style="background:' + brand.accent + '"></span>' + escapeHtml(brand.shortName) + '</div>' +
        '<span id="sim-ov-scene-tag" class="sim-scene-tag">' + escapeHtml(isPresenterVideo ? 'Apresentadora Real PT-BR' : currentScene.room) + '</span>' +
        '</div>' +

        // Tarja Preço / Bairro
        '<div class="sim-ov-price">' +
        '<div class="sim-ov-price-val">' + escapeHtml(state.price) + '</div>' +
        '<div class="sim-ov-price-loc">' + escapeHtml(state.neighborhood) + '</div>' +
        '</div>' +

        // Legenda sincronizada PT-BR
        '<div class="sim-ov-captions' + (showPipNow ? ' has-pip' : '') + '">' +
        '<span id="sim-ov-caption-text" class="sim-caption-box">' + escapeHtml(currentScene.caption) + '</span>' +
        '</div>' +

        // Overlay PiP Avatar com foto real da apresentadora
        '<div id="sim-avatar-pip" class="sim-avatar-pip" style="display:' + (showPipNow ? 'flex' : 'none') + '">' +
        '<div class="sim-voice-bars"><span></span><span></span><span></span></div>' +
        '<img src="assets/images/avatar-apresentadora.jpg" alt="Avatar PiP Habitese" class="sim-avatar-photo">' +
        '<div class="sim-avatar-badge">AVATAR OK</div>' +
        '</div>' +

        // Barra CTA WhatsApp
        '<div id="sim-ov-cta" class="sim-ov-cta' + (sceneIdx === 3 ? ' is-finale' : '') + '">' +
        '<span>💬 ' + escapeHtml(brand.ctaLabel) + '</span><span>→</span>' +
        '</div>' +
        '</div>' + // fim stage

        // Controles do player
        '<div class="sim-controls">' +
        '<div class="sim-controls-row">' +
        '<div style="display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap">' +
        '<button type="button" class="btn btn-primary" id="sim-btn-play" style="padding:0.42rem 0.85rem;font-size:0.82rem">' +
        (state.isPlaying ? '⏸ Pausar' : '▶ Reproduzir MP4') +
        '</button>' +
        '<button type="button" class="btn btn-secondary" id="sim-btn-mute" style="padding:0.42rem 0.7rem;font-size:0.78rem">' +
        (state.isMuted ? '🔇 Ativar Som' : '🔊 Som Ativo') +
        '</button>' +
        '</div>' +
        '<span id="sim-player-time" style="font-family:monospace;font-size:0.8rem;color:#cbd5e1">' +
        formatClock(state.currentTime) + ' / ' + formatClock(state.duration) +
        '</span>' +
        '</div>' +
        '<div class="sim-scrubber" id="sim-scrubber" title="Clique para avançar ou voltar">' +
        '<div class="sim-scrubber-fill" id="sim-scrubber-fill" style="width:' + Math.min(100, (state.currentTime / state.duration) * 100) + '%"></div>' +
        '</div>' +
        '<div class="sim-scene-pills">' +
        scenes
          .map(function (sc, i) {
            return (
              '<button type="button" class="sim-scene-pill' + (i === sceneIdx ? ' is-active' : '') + '" data-jump-scene="' + i + '">' +
              (i + 1) + '. ' + escapeHtml(sc.room.replace(/^Cena \d+ · /, '')) +
              '</button>'
            );
          })
          .join('') +
        '</div>' +
        '</div>' +
        '</div>' +

        // Coluna direita: Abas rápidas (Roteiro, Site SEO, Kit)
        '<div>' +
        '<div class="pill-tabs" style="margin-bottom:0.75rem">' +
        '<button type="button" class="pill-btn' + (state.sideTab === 'script' ? ' active' : '') + '" data-side-tab="script">📝 Roteiro & Copy</button>' +
        '<button type="button" class="pill-btn' + (state.sideTab === 'seo' ? ' active' : '') + '" data-side-tab="seo">🌐 Site SEO</button>' +
        '<button type="button" class="pill-btn' + (state.sideTab === 'kit' ? ' active' : '') + '" data-side-tab="kit">📦 Kit de Entrega</button>' +
        '</div>' +
        '<div class="sim-tab-panel">' + renderSideTabHtml() + '</div>' +
        '</div>' +
        '</div>' +
        '</section>' +

        // ================= PAINEL 4: FILA DE APROVAÇÃO + PLACAR 48H =================
        '<section class="card" id="sim-approval-section">' +
        '<div class="sim-panel-head">' +
        '<div>' +
        '<h3 class="sim-panel-title"><span class="sim-step-num">4</span>Fila de Aprovação Humana (Redes + Meta/Google Ads) & Placar 48h</h3>' +
        '<p class="sim-sub">Nada publica nem gasta 1 centavo de anúncio sem sua aprovação explícita. Clique nos botões para testar.</p>' +
        '</div>' +
        '<span class="badge badge-green">100% APIs Oficiais</span>' +
        '</div>' +
        renderQueueHtml() +
        renderScoreboardHtml() +
        '</section>' +

        '</div>';

      bindEvents();
      updatePlayerVisuals();
    }

    function bindEvents() {
      // Marca
      var brandSel = container.querySelector('#sim-brand');
      if (brandSel) {
        brandSel.addEventListener('change', function (e) {
          var nextId = e.target.value;
          state.brandId = nextId;
          var bp = BRAND_PRESETS[nextId] || BRAND_PRESETS.habitese;
          if (nextId === 'habitese') {
            state.title = data.sampleProperty.title || bp.defaultTitle;
            state.neighborhood = data.sampleProperty.neighborhood || bp.defaultNeighborhood;
            state.price = data.sampleProperty.price || bp.defaultPrice;
            state.details = data.sampleProperty.details || bp.defaultDetails;
          } else {
            state.title = bp.defaultTitle;
            state.neighborhood = bp.defaultNeighborhood;
            state.price = bp.defaultPrice;
            state.details = bp.defaultDetails;
          }
          state.queueItems = createInitialQueue();
          renderAll();
          toast('Frente alterada para ' + bp.label + '.', 'info');
        });
      }

      // Campos de texto (atualizam estado sem perder foco)
      function syncTextField(id, key) {
        var el = container.querySelector(id);
        if (!el) return;
        el.addEventListener('input', function (e) {
          state[key] = e.target.value;
          var priceVal = container.querySelector('.sim-ov-price-val');
          var locVal = container.querySelector('.sim-ov-price-loc');
          if (priceVal && key === 'price') priceVal.textContent = state.price;
          if (locVal && key === 'neighborhood') locVal.textContent = state.neighborhood;
        });
      }
      syncTextField('#sim-title', 'title');
      syncTextField('#sim-neighborhood', 'neighborhood');
      syncTextField('#sim-price', 'price');

      // Seleção de pacote
      container.querySelectorAll('[data-pkg-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-pkg-id');
          state.packageId = id;
          state.useAvatar = id !== 'essencial';
          state.complianceBlocked = false;
          state.idempotencyKey = generateIdempotencyKey(state.brandId, id);
          renderAll();
          toast('Pacote selecionado: ' + getSelectedPackage().name, 'info');
        });
      });

      // Checkbox Avatar
      var avCheck = container.querySelector('#sim-use-avatar');
      if (avCheck) {
        avCheck.addEventListener('change', function (e) {
          state.useAvatar = !!e.target.checked;
          if (!state.useAvatar) state.complianceBlocked = false;
          renderAll();
        });
      }

      // Modo Avatar (PiP / Fullscreen)
      container.querySelectorAll('[data-av-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.avatarMode = btn.getAttribute('data-av-mode');
          renderAll();
        });
      });

      // Checkbox Consentimento
      var consentCheck = container.querySelector('#sim-consent');
      if (consentCheck) {
        consentCheck.addEventListener('change', function (e) {
          state.consentChecked = !!e.target.checked;
          if (state.consentChecked) state.complianceBlocked = false;
          renderAll();
        });
      }

      // Atalho para testar trava de compliance
      var testBlockBtn = container.querySelector('#sim-test-block');
      if (testBlockBtn) {
        testBlockBtn.addEventListener('click', function () {
          state.consentChecked = false;
          runPipeline();
        });
      }

      // Executar & Resetar
      var runBtn = container.querySelector('#sim-btn-run');
      if (runBtn) runBtn.addEventListener('click', runPipeline);

      var resetBtn = container.querySelector('#sim-btn-reset');
      if (resetBtn) resetBtn.addEventListener('click', resetSimulation);

      // Troca de clipe MP4 real (Google Flow)
      container.querySelectorAll('[data-video-clip]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var nextClipId = btn.getAttribute('data-video-clip');
          if (!nextClipId) return;
          stopPlayerTimer();
          state.activeVideoId = nextClipId;
          state.currentTime = 0;
          if (nextClipId === 'apresentadora') {
            state.isMuted = false;
          }
          renderAll();
          startPlayback(true);
          toast('Vídeo real carregado: ' + getActiveClip().shortLabel + ' (Google Flow).', 'info');
        });
      });

      // Aspect ratio 9:16 / 16:9
      container.querySelectorAll('[data-aspect]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var wasPlaying = state.isPlaying;
          stopPlayerTimer();
          state.aspect = btn.getAttribute('data-aspect');
          renderAll();
          if (wasPlaying) startPlayback(false);
        });
      });

      // Play/Pause (botão e clique no vídeo)
      var playBtn = container.querySelector('#sim-btn-play');
      if (playBtn) playBtn.addEventListener('click', togglePlayback);

      var stageEl = container.querySelector('#sim-video-stage');
      if (stageEl) {
        stageEl.addEventListener('click', togglePlayback);
      }

      // Controle de Som (Mudo / Ativo)
      var muteBtn = container.querySelector('#sim-btn-mute');
      if (muteBtn) {
        muteBtn.addEventListener('click', function () {
          state.isMuted = !state.isMuted;
          var vid = container.querySelector('#sim-real-video');
          if (vid) vid.muted = !!state.isMuted;
          updatePlayerVisuals();
        });
      }

      // Scrubber
      var scrubber = container.querySelector('#sim-scrubber');
      if (scrubber) {
        scrubber.addEventListener('click', function (e) {
          var rect = scrubber.getBoundingClientRect();
          var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          state.currentTime = ratio * state.duration;
          syncVideoSeek(ratio);
          updatePlayerVisuals();
        });
      }

      // Saltar cena
      container.querySelectorAll('[data-jump-scene]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = Number(btn.getAttribute('data-jump-scene')) || 0;
          state.currentTime = idx * 6 + 0.1;
          syncVideoSeek(state.currentTime / state.duration);
          updatePlayerVisuals();
        });
      });

      // Abas laterais (Roteiro / Site SEO / Kit)
      container.querySelectorAll('[data-side-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.sideTab = btn.getAttribute('data-side-tab');
          renderAll();
        });
      });

      // Sub-abas de legenda
      container.querySelectorAll('[data-cap-net]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.captionNetwork = btn.getAttribute('data-cap-net');
          renderAll();
        });
      });

      // Copiar legenda
      var copyCapBtn = container.querySelector('#sim-copy-caption');
      if (copyCapBtn) {
        copyCapBtn.addEventListener('click', function () {
          var caps = buildSocialCaptions();
          copyTextToClipboard(caps[state.captionNetwork]).then(function () {
            toast('Legenda copiada para a área de transferência!', 'success');
          });
        });
      }

      // Abrir Modal Site SEO
      function openSeo() {
        if (window.FabricaMVP && typeof window.FabricaMVP.openSeoPreviewModal === 'function') {
          window.FabricaMVP.openSeoPreviewModal();
        } else {
          toast('Preview do Site SEO Habitese disponível na aba 2 (Landing & Pacotes).', 'info');
        }
      }
      var seoBtn1 = container.querySelector('#sim-open-seo-modal');
      if (seoBtn1) seoBtn1.addEventListener('click', openSeo);
      var seoBtn2 = container.querySelector('#sim-open-seo-from-kit');
      if (seoBtn2) seoBtn2.addEventListener('click', openSeo);

      // Copiar Kit para WhatsApp
      var copyKitBtn = container.querySelector('#sim-copy-kit-wa');
      if (copyKitBtn) {
        copyKitBtn.addEventListener('click', function () {
          var pkg = getSelectedPackage();
          var slug = slugify(state.title);
          var msg =
            '🎬 *KIT DE ENTREGA PRONTO — ' + getBrand().shortName + '*\n' +
            '🏠 *Imóvel:* ' + state.title + '\n' +
            '📍 *Local:* ' + state.neighborhood + ' | *Valor:* ' + state.price + '\n' +
            '📦 *Pacote:* ' + pkg.name + '\n\n' +
            '✅ *Entregáveis incluídos:*\n' +
            pkg.deliverables.map(function (d) { return '• ' + d; }).join('\n') + '\n\n' +
            '🌐 *Página SEO:* https://habitese.com.br/imoveis/' + slug + '\n' +
            '📥 *Download dos vídeos (9:16 e 16:9):* https://entrega.habitese.com.br/' + slug + '\n' +
            '🛡️ *Qualidade verificada:* Quality Gate DINOv2 + LPIPS + SSIM aprovado.\n' +
            '💰 *Anúncios:* Rascunhos prontos em modo PAUSADO (R$ 0 gasto sem sua confirmação).';

          copyTextToClipboard(msg).then(function () {
            toast('Resumo completo do Kit copiado para colar no WhatsApp!', 'success');
          });
        });
      }

      // Botões da Fila de Aprovação Humana
      container.querySelectorAll('[data-q-action]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var action = btn.getAttribute('data-q-action');
          var id = btn.getAttribute('data-q-id');
          var item = state.queueItems.find(function (q) { return q.id === id; });
          if (!item) return;

          if (action === 'approve') {
            item.status = 'approved';
            toast(
              item.kind === 'ads'
                ? item.channel + ' enviado como PAUSADO (R$ 0,00 gasto até ativação manual).'
                : item.channel + ' aprovado e agendado com selo obrigatório de IA!',
              'success'
            );
          } else if (action === 'reject') {
            item.status = 'rejected';
            toast(item.channel + ' reprovado e retido fora da fila.', 'info');
          } else {
            item.status = 'pending';
            toast(item.channel + ' retornou para pendente.', 'info');
          }
          renderAll();
        });
      });

      // Botão do Placar 48h — Repostar Vencedor + Rascunho Ads
      container.querySelectorAll('[data-repost-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var sbId = btn.getAttribute('data-repost-id');
          var row = state.scoreboard.find(function (r) { return r.id === sbId; });
          if (!row || row.reposted) return;

          row.reposted = true;
          var rowBrand = row.brand || 'Habitese';
          var rowIsHousing = /habitese|im[oó]ve/i.test(rowBrand);
          var isTikTok = /tiktok/i.test(row.channel);
          var isYouTube = /youtube/i.test(row.channel);
          var socialTag = isTikTok
            ? 'is_aigc: true'
            : isYouTube
            ? 'containsSyntheticMedia: true'
            : 'is_ai_generated=true';
          var socialTagStyle = isTikTok ? 'badge-amber' : 'badge-indigo';
          var winnerTitle = row.title || (rowIsHousing ? state.title : row.hook);
          var winnerSlug = slugify(winnerTitle);

          var repostCaption = rowIsHousing
            ? '🔥 O vídeo mais salvo da semana voltou com um detalhe que poucos notaram!\n' +
              '🏡 ' + state.title + ' — ' + state.neighborhood + ' (' + state.price + ')\n' +
              '💬 Quer o link da planta e tour completo? Comente "VISITA" agora!\n' +
              '🌐 habitese.com.br/imoveis/' + winnerSlug
            : '🔥 Vídeo campeão de 48h na frente ' + rowBrand + ' (' + formatInt(row.views) + ' views · ' + row.retention + ' retenção)!\n' +
              '✨ ' + winnerTitle + '\n' +
              '🛒 Novo gancho otimizado por M6 — link direto na bio / carrinho!';

          // Adiciona 2 novos itens no topo da fila respeitando marca, canal e política HOUSING
          state.queueItems.unshift(
            {
              id: 'q-winner-ads-' + Date.now(),
              kind: 'ads',
              channel: 'Meta Ads — Impulsionar Vencedor 48h · ' + rowBrand + ' (PAUSED)',
              apiLabel: 'Criativo já validado organicamente (' + formatInt(row.views) + ' views · ' + row.retention + ' retenção)',
              complianceTag: rowIsHousing
                ? 'status: "PAUSED" · special_ad_categories: ["HOUSING"]'
                : 'status: "PAUSED" · special_ad_categories: [] (Padrão)',
              complianceStyle: 'badge-green',
              schedule: 'R$ 0 de verba gasto — rascunho criado apenas no vídeo campeão de 48h.',
              payload: Object.assign(
                {},
                buildMetaAdsPayload({
                  isHousing: rowIsHousing,
                  brandName: rowBrand.toUpperCase(),
                  brandSlug: slugify(rowBrand),
                  title: winnerTitle
                }),
                {
                  source: 'Placar 48h — Vencedor (' + rowBrand + ' · ' + row.channel + ')',
                  organic_proof: { views_48h: row.views, retention: row.retention, whatsapp_clicks: row.whatsappClicks }
                }
              ),
              status: 'pending',
              approveLabel: 'Enviar como PAUSADO para Meta Ads',
              isFromWinner: true
            },
            {
              id: 'q-winner-repost-' + Date.now(),
              kind: 'social',
              channel: 'Repost Campeão (' + rowBrand + ' · ' + row.channel + ') — Legenda Nova',
              apiLabel: 'Motor de Crescimento · Novo gancho gerado por M6',
              complianceTag: socialTag,
              complianceStyle: socialTagStyle,
              schedule: isTikTok
                ? 'Envia para rascunho/auditoria TikTok (+72h)'
                : 'Agendado automaticamente para janela de pico (+72h)',
              caption: repostCaption,
              status: 'approved',
              approveLabel: 'Aprovar e Agendar',
              isFromWinner: true
            }
          );

          renderAll();
          toast(
            '🏆 Vencedor (' + rowBrand + ') promovido! Repost aprovado + Rascunho Meta Ads PAUSADO adicionados no topo da Fila.',
            'success'
          );
          var sec = container.querySelector('#sim-approval-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    renderAll();
  };

  // =========================================================================
  // 10. renderCalculator(container) — CALCULADORA FINANCEIRA PARA O SÓCIO
  // =========================================================================

  window.FabricaMVP.renderCalculator = function (container) {
    if (!container) return;
    ensureStyles();

    var data = getNormalizedData();

    var SCENARIOS = {
      mes1: {
        label: 'Mês 1 (Conservador)',
        essencialQty: 4,
        proQty: 2,
        completoQty: 1,
        ownDailyVideos: 5
      },
      mes3: {
        label: 'Mês 3 (Tração)',
        essencialQty: 8,
        proQty: 6,
        completoQty: 3,
        ownDailyVideos: 10
      },
      mes6: {
        label: 'Mês 6 (Escala)',
        essencialQty: 12,
        proQty: 12,
        completoQty: 7,
        ownDailyVideos: 18
      }
    };

    var state = {
      activeScenario: 'mes3',
      essencialQty: SCENARIOS.mes3.essencialQty,
      essencialTicket: 350,
      proQty: SCENARIOS.mes3.proQty,
      proSetup: 1200,
      proMrr: 297,
      completoQty: SCENARIOS.mes3.completoQty,
      completoSetup: 1800,
      completoMrr: 597,
      ownDailyVideos: SCENARIOS.mes3.ownDailyVideos
    };

    // Custos-base oficiais da Fase 0 (docs/custos.md em 01/12/2026)
    var FIXED_COSTS = {
      vps: 41,        // Hetzner CX32 ~€6,80
      r2Base: 6,      // Cloudflare R2 (~80 GB)
      llmBase: 10,    // Groq/DeepSeek/OpenRouter
      runpodVol: 59   // RunPod Network Volume 150 GB (~$10,50)
    };

    var UNIT_GPU_ESTIMATE = {
      essencial: 0.90,
      pro: 2.20,
      completo: 2.50,
      ownVideo: 1.25
    };

    function computeMetrics() {
      var setupRevenue =
        state.essencialQty * state.essencialTicket +
        state.proQty * state.proSetup +
        state.completoQty * state.completoSetup;

      var mrrRevenue =
        state.proQty * state.proMrr +
        state.completoQty * state.completoMrr;

      var totalRevenue = setupRevenue + mrrRevenue;

      var ownMonthlyVideos = state.ownDailyVideos * 30;
      var clientVideos = state.essencialQty + state.proQty + state.completoQty;
      var totalMonthlyVideos = clientVideos + ownMonthlyVideos;

      // R2 e LLM escalam suavemente se passar muito de 350 vídeos/mês
      var r2Cost = FIXED_COSTS.r2Base + Math.max(0, totalMonthlyVideos - 350) * 0.015;
      var llmCost = FIXED_COSTS.llmBase + Math.max(0, totalMonthlyVideos - 350) * 0.025;

      var variableGpuCost =
        state.essencialQty * UNIT_GPU_ESTIMATE.essencial +
        state.proQty * UNIT_GPU_ESTIMATE.pro +
        state.completoQty * UNIT_GPU_ESTIMATE.completo +
        ownMonthlyVideos * UNIT_GPU_ESTIMATE.ownVideo;

      var totalGpuCost = FIXED_COSTS.runpodVol + variableGpuCost;
      var totalInfraCost = FIXED_COSTS.vps + r2Cost + llmCost + totalGpuCost;

      var netMarginBrl = totalRevenue - totalInfraCost;
      var netMarginPct = totalRevenue > 0 ? (netMarginBrl / totalRevenue) * 100 : 0;

      var proSetupsToBreakEven =
        state.proSetup > 0 ? Math.max(1, Math.ceil(totalInfraCost / state.proSetup)) : 1;
      var proMrrToBreakEven =
        state.proMrr > 0 ? Math.max(1, Math.ceil(totalInfraCost / state.proMrr)) : 1;

      return {
        setupRevenue: setupRevenue,
        mrrRevenue: mrrRevenue,
        totalRevenue: totalRevenue,
        ownMonthlyVideos: ownMonthlyVideos,
        totalMonthlyVideos: totalMonthlyVideos,
        vpsCost: FIXED_COSTS.vps,
        r2Cost: r2Cost,
        llmCost: llmCost,
        runpodVolCost: FIXED_COSTS.runpodVol,
        variableGpuCost: variableGpuCost,
        totalGpuCost: totalGpuCost,
        totalInfraCost: totalInfraCost,
        netMarginBrl: netMarginBrl,
        netMarginPct: netMarginPct,
        proSetupsToBreakEven: proSetupsToBreakEven,
        proMrrToBreakEven: proMrrToBreakEven
      };
    }

    function updateOutputsOnly() {
      var m = computeMetrics();
      var costPctBar = m.totalRevenue > 0 ? Math.min(100, Math.max(2, (m.totalInfraCost / m.totalRevenue) * 100)) : 100;
      var marginPctBar = Math.max(0, 100 - costPctBar);

      function setText(sel, val) {
        var el = container.querySelector(sel);
        if (el) el.textContent = val;
      }

      setText('#calc-qty-ess', state.essencialQty + ' clientes');
      setText('#calc-qty-pro', state.proQty + ' clientes');
      setText('#calc-qty-com', state.completoQty + ' clientes');
      setText('#calc-qty-own', state.ownDailyVideos + ' vídeos/dia (' + formatInt(m.ownMonthlyVideos) + '/mês)');

      setText('#calc-out-setup', formatBRL(m.setupRevenue, 0));
      setText('#calc-out-mrr', formatBRL(m.mrrRevenue, 0));
      setText('#calc-out-total', formatBRL(m.totalRevenue, 0));
      setText('#calc-out-cost', formatBRL(m.totalInfraCost, 2));
      setText('#calc-out-margin', formatBRL(m.netMarginBrl, 0));
      setText('#calc-out-margin-pct', (m.netMarginPct >= 0 ? m.netMarginPct.toFixed(1) : '0.0') + '% de margem líquida estimada');

      setText('#calc-b-vps', formatBRL(m.vpsCost, 2));
      setText('#calc-b-r2', formatBRL(m.r2Cost, 2));
      setText('#calc-b-llm', formatBRL(m.llmCost, 2));
      setText('#calc-b-vol', formatBRL(m.runpodVolCost, 2));
      setText('#calc-b-gpu', formatBRL(m.variableGpuCost, 2));
      setText('#calc-b-videos', formatInt(m.totalMonthlyVideos) + ' vídeos/mês');

      var barCost = container.querySelector('#calc-bar-cost');
      var barMargin = container.querySelector('#calc-bar-margin');
      if (barCost) barCost.style.width = costPctBar.toFixed(1) + '%';
      if (barMargin) barMargin.style.width = marginPctBar.toFixed(1) + '%';

      var gpuCapBadge = container.querySelector('#calc-gpu-cap-note');
      if (gpuCapBadge) {
        if (m.totalGpuCost <= data.meta.gpuMonthlyBudgetBrl) {
          gpuCapBadge.className = 'badge badge-green';
          gpuCapBadge.textContent =
            'GPU dentro do teto piloto (' + formatBRL(m.totalGpuCost, 0) + ' / ' + formatBRL(data.meta.gpuMonthlyBudgetBrl, 0) + ')';
        } else {
          gpuCapBadge.className = 'badge badge-amber';
          gpuCapBadge.textContent =
            'Escala acima do teto piloto de R$ 500 de GPU (' + formatBRL(m.totalGpuCost, 0) + ' pagos com folga pelos clientes)';
        }
      }

      var paybackHeadline = container.querySelector('#calc-payback-headline');
      var paybackDetail = container.querySelector('#calc-payback-detail');
      if (paybackHeadline) {
        paybackHeadline.textContent =
          m.proSetupsToBreakEven === 1
            ? 'Apenas 1 cliente Pro paga 100% da infraestrutura do mês!'
            : m.proSetupsToBreakEven + ' clientes Pro pagam 100% da infraestrutura do mês!';
      }
      if (paybackDetail) {
        paybackDetail.innerHTML =
          'Custo total estimado de infra + GPU: <strong>' + formatBRL(m.totalInfraCost, 2) + '/mês</strong>. ' +
          'Isso equivale a <strong>' + m.proSetupsToBreakEven + ' entrega(s) Pro</strong> (' + formatBRL(state.proSetup, 0) + ') ' +
          'ou apenas <strong>' + m.proMrrToBreakEven + ' mensalidade(s) SEO</strong> (' + formatBRL(state.proMrr, 0) + '/mês) — ' +
          'e os <strong>' + formatInt(m.ownMonthlyVideos) + ' vídeos/mês das nossas redes próprias</strong> saem financiados pela operação!';
      }
    }

    function renderCalc() {
      var scenarioBtns = Object.keys(SCENARIOS)
        .map(function (key) {
          var sc = SCENARIOS[key];
          return (
            '<button type="button" class="pill-btn' + (state.activeScenario === key ? ' active' : '') + '" data-calc-scenario="' + key + '">' +
            escapeHtml(sc.label) +
            '</button>'
          );
        })
        .join('');

      container.innerHTML =
        '<div class="card calc-wrap">' +
        '<div class="sim-panel-head" style="margin-bottom:0">' +
        '<div>' +
        '<h3 class="sim-panel-title">🧮 Calculadora Financeira Interativa — Margem, MRR e Payback</h3>' +
        '<p class="sim-sub">Arraste os controles para simular cenários reais de clientes + produção das nossas próprias redes.</p>' +
        '</div>' +
        '<div class="pill-tabs" style="margin:0">' + scenarioBtns + '</div>' +
        '</div>' +

        // Sliders
        '<div class="grid-2" style="gap:0.85rem">' +
        // Slider 1: Essencial
        '<div class="calc-slider-card">' +
        '<div class="calc-slider-head"><strong style="color:#f8fafc">Pacote Essencial (Vídeo Tour)</strong><span id="calc-qty-ess" class="badge badge-indigo"></span></div>' +
        '<input type="range" class="calc-range" id="calc-sl-ess" min="0" max="30" step="1" value="' + state.essencialQty + '">' +
        '<div class="calc-ticket-row"><span>Ticket por entrega (R$):</span>' +
        '<input type="number" class="calc-mini-input" id="calc-in-ess-ticket" min="0" step="50" value="' + state.essencialTicket + '">' +
        '<span>GPU est.: R$ 0,90/un.</span></div>' +
        '</div>' +

        // Slider 2: Pro
        '<div class="calc-slider-card">' +
        '<div class="calc-slider-head"><strong style="color:#f8fafc">Pacote Pro (Tour + Avatar + Site SEO)</strong><span id="calc-qty-pro" class="badge badge-green"></span></div>' +
        '<input type="range" class="calc-range" id="calc-sl-pro" min="0" max="20" step="1" value="' + state.proQty + '">' +
        '<div class="calc-ticket-row"><span>Entrega (R$):</span>' +
        '<input type="number" class="calc-mini-input" id="calc-in-pro-setup" min="0" step="50" value="' + state.proSetup + '">' +
        '<span>Mensal SEO (R$):</span>' +
        '<input type="number" class="calc-mini-input" id="calc-in-pro-mrr" min="0" step="10" value="' + state.proMrr + '"></div>' +
        '</div>' +

        // Slider 3: Completo
        '<div class="calc-slider-card">' +
        '<div class="calc-slider-head"><strong style="color:#f8fafc">Pacote Completo (Máquina de Leads)</strong><span id="calc-qty-com" class="badge badge-green"></span></div>' +
        '<input type="range" class="calc-range" id="calc-sl-com" min="0" max="15" step="1" value="' + state.completoQty + '">' +
        '<div class="calc-ticket-row"><span>Entrega (R$):</span>' +
        '<input type="number" class="calc-mini-input" id="calc-in-com-setup" min="0" step="50" value="' + state.completoSetup + '">' +
        '<span>Mensalidade (R$):</span>' +
        '<input type="number" class="calc-mini-input" id="calc-in-com-mrr" min="0" step="10" value="' + state.completoMrr + '"></div>' +
        '</div>' +

        // Slider 4: Redes próprias
        '<div class="calc-slider-card">' +
        '<div class="calc-slider-head"><strong style="color:#f8fafc">Vídeos/Dia das Nossas Redes Próprias</strong><span id="calc-qty-own" class="badge badge-amber"></span></div>' +
        '<input type="range" class="calc-range" id="calc-sl-own" min="0" max="30" step="1" value="' + state.ownDailyVideos + '">' +
        '<div class="calc-ticket-row"><span>Habitese + TikTok Shop + Viral Reels + YT Shorts · GPU est.: ~R$ 1,25/vídeo</span></div>' +
        '</div>' +
        '</div>' +

        // KPI Cards
        '<div class="calc-kpi-grid">' +
        '<div class="calc-kpi"><div class="calc-kpi-label">Receita de Entregas (Setup)</div><div class="calc-kpi-val" id="calc-out-setup">R$ 0</div><div class="calc-kpi-sub">Caixa imediato na entrega dos pacotes</div></div>' +
        '<div class="calc-kpi is-indigo"><div class="calc-kpi-label">Receita Recorrente (MRR)</div><div class="calc-kpi-val" style="color:#a5b4fc" id="calc-out-mrr">R$ 0</div><div class="calc-kpi-sub">Sites SEO + gestão mensal recorrente</div></div>' +
        '<div class="calc-kpi is-primary"><div class="calc-kpi-label">Faturamento Total Mensal</div><div class="calc-kpi-val" style="color:#34d399" id="calc-out-total">R$ 0</div><div class="calc-kpi-sub">Entregas + MRR acumulado</div></div>' +
        '<div class="calc-kpi"><div class="calc-kpi-label">Custo Est. Infra + GPU</div><div class="calc-kpi-val" style="color:#fbbf24" id="calc-out-cost">R$ 0</div><div class="calc-kpi-sub"><span id="calc-gpu-cap-note" class="badge badge-green"></span></div></div>' +
        '<div class="calc-kpi is-primary"><div class="calc-kpi-label">Margem Líquida Estimada</div><div class="calc-kpi-val" style="color:#34d399" id="calc-out-margin">R$ 0</div><div class="calc-kpi-sub" id="calc-out-margin-pct">0%</div></div>' +
        '</div>' +

        // Barra visual + Detalhamento de infra
        '<div style="padding:0.9rem 1rem;border-radius:12px;background:rgba(11,16,32,0.75);border:1px solid rgba(148,163,184,0.16)">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;font-size:0.8rem">' +
        '<strong style="color:#f8fafc">Proporção Custo de Infra vs. Margem Líquida</strong>' +
        '<span style="color:#94a3b8">Volume total: <strong id="calc-b-videos" style="color:#f8fafc">0 vídeos/mês</strong> · Sites SEO Cloudflare Pages: <strong style="color:#34d399">R$ 0</strong></span>' +
        '</div>' +
        '<div class="calc-bar-wrap"><div id="calc-bar-cost" class="calc-bar-cost" style="width:10%"></div><div id="calc-bar-margin" class="calc-bar-margin" style="width:90%"></div></div>' +
        '<div class="calc-breakdown">' +
        '<div class="calc-b-item"><span>VPS Hetzner CX32</span><strong id="calc-b-vps">R$ 41,00</strong></div>' +
        '<div class="calc-b-item"><span>Cloudflare R2 (Egress R$ 0)</span><strong id="calc-b-r2">R$ 6,00</strong></div>' +
        '<div class="calc-b-item"><span>LLM Roteiro/Copy (M6)</span><strong id="calc-b-llm">R$ 10,00</strong></div>' +
        '<div class="calc-b-item"><span>Volume RunPod (150 GB)</span><strong id="calc-b-vol">R$ 59,00</strong></div>' +
        '<div class="calc-b-item"><span>GPU Variável Estimada</span><strong id="calc-b-gpu" style="color:#fbbf24">R$ 0,00</strong></div>' +
        '</div>' +
        '</div>' +

        // Destaque Payback para o Sócio
        '<div class="calc-payback-box">' +
        '<div>' +
        '<div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#34d399">Ponto de Equilíbrio da Infraestrutura</div>' +
        '<div id="calc-payback-headline" style="font-size:1.12rem;font-weight:800;color:#f8fafc;margin-top:0.15rem"></div>' +
        '<div id="calc-payback-detail" style="font-size:0.84rem;color:#e2e8f0;margin-top:0.25rem;line-height:1.45"></div>' +
        '</div>' +
        '</div>' +

        // Nota transparente Fase 0
        '<div style="padding:0.65rem 0.85rem;border-radius:10px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3);font-size:0.78rem;color:#fde68a;line-height:1.45">' +
        'ℹ️ <strong>Aviso transparente (Fase 0):</strong> Projeção editável baseada nas tarifas oficiais confirmadas em 01/12/2026 (VPS R$ 41 + R2 R$ 6 + LLM R$ 10 + Volume RunPod R$ 59 + GPU sob demanda; câmbio ref. US$ 1 = R$ 5,58). Tempos reais de GPU e margem operacional serão aferidos nos benchmarks da Fase 1. Não inclui impostos, comissão de vendas ou verba de anúncios.' +
        '</div>' +
        '</div>';

      // Bind sliders & inputs
      function bindRange(id, key) {
        var el = container.querySelector(id);
        if (!el) return;
        el.addEventListener('input', function (e) {
          state[key] = Number(e.target.value) || 0;
          state.activeScenario = '';
          container.querySelectorAll('[data-calc-scenario]').forEach(function (b) {
            b.classList.remove('active');
          });
          updateOutputsOnly();
        });
      }

      bindRange('#calc-sl-ess', 'essencialQty');
      bindRange('#calc-sl-pro', 'proQty');
      bindRange('#calc-sl-com', 'completoQty');
      bindRange('#calc-sl-own', 'ownDailyVideos');
      bindRange('#calc-in-ess-ticket', 'essencialTicket');
      bindRange('#calc-in-pro-setup', 'proSetup');
      bindRange('#calc-in-pro-mrr', 'proMrr');
      bindRange('#calc-in-com-setup', 'completoSetup');
      bindRange('#calc-in-com-mrr', 'completoMrr');

      container.querySelectorAll('[data-calc-scenario]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-calc-scenario');
          var sc = SCENARIOS[key];
          if (!sc) return;
          state.activeScenario = key;
          state.essencialQty = sc.essencialQty;
          state.proQty = sc.proQty;
          state.completoQty = sc.completoQty;
          state.ownDailyVideos = sc.ownDailyVideos;
          renderCalc();
          toast('Cenário aplicado: ' + sc.label, 'info');
        });
      });

      updateOutputsOnly();
    }

    renderCalc();
  };
})();
