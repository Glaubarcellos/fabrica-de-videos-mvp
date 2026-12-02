/* ============================================================================
 * Fábrica de Vídeos — Experiência Real do Cliente & Cinema Google Flow
 * Módulo exclusivo: js/client-experience.js
 * Contrato global: window.FabricaMVP.renderRealShowcaseView(container)
 * Compatível com <script src="js/client-experience.js"></script> (https:// e file://)
 * ============================================================================ */

(function () {
  'use strict';

  window.FabricaMVP = window.FabricaMVP || {};

  /* --------------------------------------------------------------------------
   * 1. Catálogo Real de Mídia (Vídeos MP4 & Fotos Fotorrealistas)
   * -------------------------------------------------------------------------- */
  var MEDIA = {
    videos: {
      explainer: 'assets/videos/habitese-explicativo.mp4',
      loteamento: 'assets/videos/loteamento-flow.mp4',
      casaTour: 'assets/videos/casa-tour-flow.mp4',
      apresentadora: 'assets/videos/apresentadora-habitese-flow.mp4',
      kenBurns: 'assets/videos/tour-fotos-kenburns.mp4'
    },
    images: {
      lot1: 'assets/images/loteamento-1-terreno.jpg',
      lot2: 'assets/images/loteamento-2-obra.jpg',
      lot3: 'assets/images/loteamento-3-pronto.jpg',
      casa1: 'assets/images/casa-1-fachada.jpg',
      casa2: 'assets/images/casa-2-living.jpg',
      avatar: 'assets/images/avatar-apresentadora.jpg'
    }
  };

  var SHOWCASE_CASES = [
    {
      id: 'loteamento',
      filterGroup: 'flow',
      badge: 'Google Flow · Veo 3.1',
      badgeClass: 'badge-indigo',
      title: 'Caso 1 — Terreno Vazio → Loteamento Pronto',
      subtitle: 'Venda para loteadoras e incorporadoras antes da obra ficar pronta',
      videoSrc: MEDIA.videos.loteamento,
      poster: MEDIA.images.lot3,
      costTag: '20 créditos Veo 3.1 Fast · Alto impacto comercial',
      pitch:
        'A partir de fotos reais da gleba, mostramos a evolução completa do terreno vazio até a infraestrutura e o condomínio entregue — o argumento visual que destrava pré-vendas e contratos de alto ticket com loteadoras.',
      photos: [
        {
          src: MEDIA.images.lot1,
          label: 'Estágio 1: Terreno Vazio',
          caption: 'Estágio 1 — Gleba original sem benfeitorias (foto-base de entrada).'
        },
        {
          src: MEDIA.images.lot2,
          label: 'Estágio 2: Obra / Infraestrutura',
          caption: 'Estágio 2 — Terraplenagem, pavimentação, guias e infraestrutura urbana.'
        },
        {
          src: MEDIA.images.lot3,
          label: 'Estágio 3: Condomínio Pronto',
          caption: 'Estágio 3 — Loteamento urbanizado, paisagismo pronto e áreas de lazer.'
        }
      ],
      highlightNote: null
    },
    {
      id: 'casa-tour',
      filterGroup: 'flow',
      badge: 'Google Flow · Veo 3.1',
      badgeClass: 'badge-indigo',
      title: 'Caso 2 — Fotos da Casa → Mega Vídeo Tour',
      subtitle: 'Fachada com piscina + Living integrado e cozinha gourmet em movimento real',
      videoSrc: MEDIA.videos.casaTour,
      poster: MEDIA.images.casa1,
      costTag: '40 créditos Veo 3.1 Fast (2 clipes) + corte FFmpeg',
      pitch:
        'Transformamos apenas 2 fotografias estáticas do imóvel de alto padrão em um tour cinematográfico fluido, preservando arquitetura, proporções, iluminação natural e acabamentos reais.',
      photos: [
        {
          src: MEDIA.images.casa1,
          label: 'Foto 1: Fachada & Piscina',
          caption: 'Foto original — Fachada contemporânea com piscina de borda infinita.'
        },
        {
          src: MEDIA.images.casa2,
          label: 'Foto 2: Living & Gourmet',
          caption: 'Foto original — Living amplo integrado à cozinha gourmet planejada.'
        }
      ],
      highlightNote: null
    },
    {
      id: 'apresentadora',
      filterGroup: 'flow',
      badge: 'Voz & Fala PT-BR Real',
      badgeClass: 'badge-green',
      title: 'Caso 3 — Foto de Pessoa → Apresentadora Falando em PT-BR',
      subtitle: 'Apresentadora virtual conduzindo a oferta na frente do imóvel com áudio natural',
      videoSrc: MEDIA.videos.apresentadora,
      poster: MEDIA.images.avatar,
      costTag: '20 créditos Veo 3.1 Fast · Áudio sincronizado PT-BR',
      pitch:
        'O corretor não precisa travar diante da câmera nem reservar diária de gravação. A apresentadora sintética da marca apresenta o imóvel com dicção limpa em português do Brasil.',
      photos: [
        {
          src: MEDIA.images.avatar,
          label: 'Foto-base: Apresentadora Sintética',
          caption: 'Foto-base 100% sintética utilizada para gerar a apresentadora falando em PT-BR.'
        }
      ],
      highlightNote: {
        type: 'compliance',
        text: 'Compliance Regra #2: Avatar 100% Sintético (zero uso indevido de imagem)'
      }
    },
    {
      id: 'kenburns',
      filterGroup: 'cpu',
      badge: 'Modo Econômico · R$ 0 GPU',
      badgeClass: 'badge-amber',
      title: 'Caso 4 — Modo Econômico R$ 0 de GPU (FFmpeg Ken Burns)',
      subtitle: 'Vídeo montado 100% em CPU na VPS sobre as 5 fotos estáticas reais — zero alucinação',
      videoSrc: MEDIA.videos.kenBurns,
      poster: MEDIA.images.casa2,
      costTag: 'Custo de GPU: R$ 0,00 · Render ilimitado na VPS',
      pitch:
        'Quando o objetivo é margem máxima e fidelidade geométrica absoluta (plantas, fachadas técnicas ou pacotes de entrada), o motor FFmpeg entrega movimento suave em segundos sem gastar créditos de IA.',
      photos: [
        {
          src: MEDIA.images.casa1,
          label: 'Fachada (Foto Real)',
          caption: 'Foto estática usada no modo econômico FFmpeg Ken Burns (R$ 0 GPU).'
        },
        {
          src: MEDIA.images.casa2,
          label: 'Living (Foto Real)',
          caption: 'Foto estática usada no modo econômico FFmpeg Ken Burns (R$ 0 GPU).'
        },
        {
          src: MEDIA.images.lot3,
          label: 'Condomínio (Foto Real)',
          caption: 'Foto estática usada no modo econômico FFmpeg Ken Burns (R$ 0 GPU).'
        }
      ],
      highlightNote: {
        type: 'compare',
        text: 'Quando usar R$ 0 (FFmpeg): 100% fidelidade garantida, estoque grande e pacotes de entrada. Quando usar Google Flow / GPU Wan 2.2: cenas cinematográficas, obra→pronto, piscina/luz viva e alto padrão.'
      }
    }
  ];

  var BUYER_GALLERY = [
    {
      id: 'casa1',
      src: MEDIA.images.casa1,
      label: 'Fachada & Piscina',
      caption: 'Fachada contemporânea com piscina de borda infinita aquecida e paisagismo.'
    },
    {
      id: 'casa2',
      src: MEDIA.images.casa2,
      label: 'Living & Cozinha Gourmet',
      caption: 'Living integrado com pé-direito duplo, iluminação natural e cozinha gourmet completa.'
    },
    {
      id: 'lot3',
      src: MEDIA.images.lot3,
      label: 'Condomínio & Entorno',
      caption: 'Condomínio arborizado com ruas largas, fiação subterrânea e segurança 24h.'
    }
  ];

  var PORTAL_GALLERY_CHOICES = [
    { id: 'casa1', label: 'Fachada & Piscina', src: MEDIA.images.casa1 },
    { id: 'casa2', label: 'Living & Gourmet', src: MEDIA.images.casa2 },
    { id: 'lot1', label: 'Terreno Original', src: MEDIA.images.lot1 },
    { id: 'lot2', label: 'Obra em Andamento', src: MEDIA.images.lot2 },
    { id: 'lot3', label: 'Condomínio Pronto', src: MEDIA.images.lot3 }
  ];

  var KANBAN_COLUMNS = [
    {
      id: 0,
      title: '1. Entrada do Cliente',
      short: 'Fotos + Ficha recebidas no Portal',
      accent: 'indigo'
    },
    {
      id: 1,
      title: '2. Lote GPU/Flow + FFmpeg',
      short: 'Onda única em lote diluindo custo',
      accent: 'sky'
    },
    {
      id: 2,
      title: '3. Quality Gate & Aprovação (5 min)',
      short: 'DINOv2/LPIPS/SSIM + revisão humana',
      accent: 'amber'
    },
    {
      id: 3,
      title: '4. Site SEO + Social + Ads PAUSED',
      short: 'Astro R$ 0 + selo IA + Ads pausado',
      accent: 'indigo'
    },
    {
      id: 4,
      title: '5. Entrega & Cobrança',
      short: 'Kit liberado + MRR recorrente ativo',
      accent: 'emerald'
    }
  ];

  /* --------------------------------------------------------------------------
   * 2. Estado Compartilhado na Sessão (Conecta Visão 1 ↔ Visão 2 ↔ Visão 3)
   * -------------------------------------------------------------------------- */
  function createInitialKanbanCards() {
    return [
      {
        id: 'op-101',
        client: 'Habitese Imóveis',
        property: 'Casa Alto Padrão Jardins — 420 m²',
        pkg: 'Pacote Completo',
        revenueBrl: 1800,
        mrrBrl: 597,
        opCostBrl: 2.5,
        stage: 3,
        thumb: MEDIA.images.casa1,
        note: 'Site SEO publicado + Meta/Google Ads em PAUSED'
      },
      {
        id: 'op-102',
        client: 'Urbanizadora Reserva Verde',
        property: 'Loteamento Terreno → Pronto (180 lotes)',
        pkg: 'Pacote Pro + Flow',
        revenueBrl: 2400,
        mrrBrl: 497,
        opCostBrl: 4.8,
        stage: 2,
        thumb: MEDIA.images.lot3,
        note: 'Quality Gate 97/100 · aguardando 1 clique'
      },
      {
        id: 'op-103',
        client: 'Imobiliária Prime Moema',
        property: 'Cobertura Duplex 280 m² (5 fotos)',
        pkg: 'Pacote Essencial (FFmpeg)',
        revenueBrl: 350,
        mrrBrl: 0,
        opCostBrl: 0.4,
        stage: 1,
        thumb: MEDIA.images.casa2,
        note: 'Modo Econômico CPU + voz Kokoro R$ 0 GPU'
      },
      {
        id: 'op-104',
        client: 'Habitese Alto Padrão',
        property: 'Residência Vila Nova Conceição — 390 m²',
        pkg: 'Pacote Pro',
        revenueBrl: 1200,
        mrrBrl: 297,
        opCostBrl: 2.2,
        stage: 0,
        thumb: MEDIA.images.avatar,
        note: 'Fotos + roteiro prontos para o lote das 08h'
      }
    ];
  }

  var state = {
    caseFilter: 'all',
    activeView: 'comprador', // 'comprador' | 'portal' | 'operacao'

    // Estado da Visão 1 (Página Real do Imóvel)
    buyerMediaMode: 'photo', // 'photo' | 'video'
    buyerPhotoIdx: 0,
    buyerAvatarOpen: false,
    buyerShowSchema: false,

    // Leads compartilhados (Visão 1 alimenta Visão 2 ao vivo!)
    unreadLeadsFromBuyer: 0,
    leads: [
      {
        id: 'lead-init-1',
        name: 'Ricardo Almeida',
        whatsapp: '(11) 98412-3390',
        property: 'Casa Alto Padrão nos Jardins — 420 m²',
        slot: 'Sábado · 10h30',
        message: 'Assisti ao vídeo tour completo e gostaria de visitar com minha esposa.',
        origin: 'Página SEO · Google Orgânico',
        createdAt: 'Hoje · 09:42',
        isFresh: false
      },
      {
        id: 'lead-init-2',
        name: 'Camila Ferreira',
        whatsapp: '(11) 99105-7741',
        property: 'Loteamento Reserva Verde — Condomínio',
        slot: 'Quinta · 16h00',
        message: 'Vi o vídeo da evolução do terreno pronto no Instagram. Quero tabela de lotes.',
        origin: 'Reels 9:16 · Bio Link',
        createdAt: 'Hoje · 08:15',
        isFresh: false
      }
    ],

    // Pedidos do Portal do Cliente (Visão 2)
    portalOrders: [
      {
        id: 'PED-2041',
        title: 'Casa Alto Padrão nos Jardins — 420 m²',
        neighborhood: 'Jardins, São Paulo — SP',
        price: 'R$ 3.450.000',
        extras: ['Vídeo Tour Flow', 'Avatar PT-BR', 'Site SEO', 'Ads PAUSED'],
        status: 'waiting_approval', // 'queued' | 'waiting_approval' | 'published'
        videoSrc: MEDIA.videos.casaTour,
        videoTitle: 'Mega Vídeo Tour — Casa Jardins 420 m²',
        thumb: MEDIA.images.casa1,
        seoUrl: 'habitese.com.br/imoveis/casa-alto-padrao-jardins-420m2'
      },
      {
        id: 'PED-2040',
        title: 'Loteamento Reserva Verde (Terreno → Pronto)',
        neighborhood: 'Interior de SP · Acesso Castelo Branco',
        price: 'Lotes a partir de R$ 285.000',
        extras: ['Evolução Flow 3 Estágios', 'Site SEO', 'Kit Reels'],
        status: 'waiting_approval',
        videoSrc: MEDIA.videos.loteamento,
        videoTitle: 'Evolução Real — Terreno Vazio → Loteamento Pronto',
        thumb: MEDIA.images.lot3,
        seoUrl: 'habitese.com.br/loteamentos/reserva-verde'
      },
      {
        id: 'PED-2039',
        title: 'Tour Econômico 5 Fotos — Estoque Habitese',
        neighborhood: 'Pinheiros, São Paulo — SP',
        price: 'R$ 1.890.000',
        extras: ['FFmpeg Ken Burns (R$ 0 GPU)', 'Site SEO'],
        status: 'published',
        videoSrc: MEDIA.videos.kenBurns,
        videoTitle: 'Modo Econômico R$ 0 GPU — Tour 5 Fotos Reais',
        thumb: MEDIA.images.casa2,
        seoUrl: 'habitese.com.br/imoveis/pinheiros-alto-padrao'
      }
    ],
    portalSelectedPhotos: ['casa1', 'casa2', 'lot3'],
    portalOrderCounter: 2042,

    // Esteira Kanban (Visão 3)
    kanbanCards: createInitialKanbanCards(),
    kanbanStepCount: 0,

    // Referência ao container atual para re-renders cirúrgicos
    rootContainer: null
  };

  /* --------------------------------------------------------------------------
   * 3. Helpers Utilitários
   * -------------------------------------------------------------------------- */
  function esc(val) {
    if (val === null || val === undefined) return '';
    return String(val)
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

  function toast(msg, type) {
    if (window.FabricaMVP && typeof window.FabricaMVP.showToast === 'function') {
      window.FabricaMVP.showToast(msg, type || 'info');
    }
  }

  function navTo(tabId, opts) {
    if (window.FabricaMVP && typeof window.FabricaMVP.navigate === 'function') {
      window.FabricaMVP.navigate(tabId, opts);
    } else {
      toast('Navegação solicitada para "' + tabId + '".', 'info');
    }
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast(successMsg || 'Copiado para a área de transferência.', 'success');
      }).catch(function () {
        toast(successMsg || 'Kit preparado para envio.', 'info');
      });
    } else {
      toast(successMsg || 'Kit preparado para envio.', 'info');
    }
  }

  function nowTimeLabel() {
    var d = new Date();
    var h = String(d.getHours()).padStart(2, '0');
    var m = String(d.getMinutes()).padStart(2, '0');
    return 'Agora · ' + h + ':' + m;
  }

  function slugify(str) {
    return String(str || 'imovel-novo')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'imovel-habitese';
  }

  /* --------------------------------------------------------------------------
   * 4. Injeção de CSS Dedicado (<style id="real-showcase-styles">)
   * -------------------------------------------------------------------------- */
  function ensureStyles() {
    if (document.getElementById('real-showcase-styles')) return;
    var style = document.createElement('style');
    style.id = 'real-showcase-styles';
    style.textContent = [
      '.rs-wrap { display: flex; flex-direction: column; gap: 34px; }',

      /* Hero Cinema Real (Bloco 1) */
      '.rs-hero-cinema {',
      '  position: relative; overflow: hidden; border-radius: var(--radius-xl);',
      '  border: 1px solid rgba(99, 102, 241, 0.36);',
      '  background: radial-gradient(640px 360px at 90% 10%, rgba(16, 185, 129, 0.16), transparent 65%),',
      '              radial-gradient(620px 340px at 8% 0%, rgba(99, 102, 241, 0.2), transparent 64%),',
      '              linear-gradient(160deg, #131c36 0%, #0a1020 100%);',
      '  padding: clamp(18px, 3vw, 30px); box-shadow: var(--shadow-lg);',
      '}',
      '.rs-hero-grid { display: grid; grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.92fr); gap: 24px; align-items: stretch; }',
      '.rs-cinema-frame { display: flex; flex-direction: column; border-radius: 16px; overflow: hidden; border: 1px solid rgba(148, 163, 184, 0.24); background: #050811; box-shadow: 0 20px 48px rgba(0, 0, 0, 0.55); }',
      '.rs-cinema-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding: 10px 14px; background: linear-gradient(90deg, rgba(99, 102, 241, 0.24), rgba(16, 185, 129, 0.18)); border-bottom: 1px solid rgba(148, 163, 184, 0.2); font-size: 0.75rem; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #f8fafc; }',
      '.rs-live-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--emerald-bright); box-shadow: 0 0 0 3px rgba(52, 211, 153, 0.28); display: inline-block; flex-shrink: 0; }',
      '.rs-video-box { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #04070f; overflow: hidden; }',
      '.rs-video-box video { width: 100%; height: 100%; object-fit: cover; display: block; background: #04070f; }',
      '.rs-cinema-caption { padding: 11px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; background: rgba(11, 16, 32, 0.94); border-top: 1px solid rgba(148, 163, 184, 0.14); font-size: 0.81rem; color: var(--text-secondary); }',

      '.rs-hero-copy { display: flex; flex-direction: column; justify-content: space-between; gap: 16px; }',
      '.rs-hero-title { font-size: clamp(1.35rem, 2.3vw, 1.9rem); font-weight: 800; line-height: 1.18; letter-spacing: -0.025em; margin: 4px 0 8px; }',
      '.rs-hero-title span { background: linear-gradient(95deg, #a5b4fc 0%, #34d399 65%, #6ee7b7 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }',
      '.rs-pack-list { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr; gap: 8px; }',
      '.rs-pack-list li { display: flex; align-items: flex-start; gap: 9px; padding: 9px 11px; border-radius: 10px; background: rgba(11, 16, 32, 0.65); border: 1px solid rgba(148, 163, 184, 0.14); font-size: 0.85rem; color: var(--text-secondary); line-height: 1.4; }',
      '.rs-pack-icon { width: 22px; height: 22px; border-radius: 6px; background: var(--emerald-soft); color: var(--emerald-bright); border: 1px solid var(--emerald-border); display: inline-flex; align-items: center; justify-content: center; font-weight: 800; font-size: 0.74rem; flex-shrink: 0; margin-top: 1px; }',
      '.rs-cost-seal { padding: 12px 14px; border-radius: 12px; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.36); color: #fde68a; font-size: 0.82rem; line-height: 1.45; }',
      '.rs-cost-seal strong { color: #fef3c7; display: block; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 3px; }',
      '.rs-hero-actions { display: flex; flex-wrap: wrap; gap: 10px; }',

      /* Bloco 2 — 4 Casos Reais MP4 */
      '.rs-cases-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }',
      '.rs-case-card { display: flex; flex-direction: column; gap: 14px; padding: 18px; }',
      '.rs-case-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; }',
      '.rs-case-title { font-size: 1.06rem; font-weight: 800; margin: 0 0 3px; color: var(--text-primary); }',
      '.rs-case-sub { font-size: 0.84rem; color: var(--text-muted); margin: 0; }',
      '.rs-case-video { border-radius: 12px; overflow: hidden; border: 1px solid rgba(148, 163, 184, 0.22); background: #04070f; aspect-ratio: 16 / 9; position: relative; }',
      '.rs-case-video video { width: 100%; height: 100%; object-fit: cover; display: block; }',
      '.rs-case-pitch { font-size: 0.86rem; color: var(--text-secondary); line-height: 1.5; margin: 0; }',

      '.rs-thumb-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(115px, 1fr)); gap: 10px; }',
      '.rs-thumb-btn { appearance: none; padding: 0; border-radius: 10px; overflow: hidden; border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(11, 16, 32, 0.9); cursor: pointer; text-align: left; transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease; display: flex; flex-direction: column; }',
      '.rs-thumb-btn:hover { transform: translateY(-2px); border-color: var(--indigo-bright); box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4); }',
      '.rs-thumb-img-wrap { position: relative; width: 100%; aspect-ratio: 16 / 10; overflow: hidden; background: #070b14; }',
      '.rs-thumb-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.25s ease; }',
      '.rs-thumb-btn:hover .rs-thumb-img-wrap img { transform: scale(1.06); }',
      '.rs-thumb-zoom { position: absolute; right: 6px; bottom: 6px; padding: 2px 7px; border-radius: 999px; background: rgba(7, 11, 20, 0.82); color: #f8fafc; font-size: 0.68rem; font-weight: 700; border: 1px solid rgba(255, 255, 255, 0.18); }',
      '.rs-thumb-label { padding: 7px 9px; font-size: 0.74rem; font-weight: 700; color: var(--text-primary); line-height: 1.25; }',

      '.rs-note-compliance { padding: 10px 12px; border-radius: 10px; background: var(--emerald-soft); border: 1px solid var(--emerald-border); color: #a7f3d0; font-size: 0.82rem; font-weight: 700; display: flex; align-items: center; gap: 8px; }',
      '.rs-note-compare { padding: 11px 13px; border-radius: 10px; background: rgba(14, 165, 233, 0.1); border: 1px solid rgba(14, 165, 233, 0.32); color: #bae6fd; font-size: 0.82rem; line-height: 1.48; }',
      '.rs-case-foot { margin-top: auto; padding-top: 8px; border-top: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; font-size: 0.78rem; color: var(--text-muted); }',

      /* Bloco 3 — Alternador 3 Visões Reais */
      '.rs-view-switcher { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 20px; }',
      '.rs-view-pill { appearance: none; text-align: left; padding: 15px 16px; border-radius: 14px; border: 1px solid var(--border-strong); background: rgba(18, 25, 45, 0.84); color: var(--text-secondary); cursor: pointer; transition: all 0.18s ease; font-family: inherit; display: flex; flex-direction: column; gap: 5px; position: relative; }',
      '.rs-view-pill:hover { border-color: rgba(129, 140, 248, 0.55); transform: translateY(-2px); background: rgba(24, 34, 62, 0.94); }',
      '.rs-view-pill.active { background: linear-gradient(135deg, rgba(99, 102, 241, 0.24) 0%, rgba(16, 185, 129, 0.16) 100%); border-color: var(--emerald-bright); color: #ffffff; box-shadow: 0 12px 28px rgba(16, 185, 129, 0.16), 0 0 0 1px rgba(52, 211, 153, 0.35); }',
      '.rs-view-pill-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
      '.rs-view-num { font-size: 0.72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: var(--indigo-bright); }',
      '.rs-view-pill.active .rs-view-num { color: var(--emerald-bright); }',
      '.rs-view-pill strong { font-size: 0.98rem; color: #f8fafc; line-height: 1.25; }',
      '.rs-view-pill span.rs-vp-sub { font-size: 0.79rem; color: var(--text-muted); line-height: 1.35; }',
      '.rs-view-pill.active span.rs-vp-sub { color: #e2e8f0; }',
      '.rs-lead-ping { display: inline-flex; align-items: center; gap: 5px; padding: 2px 8px; border-radius: 999px; background: var(--emerald); color: #052e16; font-size: 0.72rem; font-weight: 800; }',

      /* Visão 1 — Portal Editorial Real do Imóvel (Tema Editorial Claro Clean dentro do Browser Frame) */
      '.rs-portal-browser { border-radius: 18px; overflow: hidden; border: 1px solid var(--border-strong); background: #f8fafc; color: #0f172a; box-shadow: var(--shadow-lg); }',
      '.rs-portal-chrome { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding: 11px 16px; background: #0f172a; border-bottom: 1px solid rgba(148, 163, 184, 0.2); }',
      '.rs-portal-seo-strip { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 18px; background: #ecfdf5; border-bottom: 1px solid #d1fae5; color: #065f46; }',
      '.rs-seo-chip { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; background: #ffffff; border: 1px solid #a7f3d0; color: #065f46; font-size: 0.74rem; font-weight: 700; }',
      '.rs-seo-chip.indigo { border-color: #c7d2fe; color: #3730a3; background: #eef2ff; }',
      '.rs-editorial-head { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; padding: 16px 24px; background: #ffffff; border-bottom: 1px solid #e2e8f0; }',
      '.rs-editorial-brand { display: inline-flex; align-items: center; gap: 10px; color: #0f172a; font-weight: 900; letter-spacing: 0.06em; font-size: 1.05rem; }',
      '.rs-editorial-mark { width: 34px; height: 34px; border-radius: 9px; background: linear-gradient(135deg, #059669, #0f172a); color: #ffffff; display: inline-flex; align-items: center; justify-content: center; font-weight: 900; }',
      '.rs-editorial-nav { display: flex; gap: 16px; flex-wrap: wrap; font-size: 0.84rem; color: #475569; font-weight: 600; }',
      '.rs-editorial-body { padding: 24px; background: #f8fafc; }',
      '.rs-editorial-grid { display: grid; grid-template-columns: minmax(0, 1.38fr) minmax(300px, 0.85fr); gap: 24px; align-items: start; }',

      '.rs-stage-box { position: relative; border-radius: 16px; overflow: hidden; background: #0b1120; aspect-ratio: 16 / 10; border: 1px solid #cbd5e1; box-shadow: 0 14px 32px rgba(15, 23, 42, 0.14); }',
      '.rs-stage-box img, .rs-stage-box video { width: 100%; height: 100%; object-fit: cover; display: block; }',
      '.rs-stage-box img { cursor: zoom-in; }',
      '.rs-stage-controls { position: absolute; left: 14px; right: 14px; bottom: 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; pointer-events: none; }',
      '.rs-stage-controls > * { pointer-events: auto; }',
      '.rs-stage-pill-info { padding: 6px 12px; border-radius: 999px; background: rgba(15, 23, 42, 0.82); color: #f8fafc; font-size: 0.78rem; font-weight: 600; backdrop-filter: blur(6px); }',
      '.rs-buyer-thumbs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-top: 12px; }',
      '.rs-bthumb { appearance: none; padding: 0; border-radius: 10px; overflow: hidden; border: 2px solid transparent; background: #ffffff; cursor: pointer; text-align: left; box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08); transition: all 0.16s ease; }',
      '.rs-bthumb:hover { transform: translateY(-1px); border-color: #6366f1; }',
      '.rs-bthumb.active { border-color: #059669; box-shadow: 0 0 0 2px rgba(5, 150, 105, 0.25); }',
      '.rs-bthumb-img { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: #0f172a; }',
      '.rs-bthumb-img img { width: 100%; height: 100%; object-fit: cover; display: block; }',
      '.rs-bthumb-play { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(15, 23, 42, 0.54); color: #ffffff; font-weight: 800; font-size: 0.76rem; }',
      '.rs-bthumb-txt { padding: 6px 8px; font-size: 0.73rem; font-weight: 700; color: #1e293b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',

      '.rs-prop-card-light { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; margin-top: 16px; box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05); }',
      '.rs-prop-card-light h3, .rs-prop-card-light h4 { color: #0f172a; }',
      '.rs-prop-card-light p { color: #475569; }',
      '.rs-light-specs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 16px 0; }',
      '.rs-light-spec { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 11px; padding: 11px 10px; text-align: center; }',
      '.rs-light-spec strong { display: block; font-size: 1rem; color: #0f172a; font-weight: 800; }',
      '.rs-light-spec span { font-size: 0.73rem; color: #64748b; font-weight: 600; }',
      '.rs-light-price { font-size: 1.75rem; font-weight: 900; color: #059669; letter-spacing: -0.02em; }',

      '.rs-presenter-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 18px; box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06); margin-bottom: 16px; }',
      '.rs-presenter-row { display: flex; align-items: center; gap: 13px; }',
      '.rs-presenter-avatar { width: 64px; height: 64px; border-radius: 14px; object-fit: cover; border: 2px solid #10b981; cursor: zoom-in; flex-shrink: 0; }',
      '.rs-presenter-video-wrap { margin-top: 12px; border-radius: 12px; overflow: hidden; background: #050811; border: 1px solid #cbd5e1; aspect-ratio: 16 / 9; }',
      '.rs-presenter-video-wrap video { width: 100%; height: 100%; object-fit: cover; display: block; }',

      '.rs-light-form-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.07); }',
      '.rs-light-form-card label { display: block; font-size: 0.78rem; font-weight: 700; color: #334155; margin-bottom: 4px; }',
      '.rs-light-form-card input, .rs-light-form-card select, .rs-light-form-card textarea { background: #f8fafc; color: #0f172a; border: 1px solid #cbd5e1; border-radius: 9px; padding: 9px 11px; font-size: 0.88rem; }',
      '.rs-light-form-card input:focus, .rs-light-form-card select:focus, .rs-light-form-card textarea:focus { border-color: #059669; box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.18); }',
      '.rs-form-field { margin-bottom: 11px; }',
      '.rs-lead-confirm { margin-top: 12px; padding: 11px 13px; border-radius: 11px; background: #ecfdf5; border: 1px solid #6ee7b7; color: #065f46; font-size: 0.83rem; }',

      /* Visão 2 — Portal do Cliente / Corretor */
      '.rs-portal-banner { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 18px 20px; border-radius: 16px; background: linear-gradient(135deg, rgba(16, 185, 129, 0.16), rgba(99, 102, 241, 0.16)); border: 1px solid rgba(52, 211, 153, 0.36); margin-bottom: 20px; }',
      '.rs-portal-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 20px; align-items: start; }',
      '.rs-photo-picker { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; margin-top: 6px; }',
      '.rs-photo-pick { position: relative; padding: 0; border-radius: 9px; overflow: hidden; border: 2px solid var(--border); background: #070b14; cursor: pointer; aspect-ratio: 4 / 3; transition: all 0.15s ease; }',
      '.rs-photo-pick img { width: 100%; height: 100%; object-fit: cover; display: block; opacity: 0.72; }',
      '.rs-photo-pick.selected { border-color: var(--emerald-bright); box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.25); }',
      '.rs-photo-pick.selected img { opacity: 1; }',
      '.rs-photo-check { position: absolute; top: 4px; right: 4px; width: 18px; height: 18px; border-radius: 999px; background: var(--emerald); color: #052e16; font-size: 0.7rem; font-weight: 900; display: flex; align-items: center; justify-content: center; }',
      '.rs-check-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 12px 0; }',
      '.rs-check-item { display: flex; align-items: center; gap: 7px; padding: 9px 10px; border-radius: 10px; background: rgba(11, 16, 32, 0.72); border: 1px solid var(--border); font-size: 0.8rem; color: var(--text-secondary); cursor: pointer; }',
      '.rs-order-thumb { width: 52px; height: 38px; border-radius: 7px; object-fit: cover; border: 1px solid var(--border); cursor: zoom-in; flex-shrink: 0; }',
      '.rs-lead-list { display: flex; flex-direction: column; gap: 10px; }',
      '.rs-lead-item { padding: 13px 14px; border-radius: 12px; background: rgba(11, 16, 32, 0.76); border: 1px solid var(--border); display: flex; flex-direction: column; gap: 5px; }',
      '.rs-lead-item.fresh { border-color: var(--emerald-border); background: rgba(16, 185, 129, 0.1); }',

      /* Visão 3 — Bastidores da Operação (Kanban 5 Colunas) */
      '.rs-kanban-controls { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; padding: 18px 20px; border-radius: 16px; background: rgba(18, 25, 45, 0.92); border: 1px solid var(--indigo-border); margin-bottom: 18px; }',
      '.rs-kanban-board { display: grid; grid-template-columns: repeat(5, minmax(215px, 1fr)); gap: 12px; overflow-x: auto; padding-bottom: 8px; }',
      '.rs-kcol { border-radius: 14px; background: rgba(11, 16, 32, 0.82); border: 1px solid var(--border); padding: 12px; display: flex; flex-direction: column; gap: 10px; min-height: 290px; }',
      '.rs-kcol-head { padding-bottom: 9px; border-bottom: 1px solid var(--border); }',
      '.rs-kcol-title { font-size: 0.83rem; font-weight: 800; color: var(--text-primary); margin: 0 0 3px; display: flex; align-items: center; justify-content: space-between; gap: 6px; }',
      '.rs-kcol-sub { font-size: 0.73rem; color: var(--text-muted); margin: 0; }',
      '.rs-kcard { border-radius: 11px; background: linear-gradient(180deg, rgba(23, 32, 56, 0.96), rgba(16, 23, 42, 0.98)); border: 1px solid rgba(148, 163, 184, 0.2); padding: 11px; display: flex; flex-direction: column; gap: 7px; animation: fadeSlide 0.2s ease-out; }',
      '.rs-kcard.done { border-color: var(--emerald-border); background: linear-gradient(180deg, rgba(16, 185, 129, 0.14), rgba(16, 23, 42, 0.98)); }',
      '.rs-kcard-top { display: flex; align-items: center; gap: 8px; }',
      '.rs-kcard-img { width: 38px; height: 30px; border-radius: 6px; object-fit: cover; flex-shrink: 0; border: 1px solid var(--border); cursor: zoom-in; }',
      '.rs-kcard-client { font-size: 0.72rem; font-weight: 700; color: var(--indigo-bright); text-transform: uppercase; letter-spacing: 0.04em; }',
      '.rs-kcard-prop { font-size: 0.81rem; font-weight: 700; color: #f8fafc; line-height: 1.25; }',
      '.rs-kcard-meta { display: flex; justify-content: space-between; gap: 6px; flex-wrap: wrap; font-size: 0.73rem; color: var(--text-secondary); padding-top: 6px; border-top: 1px solid rgba(148, 163, 184, 0.12); }',
      '.rs-kcard-note { font-size: 0.73rem; color: var(--text-muted); line-height: 1.35; }',
      '.rs-op-footer { margin-top: 18px; padding: 16px 18px; border-radius: 14px; background: rgba(15, 23, 42, 0.88); border: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }',

      /* Lightbox & Video Modal Próprios */
      '.rs-lb-backdrop { position: fixed; inset: 0; z-index: 1500; background: rgba(2, 6, 16, 0.92); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); display: flex; align-items: center; justify-content: center; padding: 18px; animation: fadeIn 0.16s ease-out; }',
      '.rs-lb-panel { width: 100%; max-width: 1020px; max-height: calc(100vh - 36px); display: flex; flex-direction: column; gap: 12px; background: #0d1426; border: 1px solid rgba(148, 163, 184, 0.3); border-radius: 18px; padding: 14px; box-shadow: var(--shadow-lg); animation: scaleUp 0.18s ease-out; }',
      '.rs-lb-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }',
      '.rs-lb-stage { position: relative; border-radius: 12px; overflow: hidden; background: #04070f; display: flex; align-items: center; justify-content: center; max-height: 74vh; }',
      '.rs-lb-stage img { max-width: 100%; max-height: 74vh; width: auto; height: auto; object-fit: contain; display: block; }',
      '.rs-lb-stage video { width: 100%; max-height: 74vh; display: block; background: #000; }',
      '.rs-lb-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-size: 0.85rem; color: var(--text-secondary); }',

      /* Responsividade */
      '@media (max-width: 1024px) {',
      '  .rs-hero-grid, .rs-cases-grid, .rs-editorial-grid, .rs-portal-grid { grid-template-columns: 1fr; }',
      '  .rs-view-switcher { grid-template-columns: 1fr; }',
      '}',
      '@media (max-width: 720px) {',
      '  .rs-editorial-body { padding: 14px; }',
      '  .rs-editorial-head { padding: 12px 14px; }',
      '  .rs-light-specs { grid-template-columns: repeat(2, minmax(0, 1fr)); }',
      '  .rs-buyer-thumbs { grid-template-columns: repeat(2, minmax(0, 1fr)); }',
      '  .rs-photo-picker { grid-template-columns: repeat(3, minmax(0, 1fr)); }',
      '  .rs-check-grid { grid-template-columns: 1fr; }',
      '  .rs-hero-actions .btn { width: 100%; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 5. Modal Lightbox (Fotos Reais em Tela Cheia) & Modal de Vídeo Rápido
   * -------------------------------------------------------------------------- */
  var lightboxState = {
    items: [],
    index: 0,
    keyHandler: null
  };

  function closeOverlay() {
    var existing = document.getElementById('rs-overlay-root');
    if (existing) {
      var vids = existing.querySelectorAll('video');
      for (var i = 0; i < vids.length; i++) {
        try { vids[i].pause(); } catch (e) { /* noop */ }
      }
      existing.parentNode.removeChild(existing);
    }
    if (lightboxState.keyHandler) {
      document.removeEventListener('keydown', lightboxState.keyHandler);
      lightboxState.keyHandler = null;
    }
    document.body.style.overflow = '';
  }

  function openPhotoLightbox(items, startIndex) {
    closeOverlay();
    if (!Array.isArray(items) || items.length === 0) return;

    lightboxState.items = items;
    lightboxState.index = Math.max(0, Math.min(startIndex || 0, items.length - 1));

    var root = document.createElement('div');
    root.id = 'rs-overlay-root';
    document.body.appendChild(root);
    document.body.style.overflow = 'hidden';

    function renderLb() {
      var cur = lightboxState.items[lightboxState.index];
      var hasMany = lightboxState.items.length > 1;
      root.innerHTML =
        '<div class="rs-lb-backdrop" id="rs-lb-backdrop" role="dialog" aria-modal="true" aria-label="Visualização ampliada da foto">' +
          '<div class="rs-lb-panel">' +
            '<div class="rs-lb-head">' +
              '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span class="badge badge-indigo">Foto Real · Alta Resolução</span>' +
                '<strong style="font-size:0.95rem;color:#f8fafc;">' + esc(cur.label || 'Foto Real') + '</strong>' +
                (hasMany ? '<span class="badge">' + (lightboxState.index + 1) + ' / ' + lightboxState.items.length + '</span>' : '') +
              '</div>' +
              '<button type="button" class="btn btn-ghost btn-sm" id="rs-lb-close">✕ Fechar</button>' +
            '</div>' +
            '<div class="rs-lb-stage">' +
              '<img src="' + esc(cur.src) + '" alt="' + esc(cur.label || 'Foto real') + '">' +
            '</div>' +
            '<div class="rs-lb-foot">' +
              '<span>' + esc(cur.caption || cur.label || '') + '</span>' +
              (hasMany
                ? '<div style="display:flex;gap:8px;">' +
                    '<button type="button" class="btn btn-secondary btn-sm" id="rs-lb-prev">← Anterior</button>' +
                    '<button type="button" class="btn btn-secondary btn-sm" id="rs-lb-next">Próxima →</button>' +
                  '</div>'
                : ''
              ) +
            '</div>' +
          '</div>' +
        '</div>';

      var backdrop = document.getElementById('rs-lb-backdrop');
      var closeBtn = document.getElementById('rs-lb-close');
      var prevBtn = document.getElementById('rs-lb-prev');
      var nextBtn = document.getElementById('rs-lb-next');

      if (closeBtn) closeBtn.addEventListener('click', closeOverlay);
      if (backdrop) {
        backdrop.addEventListener('click', function (ev) {
          if (ev.target === backdrop) closeOverlay();
        });
      }
      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          lightboxState.index = (lightboxState.index - 1 + lightboxState.items.length) % lightboxState.items.length;
          renderLb();
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          lightboxState.index = (lightboxState.index + 1) % lightboxState.items.length;
          renderLb();
        });
      }
    }

    lightboxState.keyHandler = function (ev) {
      if (ev.key === 'Escape') {
        closeOverlay();
      } else if (ev.key === 'ArrowRight' && lightboxState.items.length > 1) {
        lightboxState.index = (lightboxState.index + 1) % lightboxState.items.length;
        renderLb();
      } else if (ev.key === 'ArrowLeft' && lightboxState.items.length > 1) {
        lightboxState.index = (lightboxState.index - 1 + lightboxState.items.length) % lightboxState.items.length;
        renderLb();
      }
    };
    document.addEventListener('keydown', lightboxState.keyHandler);
    renderLb();
  }

  function openVideoModal(videoSrc, title, poster) {
    closeOverlay();
    var root = document.createElement('div');
    root.id = 'rs-overlay-root';
    document.body.appendChild(root);
    document.body.style.overflow = 'hidden';

    root.innerHTML =
      '<div class="rs-lb-backdrop" id="rs-lb-backdrop" role="dialog" aria-modal="true" aria-label="Reprodutor de vídeo real">' +
        '<div class="rs-lb-panel">' +
          '<div class="rs-lb-head">' +
            '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span class="badge badge-green">Vídeo MP4 Real</span>' +
              '<strong style="font-size:0.95rem;color:#f8fafc;">' + esc(title || 'Vídeo Real') + '</strong>' +
            '</div>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="rs-lb-close">✕ Fechar</button>' +
          '</div>' +
          '<div class="rs-lb-stage">' +
            '<video controls autoplay playsinline preload="metadata" poster="' + esc(poster || MEDIA.images.casa1) + '" src="' + esc(videoSrc) + '"></video>' +
          '</div>' +
          '<div class="rs-lb-foot">' +
            '<span>Arquivo real: <code>' + esc(videoSrc) + '</code></span>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="rs-lb-done">Concluir Revisão</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var backdrop = document.getElementById('rs-lb-backdrop');
    var closeBtn = document.getElementById('rs-lb-close');
    var doneBtn = document.getElementById('rs-lb-done');
    if (closeBtn) closeBtn.addEventListener('click', closeOverlay);
    if (doneBtn) doneBtn.addEventListener('click', closeOverlay);
    if (backdrop) {
      backdrop.addEventListener('click', function (ev) {
        if (ev.target === backdrop) closeOverlay();
      });
    }

    lightboxState.keyHandler = function (ev) {
      if (ev.key === 'Escape') closeOverlay();
    };
    document.addEventListener('keydown', lightboxState.keyHandler);
  }

  /* --------------------------------------------------------------------------
   * 6. BLOCO 1 — Vídeo Explicativo Oficial do Habitese (Hero Cinema Real)
   * -------------------------------------------------------------------------- */
  function renderBlock1HeroHtml() {
    return (
      '<section class="rs-hero-cinema" aria-label="Vídeo Explicativo Oficial do Habitese">' +
        '<div class="rs-hero-grid">' +
          '<div class="rs-cinema-frame">' +
            '<div class="rs-cinema-bar">' +
              '<span style="display:inline-flex;align-items:center;gap:8px;">' +
                '<span class="rs-live-dot" aria-hidden="true"></span>' +
                'VÍDEO REAL GERADO COM GOOGLE FLOW (VEO 3.1) + FFMPEG' +
              '</span>' +
              '<span class="badge badge-green">MP4 Oficial · Áudio PT-BR</span>' +
            '</div>' +
            '<div class="rs-video-box">' +
              '<video id="rs-hero-explainer-video" controls playsinline preload="metadata" poster="' + esc(MEDIA.images.casa1) + '" src="' + esc(MEDIA.videos.explainer) + '">' +
                'Seu navegador não suporta vídeo HTML5.' +
              '</video>' +
            '</div>' +
            '<div class="rs-cinema-caption">' +
              '<span><strong>Habitese — Apresentação Oficial:</strong> Apresentadora PT-BR + Casa Alto Padrão + Evolução de Loteamento montados no FFmpeg.</span>' +
              '<span class="badge badge-indigo">16:9 · Pronto p/ Vender</span>' +
            '</div>' +
          '</div>' +

          '<div class="rs-hero-copy">' +
            '<div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
                '<span class="badge badge-green">Piloto Comercial Real · Habitese</span>' +
                '<span class="badge badge-indigo">Mídia 100% Real (Zero Mockup)</span>' +
              '</div>' +
              '<h1 class="rs-hero-title">' +
                'O que é a <span>Habitese</span> na prática — e como empacotamos isso para vender já' +
              '</h1>' +
              '<p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.55;">' +
                'A <strong>Habitese</strong> é o nosso piloto comercial no mercado imobiliário: pegamos apenas as fotos que o corretor ou loteadora já tem no celular e entregamos, em linha de produção automatizada, um pacote completo que gera visitas e recorrência mensal.' +
              '</p>' +
            '</div>' +

            '<ul class="rs-pack-list">' +
              '<li><span class="rs-pack-icon">1</span><span><strong>Vídeo Tour Cinematográfico + Evolução de Obra:</strong> Google Flow (Veo 3.1) ou Wan 2.2 + modo econômico FFmpeg R$ 0.</span></li>' +
              '<li><span class="rs-pack-icon">2</span><span><strong>Avatar Apresentadora em PT-BR:</strong> rosto 100% sintético ou autorizado, falando os diferenciais do imóvel.</span></li>' +
              '<li><span class="rs-pack-icon">3</span><span><strong>Site SEO Ultra-Rápido + Posts + Ads em PAUSED:</strong> página Astro no Cloudflare Pages (R$ 0/mês) e rascunhos prontos no Meta e Google Ads.</span></li>' +
            '</ul>' +

            '<div class="rs-cost-seal">' +
              '<strong>Transparência Real de Custo (Esta Demonstração)</strong>' +
              'Custo real de geração desta demo no Google Flow PRO: <strong>80 créditos (4 clipes Veo 3.1 Fast)</strong>; montagem final em <strong>FFmpeg R$ 0,00</strong>.' +
            '</div>' +

            '<div class="rs-hero-actions">' +
              '<button type="button" class="btn btn-primary" id="rs-jump-cases">🎬 Ver os 4 Vídeos Reais ↓</button>' +
              '<button type="button" class="btn btn-success" id="rs-jump-views">🏠 Testar Página Real do Cliente ↓</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------------------
   * 7. BLOCO 2 — 4 Vídeos MP4 Reais + Fotos Antes/Depois (Google Flow vs CPU)
   * -------------------------------------------------------------------------- */
  function renderBlock2CasesHtml() {
    var filtered = SHOWCASE_CASES.filter(function (item) {
      if (state.caseFilter === 'all') return true;
      return item.filterGroup === state.caseFilter;
    });

    var cardsHtml = filtered.map(function (c) {
      var thumbsHtml = c.photos.map(function (p, idx) {
        return (
          '<button type="button" class="rs-thumb-btn js-open-case-lb" data-case="' + esc(c.id) + '" data-idx="' + idx + '">' +
            '<div class="rs-thumb-img-wrap">' +
              '<img src="' + esc(p.src) + '" alt="' + esc(p.label) + '" loading="lazy">' +
              '<span class="rs-thumb-zoom">🔍 Ampliar</span>' +
            '</div>' +
            '<div class="rs-thumb-label">' + esc(p.label) + '</div>' +
          '</button>'
        );
      }).join('');

      var noteHtml = '';
      if (c.highlightNote && c.highlightNote.type === 'compliance') {
        noteHtml =
          '<div class="rs-note-compliance">' +
            '<span>🛡️</span>' +
            '<span>' + esc(c.highlightNote.text) + '</span>' +
          '</div>';
      } else if (c.highlightNote && c.highlightNote.type === 'compare') {
        noteHtml =
          '<div class="rs-note-compare">' +
            '<strong>💡 Decisão de Margem para o Sócio:</strong> ' + esc(c.highlightNote.text) +
          '</div>';
      }

      return (
        '<article class="card rs-case-card">' +
          '<div class="rs-case-head">' +
            '<div>' +
              '<h3 class="rs-case-title">' + esc(c.title) + '</h3>' +
              '<p class="rs-case-sub">' + esc(c.subtitle) + '</p>' +
            '</div>' +
            '<span class="badge ' + esc(c.badgeClass) + '">' + esc(c.badge) + '</span>' +
          '</div>' +

          '<div class="rs-case-video">' +
            '<video controls playsinline preload="metadata" poster="' + esc(c.poster) + '" src="' + esc(c.videoSrc) + '">' +
              'Seu navegador não suporta reprodução de vídeo MP4.' +
            '</video>' +
          '</div>' +

          '<p class="rs-case-pitch">' + esc(c.pitch) + '</p>' +

          noteHtml +

          '<div>' +
            '<div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:7px;">' +
              'Fotos Reais de Origem (clique para abrir em tela cheia)' +
            '</div>' +
            '<div class="rs-thumb-strip">' + thumbsHtml + '</div>' +
          '</div>' +

          '<div class="rs-case-foot">' +
            '<span>⚡ ' + esc(c.costTag) + '</span>' +
            '<button type="button" class="btn btn-ghost btn-sm js-open-case-video" data-case="' + esc(c.id) + '">⛶ Tela Cheia</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    return (
      '<section id="rs-block-cases" aria-label="Demonstração Real dos 4 Vídeos MP4">' +
        '<div class="section-header">' +
          '<div>' +
            '<span class="section-kicker">Prova Real de Capacidade · Google Flow (Veo 3.1) vs. Modo CPU R$ 0</span>' +
            '<h2>4 Casos Reais em Vídeo MP4 + Fotos Antes e Depois</h2>' +
            '<p>Dê play nos vídeos reais abaixo e clique em qualquer foto para ampliar. Mostramos desde a evolução completa de um terreno vazio até o modo econômico em FFmpeg a R$ 0 de GPU.</p>' +
          '</div>' +
          '<div class="pill-tabs" role="tablist" aria-label="Filtrar casos de vídeo">' +
            '<button type="button" class="pill-btn js-case-filter' + (state.caseFilter === 'all' ? ' active' : '') + '" data-filter="all">Todos (4)</button>' +
            '<button type="button" class="pill-btn js-case-filter' + (state.caseFilter === 'flow' ? ' active' : '') + '" data-filter="flow">Google Flow Veo 3.1 (3)</button>' +
            '<button type="button" class="pill-btn js-case-filter' + (state.caseFilter === 'cpu' ? ' active' : '') + '" data-filter="cpu">Modo R$ 0 GPU (1)</button>' +
          '</div>' +
        '</div>' +

        '<div class="rs-cases-grid">' + cardsHtml + '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------------------
   * 8. BLOCO 3 — Visão 1: Página Real do Imóvel (Comprador)
   * -------------------------------------------------------------------------- */
  function renderVision1BuyerHtml() {
    var activePhoto = BUYER_GALLERY[state.buyerPhotoIdx] || BUYER_GALLERY[0];

    var stageHtml = '';
    if (state.buyerMediaMode === 'video') {
      stageHtml =
        '<div class="rs-stage-box">' +
          '<video id="rs-buyer-tour-video" controls autoplay playsinline preload="metadata" poster="' + esc(MEDIA.images.casa1) + '" src="' + esc(MEDIA.videos.casaTour) + '"></video>' +
          '<div class="rs-stage-controls">' +
            '<span class="rs-stage-pill-info">🎬 Vídeo Tour Real · Casa Alto Padrão Jardins</span>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="rs-buyer-back-photo">📷 Voltar às Fotos</button>' +
          '</div>' +
        '</div>';
    } else {
      stageHtml =
        '<div class="rs-stage-box">' +
          '<img id="rs-buyer-main-img" src="' + esc(activePhoto.src) + '" alt="' + esc(activePhoto.label) + '" title="Clique para ampliar em tela cheia">' +
          '<div class="rs-stage-controls">' +
            '<span class="rs-stage-pill-info">📷 ' + esc(activePhoto.label) + ' · Clique na foto para ampliar</span>' +
            '<button type="button" class="btn btn-primary btn-sm" id="rs-buyer-play-tour">▶ Assistir Vídeo Tour Real</button>' +
          '</div>' +
        '</div>';
    }

    var thumbsHtml = BUYER_GALLERY.map(function (ph, idx) {
      var isActive = state.buyerMediaMode === 'photo' && state.buyerPhotoIdx === idx;
      return (
        '<button type="button" class="rs-bthumb js-buyer-photo' + (isActive ? ' active' : '') + '" data-idx="' + idx + '">' +
          '<div class="rs-bthumb-img">' +
            '<img src="' + esc(ph.src) + '" alt="' + esc(ph.label) + '" loading="lazy">' +
          '</div>' +
          '<div class="rs-bthumb-txt">' + esc(ph.label) + '</div>' +
        '</button>'
      );
    }).join('') +
      '<button type="button" class="rs-bthumb js-buyer-video-thumb' + (state.buyerMediaMode === 'video' ? ' active' : '') + '">' +
        '<div class="rs-bthumb-img">' +
          '<img src="' + esc(MEDIA.images.casa1) + '" alt="Vídeo Tour Real" loading="lazy">' +
          '<div class="rs-bthumb-play">▶ VÍDEO TOUR</div>' +
        '</div>' +
        '<div class="rs-bthumb-txt">Tour MP4 Real</div>' +
      '</button>';

    var schemaSnippet = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': ['RealEstateListing', 'SingleFamilyResidence'],
      name: 'Casa Alto Padrão nos Jardins — 420 m²',
      url: 'https://habitese.com.br/imoveis/casa-alto-padrao-jardins-420m2',
      offers: { '@type': 'Offer', price: 3450000, priceCurrency: 'BRL' },
      floorSize: { '@type': 'QuantitativeValue', value: 420, unitCode: 'MTK' },
      numberOfRooms: 4,
      video: {
        '@type': 'VideoObject',
        name: 'Vídeo Tour Real — Casa Alto Padrão Jardins 420 m²',
        contentUrl: 'https://cdn.habitese.com.br/videos/casa-tour-flow.mp4'
      }
    }, null, 2);

    var latestBuyerLead = state.leads.length > 0 && state.leads[0].isFresh ? state.leads[0] : null;

    return (
      '<div class="rs-portal-browser">' +
        '<div class="rs-portal-chrome">' +
          '<div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>' +
          '<div class="browser-url">' +
            '<span style="color:var(--emerald-bright);">🔒</span>' +
            '<span class="browser-url-text">https://habitese.com.br/imoveis/casa-alto-padrao-jardins-420m2</span>' +
          '</div>' +
          '<button type="button" class="btn btn-ghost btn-sm" id="rs-toggle-schema">' +
            (state.buyerShowSchema ? 'Ocultar JSON-LD' : '{ } Ver Schema SEO') +
          '</button>' +
        '</div>' +

        '<div class="rs-portal-seo-strip">' +
          '<div style="display:flex;flex-wrap:wrap;gap:7px;">' +
            '<span class="rs-seo-chip indigo">{ } Schema RealEstateListing</span>' +
            '<span class="rs-seo-chip indigo">🎬 VideoObject</span>' +
            '<span class="rs-seo-chip">⚡ Core Web Vitals 99/100</span>' +
            '<span class="rs-seo-chip">☁ Hospedagem Cloudflare Pages R$ 0/mês</span>' +
          '</div>' +
          '<span style="font-size:0.76rem;font-weight:700;">Gerado automaticamente pelo Módulo M9 (Astro)</span>' +
        '</div>' +

        (state.buyerShowSchema
          ? '<div style="padding:14px 20px;background:#0b1120;border-bottom:1px solid #334155;">' +
              '<div style="font-size:0.75rem;color:#94a3b8;font-weight:700;margin-bottom:6px;text-transform:uppercase;">Marcação estruturada entregue no &lt;head&gt; para ranquear no Google Imóveis + Google Vídeos</div>' +
              '<pre class="code-block">' + esc(schemaSnippet) + '</pre>' +
            '</div>'
          : ''
        ) +

        '<div class="rs-editorial-head">' +
          '<div class="rs-editorial-brand">' +
            '<span class="rs-editorial-mark">H</span>' +
            '<span>HABITESE <span style="font-weight:500;color:#64748b;font-size:0.78rem;letter-spacing:0;">IMÓVEIS ALTO PADRÃO</span></span>' +
          '</div>' +
          '<div class="rs-editorial-nav">' +
            '<span>Casas</span><span>Loteamentos</span><span>Vídeo Tours</span>' +
            '<span style="color:#059669;font-weight:800;">● Atendimento Direto</span>' +
          '</div>' +
        '</div>' +

        '<div class="rs-editorial-body">' +
          '<div class="rs-editorial-grid">' +
            // Coluna Esquerda: Galeria + Vídeo Tour + Ficha Técnica
            '<div>' +
              stageHtml +
              '<div class="rs-buyer-thumbs">' + thumbsHtml + '</div>' +

              '<div class="rs-prop-card-light">' +
                '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
                  '<div>' +
                    '<span style="display:inline-block;padding:3px 10px;border-radius:999px;background:#ecfdf5;color:#047857;font-size:0.74rem;font-weight:800;border:1px solid #a7f3d0;margin-bottom:8px;">EXCLUSIVIDADE HABITESE · PRONTA PARA MORAR</span>' +
                    '<h3 style="font-size:1.35rem;font-weight:900;margin:0 0 4px;">Casa Alto Padrão nos Jardins — 420 m²</h3>' +
                    '<p style="margin:0;font-size:0.88rem;color:#64748b;">📍 Jardins, São Paulo — SP · Rua arborizada com segurança 24h</p>' +
                  '</div>' +
                  '<div style="text-align:right;">' +
                    '<div style="font-size:0.74rem;color:#64748b;font-weight:700;text-transform:uppercase;">Valor de venda</div>' +
                    '<div class="rs-light-price">R$ 3.450.000</div>' +
                  '</div>' +
                '</div>' +

                '<div class="rs-light-specs">' +
                  '<div class="rs-light-spec"><strong>420 m²</strong><span>Área construída</span></div>' +
                  '<div class="rs-light-spec"><strong>4 suítes</strong><span>Master c/ closet</span></div>' +
                  '<div class="rs-light-spec"><strong>Piscina</strong><span>Borda infinita</span></div>' +
                  '<div class="rs-light-spec"><strong>4 vagas</strong><span>Garagem coberta</span></div>' +
                '</div>' +

                '<p style="font-size:0.9rem;line-height:1.65;color:#334155;">' +
                  'Projeto arquitetônico contemporâneo com integração total entre o living em pé-direito duplo, a cozinha gourmet em ilha central e a área externa com piscina de borda infinita. Automação de iluminação, marcenaria sob medida e paisagismo assinado.' +
                '</p>' +
              '</div>' +
            '</div>' +

            // Coluna Direita: Card da Apresentadora + Formulário de Visita / WhatsApp
            '<div>' +
              '<div class="rs-presenter-card">' +
                '<div class="rs-presenter-row">' +
                  '<img id="rs-presenter-photo" class="rs-presenter-avatar" src="' + esc(MEDIA.images.avatar) + '" alt="Apresentadora Digital Habitese" title="Clique para ampliar">' +
                  '<div style="min-width:0;flex:1;">' +
                    '<div style="font-size:0.72rem;font-weight:800;color:#059669;text-transform:uppercase;letter-spacing:0.05em;">Apresentação em Vídeo PT-BR</div>' +
                    '<strong style="display:block;font-size:0.96rem;color:#0f172a;">Sofia Mendes · Habitese Digital</strong>' +
                    '<span style="font-size:0.78rem;color:#64748b;">Avatar 100% sintético (Compliance Regra #2)</span>' +
                  '</div>' +
                '</div>' +
                '<button type="button" class="btn btn-primary btn-sm" id="rs-toggle-presenter-video" style="width:100%;margin-top:12px;">' +
                  (state.buyerAvatarOpen ? '✕ Fechar Apresentação em Vídeo' : '▶ Assistir Apresentadora Falando (PT-BR)') +
                '</button>' +
                (state.buyerAvatarOpen
                  ? '<div class="rs-presenter-video-wrap">' +
                      '<video controls autoplay playsinline preload="metadata" poster="' + esc(MEDIA.images.avatar) + '" src="' + esc(MEDIA.videos.apresentadora) + '"></video>' +
                    '</div>'
                  : ''
                ) +
              '</div>' +

              '<div class="rs-light-form-card">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
                  '<h4 style="margin:0;font-size:1.05rem;font-weight:800;color:#0f172a;">Agendar Visita / Falar no WhatsApp</h4>' +
                  '<span style="font-size:0.72rem;font-weight:800;color:#059669;">Resposta em 5 min</span>' +
                '</div>' +
                '<p style="font-size:0.81rem;color:#64748b;margin-bottom:14px;">Teste enviar um lead abaixo: ele cai ao vivo no <strong>Portal do Cliente (Visão 2)</strong>!</p>' +

                '<form id="rs-buyer-lead-form">' +
                  '<div class="rs-form-field">' +
                    '<label for="rs-lead-name">Seu nome</label>' +
                    '<input type="text" id="rs-lead-name" value="Eduardo Monteiro" required>' +
                  '</div>' +
                  '<div class="rs-form-field">' +
                    '<label for="rs-lead-phone">Seu WhatsApp</label>' +
                    '<input type="text" id="rs-lead-phone" value="(11) 99742-1804" required>' +
                  '</div>' +
                  '<div class="rs-form-field">' +
                    '<label for="rs-lead-slot">Melhor horário para visita</label>' +
                    '<select id="rs-lead-slot">' +
                      '<option value="Amanhã · 10h00">Amanhã · 10h00 (Manhã)</option>' +
                      '<option value="Amanhã · 15h30">Amanhã · 15h30 (Tarde)</option>' +
                      '<option value="Sábado · 11h00">Sábado · 11h00 (Fim de semana)</option>' +
                    '</select>' +
                  '</div>' +
                  '<div class="rs-form-field">' +
                    '<label for="rs-lead-msg">Mensagem</label>' +
                    '<textarea id="rs-lead-msg" rows="2">Vi o vídeo tour da Casa nos Jardins (420 m²) e quero agendar visita presencial.</textarea>' +
                  '</div>' +
                  '<button type="submit" class="btn whatsapp-btn" style="width:100%;">💬 Agendar Visita via WhatsApp</button>' +
                '</form>' +

                (latestBuyerLead
                  ? '<div class="rs-lead-confirm">' +
                      '<strong>✓ Lead registrado ao vivo!</strong> ' + esc(latestBuyerLead.name) + ' já apareceu no painel do corretor.' +
                      '<div style="margin-top:8px;">' +
                        '<button type="button" class="btn btn-success btn-sm" id="rs-go-portal-leads">Ver Lead no Portal do Cliente →</button>' +
                      '</div>' +
                    '</div>'
                  : ''
                ) +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* --------------------------------------------------------------------------
   * 9. BLOCO 3 — Visão 2: Portal do Cliente / Corretor
   * -------------------------------------------------------------------------- */
  function renderVision2PortalHtml() {
    var publishedCount = state.portalOrders.filter(function (o) { return o.status === 'published'; }).length;
    var waitingCount = state.portalOrders.filter(function (o) { return o.status === 'waiting_approval'; }).length;

    var pickerHtml = PORTAL_GALLERY_CHOICES.map(function (ch) {
      var isSel = state.portalSelectedPhotos.indexOf(ch.id) !== -1;
      return (
        '<button type="button" class="rs-photo-pick js-portal-pick' + (isSel ? ' selected' : '') + '" data-photo="' + esc(ch.id) + '" title="' + esc(ch.label) + '">' +
          '<img src="' + esc(ch.src) + '" alt="' + esc(ch.label) + '">' +
          (isSel ? '<span class="rs-photo-check">✓</span>' : '') +
        '</button>'
      );
    }).join('');

    var ordersRowsHtml = state.portalOrders.map(function (ord) {
      var statusBadge = '';
      var actionBtn = '';

      if (ord.status === 'published') {
        statusBadge = '<span class="badge badge-green">Publicado no Site SEO + Kit Liberado</span>';
        actionBtn = '<button type="button" class="btn btn-ghost btn-sm js-order-copy" data-id="' + esc(ord.id) + '">📋 Link SEO</button>';
      } else if (ord.status === 'waiting_approval') {
        statusBadge = '<span class="badge badge-amber">Pronto · Aguardando Aprovação</span>';
        actionBtn = '<button type="button" class="btn btn-success btn-sm js-order-approve" data-id="' + esc(ord.id) + '">✓ Aprovar e Publicar no Meu Site</button>';
      } else {
        statusBadge = '<span class="badge badge-indigo">Em Produção na Fábrica (Lote)</span>';
        actionBtn = '<button type="button" class="btn btn-success btn-sm js-order-approve" data-id="' + esc(ord.id) + '">✓ Aprovar e Publicar no Meu Site</button>';
      }

      return (
        '<tr>' +
          '<td>' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<img class="rs-order-thumb js-portal-thumb-lb" src="' + esc(ord.thumb) + '" data-label="' + esc(ord.title) + '" alt="' + esc(ord.title) + '">' +
              '<div>' +
                '<strong style="color:#f8fafc;display:block;font-size:0.86rem;">' + esc(ord.title) + '</strong>' +
                '<span style="font-size:0.76rem;color:var(--text-muted);">' + esc(ord.id) + ' · ' + esc(ord.neighborhood) + ' · ' + esc(ord.price) + '</span>' +
              '</div>' +
            '</div>' +
          '</td>' +
          '<td>' + statusBadge + '</td>' +
          '<td>' +
            '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
              '<button type="button" class="btn btn-secondary btn-sm js-order-video" data-id="' + esc(ord.id) + '">▶ Ver Vídeo Real</button>' +
              actionBtn +
            '</div>' +
          '</td>' +
        '</tr>'
      );
    }).join('');

    var leadsHtml = state.leads.map(function (ld) {
      return (
        '<div class="rs-lead-item' + (ld.isFresh ? ' fresh' : '') + '">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
            '<strong style="color:#f8fafc;font-size:0.9rem;">' + esc(ld.name) + ' · <span style="color:var(--emerald-bright);">' + esc(ld.whatsapp) + '</span></strong>' +
            '<div style="display:flex;gap:6px;align-items:center;">' +
              (ld.isFresh ? '<span class="badge badge-green">NOVO · Visão 1</span>' : '') +
              '<span style="font-size:0.74rem;color:var(--text-muted);">' + esc(ld.createdAt) + '</span>' +
            '</div>' +
          '</div>' +
          '<div style="font-size:0.8rem;color:var(--indigo-bright);font-weight:600;">' + esc(ld.property) + ' · ' + esc(ld.slot) + '</div>' +
          '<div style="font-size:0.81rem;color:var(--text-secondary);">"' + esc(ld.message) + '"</div>' +
          '<div style="font-size:0.73rem;color:var(--text-muted);">Origem rastreada: ' + esc(ld.origin) + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div>' +
        '<div class="rs-portal-banner">' +
          '<div>' +
            '<span class="badge badge-green" style="margin-bottom:6px;">● Plano Completo Ativo · Mensalidade R$ 597/mês</span>' +
            '<h3 style="margin:0 0 3px;font-size:1.25rem;">Bem-vindo, Imobiliária Habitese</h3>' +
            '<p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">Envie as fotos em 60 segundos, aprove o vídeo real em 1 clique e acompanhe seus leads chegando do Google e do WhatsApp.</p>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-primary btn-sm" id="rs-copy-delivery-kit">📋 Copiar Kit de Entrega</button>' +
          '</div>' +
        '</div>' +

        '<div class="grid-4" style="margin-bottom:20px;">' +
          '<div class="stat-box accent-indigo"><span class="stat-label">Imóveis no Portal</span><span class="stat-value">' + state.portalOrders.length + '</span><span class="stat-sub">Fila integrada à Fábrica</span></div>' +
          '<div class="stat-box accent-amber"><span class="stat-label">Aguardando Aprovação</span><span class="stat-value">' + waitingCount + '</span><span class="stat-sub">Revisão em 1 clique</span></div>' +
          '<div class="stat-box accent-green"><span class="stat-label">Publicados Site SEO</span><span class="stat-value">' + publishedCount + '</span><span class="stat-sub">Cloudflare Pages R$ 0</span></div>' +
          '<div class="stat-box accent-green"><span class="stat-label">Leads Captados</span><span class="stat-value">' + state.leads.length + '</span><span class="stat-sub">Sincronizado com Visão 1</span></div>' +
        '</div>' +

        '<div class="rs-portal-grid">' +
          // Coluna Esquerda: Enviar Novo Imóvel em 60 segundos
          '<div class="card">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">' +
              '<h4 style="margin:0;font-size:1.04rem;">Enviar Novo Imóvel em 60 segundos</h4>' +
              '<span class="badge badge-indigo">Upload Simples</span>' +
            '</div>' +
            '<p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px;">Já deixamos um imóvel preenchido para você testar. Clique em <strong>Enviar para a Fábrica</strong> para ver entrar na fila ao vivo.</p>' +

            '<form id="rs-portal-new-order">' +
              '<div class="rs-form-field">' +
                '<label for="rs-ord-title" style="display:block;font-size:0.78rem;color:var(--text-muted);font-weight:700;margin-bottom:4px;">Título do imóvel</label>' +
                '<input type="text" id="rs-ord-title" value="Sobrado Contemporâneo Alto da Boa Vista — 360 m²" required>' +
              '</div>' +
              '<div class="grid-2" style="gap:10px;margin-bottom:11px;">' +
                '<div>' +
                  '<label for="rs-ord-price" style="display:block;font-size:0.78rem;color:var(--text-muted);font-weight:700;margin-bottom:4px;">Preço</label>' +
                  '<input type="text" id="rs-ord-price" value="R$ 2.890.000" required>' +
                '</div>' +
                '<div>' +
                  '<label for="rs-ord-hood" style="display:block;font-size:0.78rem;color:var(--text-muted);font-weight:700;margin-bottom:4px;">Bairro / Cidade</label>' +
                  '<input type="text" id="rs-ord-hood" value="Alto da Boa Vista, SP" required>' +
                '</div>' +
              '</div>' +

              '<div style="margin-bottom:10px;">' +
                '<div style="font-size:0.78rem;color:var(--text-muted);font-weight:700;">Escolher fotos reais da galeria (' + state.portalSelectedPhotos.length + ' selecionadas)</div>' +
                '<div class="rs-photo-picker">' + pickerHtml + '</div>' +
              '</div>' +

              '<div class="rs-check-grid">' +
                '<label class="rs-check-item"><input type="checkbox" id="rs-opt-avatar" checked> <span>Avatar PT-BR</span></label>' +
                '<label class="rs-check-item"><input type="checkbox" id="rs-opt-seo" checked> <span>Site SEO</span></label>' +
                '<label class="rs-check-item"><input type="checkbox" id="rs-opt-ads" checked> <span>Ads PAUSED</span></label>' +
              '</div>' +

              '<button type="submit" class="btn btn-primary" style="width:100%;">🚀 Enviar para a Fábrica</button>' +
            '</form>' +
          '</div>' +

          // Coluna Direita: Pedidos & Aprovação + Painel de Leads
          '<div style="display:flex;flex-direction:column;gap:20px;">' +
            '<div class="card">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
                '<h4 style="margin:0;font-size:1.04rem;">Pedidos &amp; Aprovação do Cliente</h4>' +
                '<span class="badge badge-green">Aprovação Humana em 1 Clique</span>' +
              '</div>' +
              '<div class="table-wrap">' +
                '<table>' +
                  '<thead><tr><th>Imóvel</th><th>Status</th><th>Ações do Corretor</th></tr></thead>' +
                  '<tbody>' + ordersRowsHtml + '</tbody>' +
                '</table>' +
              '</div>' +
            '</div>' +

            '<div class="card">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
                '<div>' +
                  '<h4 style="margin:0;font-size:1.04rem;">Painel de Leads &amp; Retorno do Cliente</h4>' +
                  '<span style="font-size:0.79rem;color:var(--text-muted);">Leads enviados pelo formulário de WhatsApp na Visão 1 aparecem aqui na hora.</span>' +
                '</div>' +
                '<button type="button" class="btn btn-secondary btn-sm" id="rs-copy-delivery-kit-2">📋 Copiar Kit de Entrega</button>' +
              '</div>' +
              '<div class="rs-lead-list">' + leadsHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* --------------------------------------------------------------------------
   * 10. BLOCO 3 — Visão 3: Bastidores da Nossa Operação (Kanban em Escala)
   * -------------------------------------------------------------------------- */
  function renderVision3OperationHtml() {
    var totalRev = 0;
    var totalMrr = 0;
    var totalOpCost = 0;
    var deliveredCount = 0;

    state.kanbanCards.forEach(function (c) {
      totalRev += c.revenueBrl;
      totalMrr += c.mrrBrl;
      totalOpCost += c.opCostBrl;
      if (c.stage === 4) deliveredCount++;
    });

    var grossMarginPct = totalRev > 0 ? (((totalRev - totalOpCost) / totalRev) * 100) : 0;

    var columnsHtml = KANBAN_COLUMNS.map(function (col) {
      var cardsInCol = state.kanbanCards.filter(function (c) { return c.stage === col.id; });
      var cardsHtml = cardsInCol.length > 0
        ? cardsInCol.map(function (card) {
            return (
              '<div class="rs-kcard' + (card.stage === 4 ? ' done' : '') + '">' +
                '<div class="rs-kcard-top">' +
                  '<img class="rs-kcard-img js-kanban-thumb-lb" src="' + esc(card.thumb) + '" data-label="' + esc(card.property) + '" alt="' + esc(card.property) + '">' +
                  '<div style="min-width:0;">' +
                    '<div class="rs-kcard-client">' + esc(card.client) + '</div>' +
                    '<div class="rs-kcard-prop">' + esc(card.property) + '</div>' +
                  '</div>' +
                '</div>' +
                '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                  '<span class="badge badge-indigo">' + esc(card.pkg) + '</span>' +
                '</div>' +
                '<div class="rs-kcard-note">' + esc(card.note) + '</div>' +
                '<div class="rs-kcard-meta">' +
                  '<span>Receita: <strong style="color:var(--emerald-bright);">' + formatBRL(card.revenueBrl, 0) + (card.mrrBrl > 0 ? ' + ' + formatBRL(card.mrrBrl, 0) + '/m' : '') + '</strong></span>' +
                  '<span>Custo op.: <strong style="color:var(--amber-bright);">~' + formatBRL(card.opCostBrl, 2) + '</strong></span>' +
                '</div>' +
              '</div>'
            );
          }).join('')
        : '<div style="font-size:0.78rem;color:var(--text-dim);padding:18px 8px;text-align:center;border:1px dashed rgba(148,163,184,0.16);border-radius:10px;">Sem lotes nesta coluna</div>';

      return (
        '<div class="rs-kcol">' +
          '<div class="rs-kcol-head">' +
            '<h5 class="rs-kcol-title"><span>' + esc(col.title) + '</span><span class="badge">' + cardsInCol.length + '</span></h5>' +
            '<p class="rs-kcol-sub">' + esc(col.short) + '</p>' +
          '</div>' +
          cardsHtml +
        '</div>'
      );
    }).join('');

    return (
      '<div>' +
        '<div class="rs-kanban-controls">' +
          '<div>' +
            '<span class="badge badge-indigo" style="margin-bottom:6px;">Operação 1 Pessoa (Marcos) · 10 a 30 Clientes/Mês em ~30 min/dia</span>' +
            '<h3 style="margin:0 0 4px;font-size:1.2rem;">Esteira Real de Entrega &amp; Margem por Lote</h3>' +
            '<p style="margin:0;font-size:0.85rem;color:var(--text-muted);">Clique no botão ao lado para avançar os pedidos reais de clientes pela fábrica e ver a entrega acontecer sem trabalho manual repetitivo.</p>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-success" id="rs-advance-batch">⏩ Avançar Lote de Demonstração</button>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="rs-reset-batch">↺ Reiniciar Esteira</button>' +
          '</div>' +
        '</div>' +

        '<div class="grid-4" style="margin-bottom:18px;">' +
          '<div class="stat-box accent-green"><span class="stat-label">Faturamento deste Lote</span><span class="stat-value">' + formatBRL(totalRev, 0) + '</span><span class="stat-sub">+ ' + formatBRL(totalMrr, 0) + '/mês recorrente (MRR)</span></div>' +
          '<div class="stat-box accent-amber"><span class="stat-label">Custo Operacional Direto</span><span class="stat-value">~' + formatBRL(totalOpCost, 2) + '</span><span class="stat-sub">GPU/Flow sob demanda + FFmpeg R$ 0</span></div>' +
          '<div class="stat-box accent-indigo"><span class="stat-label">Margem Direta Estimada</span><span class="stat-value">' + grossMarginPct.toFixed(1) + '%</span><span class="stat-sub">Infra fixa (VPS+R2) diluída no mês</span></div>' +
          '<div class="stat-box accent-green"><span class="stat-label">Entregues &amp; Faturados</span><span class="stat-value">' + deliveredCount + ' / ' + state.kanbanCards.length + '</span><span class="stat-sub">Quality Gate + Ads PAUSED</span></div>' +
        '</div>' +

        '<div class="rs-kanban-board">' + columnsHtml + '</div>' +

        '<div class="rs-op-footer">' +
          '<div>' +
            '<strong style="display:block;color:#f8fafc;font-size:0.95rem;">Quer ver os bastidores técnicos ou simular o lucro com 10 a 30 clientes?</strong>' +
            '<span style="font-size:0.83rem;color:var(--text-muted);">Acompanhe cada agente rodando no Simulador ou abra a Calculadora Financeira editável.</span>' +
          '</div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-primary" id="rs-go-simulator">▶ Ir para o Simulador ao Vivo</button>' +
            '<button type="button" class="btn btn-secondary" id="rs-go-calculator">📊 Abrir Calculadora de Lucro</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* --------------------------------------------------------------------------
   * 11. BLOCO 3 — Container do Alternador de 3 Visões Reais
   * -------------------------------------------------------------------------- */
  function renderBlock3ViewsHtml() {
    var activeContent = '';
    if (state.activeView === 'comprador') {
      activeContent = renderVision1BuyerHtml();
    } else if (state.activeView === 'portal') {
      activeContent = renderVision2PortalHtml();
    } else {
      activeContent = renderVision3OperationHtml();
    }

    return (
      '<section id="rs-block-views" aria-label="Como Funciona na Prática — 3 Visões Reais">' +
        '<div class="section-header">' +
          '<div>' +
            '<span class="section-kicker">Produto Completo Ponta a Ponta · Interativo</span>' +
            '<h2>Como Funciona na Prática: 3 Visões Reais do Negócio</h2>' +
            '<p>Alterne entre o que o <strong>comprador</strong> vê no Google/WhatsApp, o <strong>portal diário do corretor</strong> e os <strong>bastidores da nossa operação</strong>. Os dados são conectados ao vivo: envie um lead na Visão 1 e veja cair na Visão 2.</p>' +
          '</div>' +
        '</div>' +

        '<div class="rs-view-switcher" role="tablist" aria-label="Alternar visão da experiência">' +
          '<button type="button" role="tab" aria-selected="' + (state.activeView === 'comprador' ? 'true' : 'false') + '" class="rs-view-pill js-switch-view' + (state.activeView === 'comprador' ? ' active' : '') + '" data-view="comprador">' +
            '<div class="rs-view-pill-top">' +
              '<span class="rs-view-num">Visão 1 · Comprador</span>' +
              '<span class="badge badge-green">Google / WhatsApp</span>' +
            '</div>' +
            '<strong>🏠 Página Real do Imóvel</strong>' +
            '<span class="rs-vp-sub">Galeria + Vídeo Tour MP4 + Apresentadora PT-BR + Lead WhatsApp</span>' +
          '</button>' +

          '<button type="button" role="tab" aria-selected="' + (state.activeView === 'portal' ? 'true' : 'false') + '" class="rs-view-pill js-switch-view' + (state.activeView === 'portal' ? ' active' : '') + '" data-view="portal">' +
            '<div class="rs-view-pill-top">' +
              '<span class="rs-view-num">Visão 2 · Cliente / Corretor</span>' +
              '<span class="rs-lead-ping">' + state.leads.length + ' leads' + (state.unreadLeadsFromBuyer > 0 ? ' (+' + state.unreadLeadsFromBuyer + ' novo)' : '') + '</span>' +
            '</div>' +
            '<strong>💼 Portal da Imobiliária Habitese</strong>' +
            '<span class="rs-vp-sub">Enviar imóvel em 60s, aprovar vídeo real e acompanhar leads ao vivo</span>' +
          '</button>' +

          '<button type="button" role="tab" aria-selected="' + (state.activeView === 'operacao' ? 'true' : 'false') + '" class="rs-view-pill js-switch-view' + (state.activeView === 'operacao' ? ' active' : '') + '" data-view="operacao">' +
            '<div class="rs-view-pill-top">' +
              '<span class="rs-view-num">Visão 3 · Nossa Operação</span>' +
              '<span class="badge badge-indigo">1 Operador · Escala</span>' +
            '</div>' +
            '<strong>⚙️ Bastidores da Fábrica (Kanban)</strong>' +
            '<span class="rs-vp-sub">Esteira de 10 a 30 clientes/mês, Quality Gate e margem por pacote</span>' +
          '</button>' +
        '</div>' +

        '<div id="rs-active-view-stage">' + activeContent + '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------------------
   * 12. Render Principal & Bind de Eventos
   * -------------------------------------------------------------------------- */
  function pauseOtherVideos(currentVideo) {
    if (!state.rootContainer) return;
    var videos = state.rootContainer.querySelectorAll('video');
    for (var i = 0; i < videos.length; i++) {
      if (videos[i] !== currentVideo && !videos[i].paused) {
        try { videos[i].pause(); } catch (e) { /* noop */ }
      }
    }
  }

  function bindVideoMutualExclusion(scopeEl) {
    if (!scopeEl) return;
    var videos = scopeEl.querySelectorAll('video');
    for (var i = 0; i < videos.length; i++) {
      (function (v) {
        v.addEventListener('play', function () {
          pauseOtherVideos(v);
        });
      })(videos[i]);
    }
  }

  function bindBlock2Events(scopeEl) {
    var filterBtns = scopeEl.querySelectorAll('.js-case-filter');
    for (var i = 0; i < filterBtns.length; i++) {
      filterBtns[i].addEventListener('click', function () {
        state.caseFilter = this.getAttribute('data-filter') || 'all';
        reRenderBlock2();
      });
    }

    var lbBtns = scopeEl.querySelectorAll('.js-open-case-lb');
    for (var j = 0; j < lbBtns.length; j++) {
      lbBtns[j].addEventListener('click', function () {
        var cid = this.getAttribute('data-case');
        var idx = parseInt(this.getAttribute('data-idx'), 10) || 0;
        var found = SHOWCASE_CASES.filter(function (c) { return c.id === cid; })[0];
        if (found) openPhotoLightbox(found.photos, idx);
      });
    }

    var vidBtns = scopeEl.querySelectorAll('.js-open-case-video');
    for (var k = 0; k < vidBtns.length; k++) {
      vidBtns[k].addEventListener('click', function () {
        var cid = this.getAttribute('data-case');
        var found = SHOWCASE_CASES.filter(function (c) { return c.id === cid; })[0];
        if (found) openVideoModal(found.videoSrc, found.title, found.poster);
      });
    }

    bindVideoMutualExclusion(scopeEl);
  }

  function bindBlock3Events(scopeEl) {
    var switchBtns = scopeEl.querySelectorAll('.js-switch-view');
    for (var i = 0; i < switchBtns.length; i++) {
      switchBtns[i].addEventListener('click', function () {
        var nextView = this.getAttribute('data-view');
        if (!nextView) return;
        state.activeView = nextView;
        if (nextView === 'portal') {
          state.unreadLeadsFromBuyer = 0;
        }
        reRenderBlock3();
      });
    }

    // --- Eventos Visão 1 (Comprador) ---
    var toggleSchemaBtn = scopeEl.querySelector('#rs-toggle-schema');
    if (toggleSchemaBtn) {
      toggleSchemaBtn.addEventListener('click', function () {
        state.buyerShowSchema = !state.buyerShowSchema;
        reRenderBlock3();
      });
    }

    var buyerMainImg = scopeEl.querySelector('#rs-buyer-main-img');
    if (buyerMainImg) {
      buyerMainImg.addEventListener('click', function () {
        openPhotoLightbox(BUYER_GALLERY, state.buyerPhotoIdx);
      });
    }

    var playTourBtn = scopeEl.querySelector('#rs-buyer-play-tour');
    if (playTourBtn) {
      playTourBtn.addEventListener('click', function () {
        state.buyerMediaMode = 'video';
        reRenderBlock3();
      });
    }

    var backPhotoBtn = scopeEl.querySelector('#rs-buyer-back-photo');
    if (backPhotoBtn) {
      backPhotoBtn.addEventListener('click', function () {
        state.buyerMediaMode = 'photo';
        reRenderBlock3();
      });
    }

    var bPhotoBtns = scopeEl.querySelectorAll('.js-buyer-photo');
    for (var p = 0; p < bPhotoBtns.length; p++) {
      bPhotoBtns[p].addEventListener('click', function () {
        state.buyerMediaMode = 'photo';
        state.buyerPhotoIdx = parseInt(this.getAttribute('data-idx'), 10) || 0;
        reRenderBlock3();
      });
    }

    var bVidThumb = scopeEl.querySelector('.js-buyer-video-thumb');
    if (bVidThumb) {
      bVidThumb.addEventListener('click', function () {
        state.buyerMediaMode = 'video';
        reRenderBlock3();
      });
    }

    var presenterImg = scopeEl.querySelector('#rs-presenter-photo');
    if (presenterImg) {
      presenterImg.addEventListener('click', function () {
        openPhotoLightbox([{
          src: MEDIA.images.avatar,
          label: 'Apresentadora Digital Habitese (Avatar Sintético)',
          caption: 'Compliance Regra #2: avatar 100% sintético gerado sob diretriz da marca.'
        }], 0);
      });
    }

    var presenterVidBtn = scopeEl.querySelector('#rs-toggle-presenter-video');
    if (presenterVidBtn) {
      presenterVidBtn.addEventListener('click', function () {
        state.buyerAvatarOpen = !state.buyerAvatarOpen;
        reRenderBlock3();
      });
    }

    var leadForm = scopeEl.querySelector('#rs-buyer-lead-form');
    if (leadForm) {
      leadForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var nameEl = scopeEl.querySelector('#rs-lead-name');
        var phoneEl = scopeEl.querySelector('#rs-lead-phone');
        var slotEl = scopeEl.querySelector('#rs-lead-slot');
        var msgEl = scopeEl.querySelector('#rs-lead-msg');

        var leadName = (nameEl && nameEl.value.trim()) || 'Comprador Interessado';
        var leadPhone = (phoneEl && phoneEl.value.trim()) || '(11) 99999-0000';
        var leadSlot = (slotEl && slotEl.value) || 'Horário comercial';
        var leadMsg = (msgEl && msgEl.value.trim()) || 'Gostaria de agendar uma visita.';

        state.leads.unshift({
          id: 'lead-' + Date.now(),
          name: leadName,
          whatsapp: leadPhone,
          property: 'Casa Alto Padrão nos Jardins — 420 m²',
          slot: leadSlot,
          message: leadMsg,
          origin: 'Página Real do Imóvel (Visão 1 · WhatsApp)',
          createdAt: nowTimeLabel(),
          isFresh: true
        });
        state.unreadLeadsFromBuyer += 1;

        toast('Lead de ' + leadName + ' gravado na sessão! Contador atualizado na Visão 2 (Portal do Cliente).', 'success');
        reRenderBlock3();
      });
    }

    var goPortalLeads = scopeEl.querySelector('#rs-go-portal-leads');
    if (goPortalLeads) {
      goPortalLeads.addEventListener('click', function () {
        state.activeView = 'portal';
        state.unreadLeadsFromBuyer = 0;
        reRenderBlock3();
      });
    }

    // --- Eventos Visão 2 (Portal do Cliente) ---
    var pickBtns = scopeEl.querySelectorAll('.js-portal-pick');
    for (var m = 0; m < pickBtns.length; m++) {
      pickBtns[m].addEventListener('click', function () {
        var pid = this.getAttribute('data-photo');
        var pos = state.portalSelectedPhotos.indexOf(pid);
        if (pos === -1) {
          state.portalSelectedPhotos.push(pid);
        } else if (state.portalSelectedPhotos.length > 1) {
          state.portalSelectedPhotos.splice(pos, 1);
        } else {
          toast('Mantenha pelo menos 1 foto selecionada para o vídeo tour.', 'warning');
          return;
        }
        reRenderBlock3();
      });
    }

    var newOrderForm = scopeEl.querySelector('#rs-portal-new-order');
    if (newOrderForm) {
      newOrderForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var title = (scopeEl.querySelector('#rs-ord-title').value || '').trim();
        var price = (scopeEl.querySelector('#rs-ord-price').value || '').trim();
        var hood = (scopeEl.querySelector('#rs-ord-hood').value || '').trim();
        var hasAvatar = !!(scopeEl.querySelector('#rs-opt-avatar') && scopeEl.querySelector('#rs-opt-avatar').checked);
        var hasSeo = !!(scopeEl.querySelector('#rs-opt-seo') && scopeEl.querySelector('#rs-opt-seo').checked);
        var hasAds = !!(scopeEl.querySelector('#rs-opt-ads') && scopeEl.querySelector('#rs-opt-ads').checked);

        if (!title) return;

        var firstPickId = state.portalSelectedPhotos[0] || 'casa1';
        var firstChoice = PORTAL_GALLERY_CHOICES.filter(function (c) { return c.id === firstPickId; })[0] || PORTAL_GALLERY_CHOICES[0];
        var isLot = firstPickId.indexOf('lot') === 0;
        var extras = ['Vídeo Tour (' + state.portalSelectedPhotos.length + ' fotos)'];
        if (hasAvatar) extras.push('Avatar PT-BR');
        if (hasSeo) extras.push('Site SEO');
        if (hasAds) extras.push('Ads PAUSED');

        var orderId = 'PED-' + state.portalOrderCounter++;
        state.portalOrders.unshift({
          id: orderId,
          title: title,
          neighborhood: hood || 'São Paulo — SP',
          price: price || 'Sob consulta',
          extras: extras,
          status: 'queued',
          videoSrc: isLot ? MEDIA.videos.loteamento : (hasAvatar ? MEDIA.videos.casaTour : MEDIA.videos.kenBurns),
          videoTitle: 'Prévia Real — ' + title,
          thumb: firstChoice.src,
          seoUrl: 'habitese.com.br/imoveis/' + slugify(title)
        });

        // Também aparece imediatamente na coluna 1 dos Bastidores (Visão 3)!
        state.kanbanCards.unshift({
          id: 'op-' + Date.now(),
          client: 'Imobiliária Habitese (Portal)',
          property: title,
          pkg: hasAds ? 'Pacote Completo' : (hasSeo ? 'Pacote Pro' : 'Pacote Essencial'),
          revenueBrl: hasAds ? 1800 : (hasSeo ? 1200 : 350),
          mrrBrl: hasAds ? 597 : (hasSeo ? 297 : 0),
          opCostBrl: hasAvatar ? 2.5 : 0.9,
          stage: 0,
          thumb: firstChoice.src,
          note: 'Enviado agora pelo corretor (' + state.portalSelectedPhotos.length + ' fotos)'
        });

        toast('Pedido ' + orderId + ' enviado para a Fábrica! Já aparece na tabela abaixo e na Esteira da Visão 3.', 'success');
        reRenderBlock3();
      });
    }

    var orderVideoBtns = scopeEl.querySelectorAll('.js-order-video');
    for (var ov = 0; ov < orderVideoBtns.length; ov++) {
      orderVideoBtns[ov].addEventListener('click', function () {
        var oid = this.getAttribute('data-id');
        var ord = state.portalOrders.filter(function (o) { return o.id === oid; })[0];
        if (ord) openVideoModal(ord.videoSrc, ord.videoTitle, ord.thumb);
      });
    }

    var orderApproveBtns = scopeEl.querySelectorAll('.js-order-approve');
    for (var oa = 0; oa < orderApproveBtns.length; oa++) {
      orderApproveBtns[oa].addEventListener('click', function () {
        var oid = this.getAttribute('data-id');
        var ord = state.portalOrders.filter(function (o) { return o.id === oid; })[0];
        if (ord) {
          ord.status = 'published';
          toast('"' + ord.title + '" aprovado! Status atualizado para Publicado no Site SEO + Kit Liberado.', 'success');
          reRenderBlock3();
        }
      });
    }

    var orderCopyBtns = scopeEl.querySelectorAll('.js-order-copy');
    for (var oc = 0; oc < orderCopyBtns.length; oc++) {
      orderCopyBtns[oc].addEventListener('click', function () {
        var oid = this.getAttribute('data-id');
        var ord = state.portalOrders.filter(function (o) { return o.id === oid; })[0];
        if (ord) {
          copyText('https://' + ord.seoUrl, 'URL do Site SEO copiada: https://' + ord.seoUrl);
        }
      });
    }

    var portalThumbLbs = scopeEl.querySelectorAll('.js-portal-thumb-lb, .js-kanban-thumb-lb');
    for (var tl = 0; tl < portalThumbLbs.length; tl++) {
      portalThumbLbs[tl].addEventListener('click', function () {
        openPhotoLightbox([{
          src: this.getAttribute('src'),
          label: this.getAttribute('data-label') || 'Foto Real do Imóvel',
          caption: 'Imagem fotorrealista vinculada ao pedido da Fábrica de Vídeos.'
        }], 0);
      });
    }

    function handleCopyKit() {
      var kitText = [
        '=== KIT DE ENTREGA HABITESE · FÁBRICA DE VÍDEOS ===',
        'Imóvel destaque: Casa Alto Padrão nos Jardins — 420 m² (R$ 3.450.000)',
        'Site SEO (Astro · R$ 0/mês): https://habitese.com.br/imoveis/casa-alto-padrao-jardins-420m2',
        'Vídeo Explicativo Oficial: assets/videos/habitese-explicativo.mp4',
        'Vídeo Tour Real (16:9 / 9:16): assets/videos/casa-tour-flow.mp4',
        'Apresentadora PT-BR (Avatar Sintético): assets/videos/apresentadora-habitese-flow.mp4',
        'Meta Ads & Google Ads: Rascunhos criados em status PAUSED (categoria HOUSING)',
        'Leads captados nesta sessão: ' + state.leads.length
      ].join('\n');
      copyText(kitText, 'Kit completo de entrega da Habitese copiado para enviar no WhatsApp!');
    }

    var copyKitBtn1 = scopeEl.querySelector('#rs-copy-delivery-kit');
    var copyKitBtn2 = scopeEl.querySelector('#rs-copy-delivery-kit-2');
    if (copyKitBtn1) copyKitBtn1.addEventListener('click', handleCopyKit);
    if (copyKitBtn2) copyKitBtn2.addEventListener('click', handleCopyKit);

    // --- Eventos Visão 3 (Bastidores da Operação / Kanban) ---
    var advBtn = scopeEl.querySelector('#rs-advance-batch');
    if (advBtn) {
      advBtn.addEventListener('click', function () {
        var moved = 0;
        var stageNotes = [
          'Recebido do Portal do Cliente · pronto para onda do lote',
          'Processado em lote único (GPU/Flow + FFmpeg CPU)',
          'Quality Gate DINOv2/LPIPS/SSIM aprovado · revisão 5 min',
          'Site SEO publicado + posts + Meta/Google Ads em PAUSED',
          'Entregue ao cliente · cobrança e MRR ativados ✓'
        ];
        state.kanbanCards.forEach(function (card) {
          if (card.stage < 4) {
            card.stage += 1;
            card.note = stageNotes[card.stage];
            moved++;
          }
        });

        if (moved === 0) {
          toast('Todos os pedidos deste lote já foram entregues e faturados! Clique em "Reiniciar Esteira" para rodar novamente.', 'info');
        } else {
          state.kanbanStepCount += 1;
          toast('Lote avançado: ' + moved + ' pedido(s) passaram para a próxima etapa da esteira!', 'success');
          reRenderBlock3();
        }
      });
    }

    var resetBtn = scopeEl.querySelector('#rs-reset-batch');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.kanbanCards = createInitialKanbanCards();
        state.kanbanStepCount = 0;
        toast('Esteira de demonstração reiniciada com os 4 lotes de exemplo.', 'info');
        reRenderBlock3();
      });
    }

    var goSimBtn = scopeEl.querySelector('#rs-go-simulator');
    if (goSimBtn) {
      goSimBtn.addEventListener('click', function () {
        navTo('simulador');
      });
    }

    var goCalcBtn = scopeEl.querySelector('#rs-go-calculator');
    if (goCalcBtn) {
      goCalcBtn.addEventListener('click', function () {
        navTo('escala', { scrollToCalculator: true });
      });
    }

    bindVideoMutualExclusion(scopeEl);
  }

  function reRenderBlock2() {
    if (!state.rootContainer) return;
    var slot = state.rootContainer.querySelector('#rs-slot-block2');
    if (!slot) return;
    slot.innerHTML = renderBlock2CasesHtml();
    bindBlock2Events(slot);
  }

  function reRenderBlock3() {
    if (!state.rootContainer) return;
    var slot = state.rootContainer.querySelector('#rs-slot-block3');
    if (!slot) return;
    slot.innerHTML = renderBlock3ViewsHtml();
    bindBlock3Events(slot);
  }

  /* --------------------------------------------------------------------------
   * 13. Exportação no Contrato Global: window.FabricaMVP.renderRealShowcaseView
   * -------------------------------------------------------------------------- */
  window.FabricaMVP.renderRealShowcaseView = function (container) {
    if (!container) return;
    ensureStyles();
    state.rootContainer = container;

    container.innerHTML =
      '<div class="rs-wrap">' +
        '<div id="rs-slot-block1">' + renderBlock1HeroHtml() + '</div>' +
        '<div id="rs-slot-block2">' + renderBlock2CasesHtml() + '</div>' +
        '<div id="rs-slot-block3">' + renderBlock3ViewsHtml() + '</div>' +
      '</div>';

    // Eventos do Bloco 1
    var jumpCases = container.querySelector('#rs-jump-cases');
    if (jumpCases) {
      jumpCases.addEventListener('click', function () {
        var el = container.querySelector('#rs-block-cases');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    var jumpViews = container.querySelector('#rs-jump-views');
    if (jumpViews) {
      jumpViews.addEventListener('click', function () {
        var el = container.querySelector('#rs-block-views');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    bindVideoMutualExclusion(container.querySelector('#rs-slot-block1'));
    bindBlock2Events(container.querySelector('#rs-slot-block2'));
    bindBlock3Events(container.querySelector('#rs-slot-block3'));
  };
})();
