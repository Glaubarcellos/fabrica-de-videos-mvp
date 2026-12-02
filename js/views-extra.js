(function () {
  'use strict';

  window.FabricaMVP = window.FabricaMVP || {};

  /* =========================================================================
   * Helpers internos e estilos complementares (escopo .vx-*)
   * ========================================================================= */

  function esc(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getData() {
    return (window.FabricaMVP && window.FabricaMVP.DATA) || {};
  }

  function toast(msg, type) {
    if (window.FabricaMVP && typeof window.FabricaMVP.showToast === 'function') {
      window.FabricaMVP.showToast(msg, type || 'info');
    }
  }

  function navTo(tabId, opts) {
    if (window.FabricaMVP && typeof window.FabricaMVP.navigate === 'function') {
      window.FabricaMVP.navigate(tabId, opts);
    }
  }

  function openSeoModal() {
    if (window.FabricaMVP && typeof window.FabricaMVP.openSeoPreviewModal === 'function') {
      window.FabricaMVP.openSeoPreviewModal();
    } else {
      navTo('landing');
      toast('Abrindo visualização do Site SEO da Habitese.', 'info');
    }
  }

  function ensureStyles() {
    if (document.getElementById('views-extra-styles')) return;
    var style = document.createElement('style');
    style.id = 'views-extra-styles';
    style.textContent = [
      /* Layout helpers */
      '.vx-stack { display: flex; flex-direction: column; gap: 24px; }',
      '.vx-row-between { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }',
      '.vx-muted { color: #94a3b8; font-size: 0.92rem; line-height: 1.55; }',
      '.vx-eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #818cf8; margin-bottom: 6px; }',
      '.vx-title { margin: 0 0 8px; font-size: clamp(1.35rem, 2.5vw, 1.85rem); font-weight: 800; color: #f8fafc; letter-spacing: -0.02em; }',
      '.vx-subtitle { margin: 0; color: #cbd5e1; font-size: 0.98rem; line-height: 1.6; max-width: 78ch; }',
      '.vx-subhead { margin: 0 0 6px; font-size: 1.15rem; font-weight: 700; color: #f8fafc; }',
      '.vx-divider { height: 1px; background: rgba(148, 163, 184, 0.14); margin: 4px 0; }',

      /* Architecture Diagram (Tab 3) */
      '.vx-arch-wrap { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(300px, 1fr); gap: 20px; align-items: start; }',
      '@media (max-width: 980px) { .vx-arch-wrap { grid-template-columns: 1fr; } }',
      '.vx-plane { border-radius: 16px; padding: 18px; border: 1px solid rgba(148, 163, 184, 0.18); background: rgba(18, 25, 45, 0.85); position: relative; }',
      '.vx-plane-vps { border-color: rgba(99, 102, 241, 0.38); background: linear-gradient(180deg, rgba(99, 102, 241, 0.09) 0%, rgba(18, 25, 45, 0.92) 100%); }',
      '.vx-plane-gpu { border-color: rgba(16, 185, 129, 0.38); background: linear-gradient(180deg, rgba(16, 185, 129, 0.09) 0%, rgba(18, 25, 45, 0.92) 100%); }',
      '.vx-plane-cloud { border-color: rgba(245, 158, 11, 0.35); background: linear-gradient(180deg, rgba(245, 158, 11, 0.08) 0%, rgba(18, 25, 45, 0.92) 100%); }',
      '.vx-plane-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 14px; }',
      '.vx-plane-title { font-size: 1rem; font-weight: 700; color: #f8fafc; margin: 0 0 3px; }',
      '.vx-plane-sub { font-size: 0.84rem; color: #94a3b8; margin: 0; }',
      '.vx-agent-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }',
      '.vx-agent-node { text-align: left; width: 100%; border-radius: 12px; padding: 12px; border: 1px solid rgba(148, 163, 184, 0.18); background: rgba(11, 16, 32, 0.82); color: #e2e8f0; cursor: pointer; transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, background 0.16s ease; font-family: inherit; display: flex; flex-direction: column; gap: 5px; }',
      '.vx-agent-node:hover { transform: translateY(-2px); border-color: rgba(129, 140, 248, 0.7); background: rgba(30, 41, 70, 0.9); }',
      '.vx-agent-node.is-active { border-color: #10b981; background: rgba(16, 185, 129, 0.14); box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.25), 0 8px 20px rgba(0, 0, 0, 0.35); }',
      '.vx-node-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }',
      '.vx-node-code { font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 0.74rem; font-weight: 700; padding: 2px 7px; border-radius: 6px; background: rgba(99, 102, 241, 0.2); color: #c7d2fe; }',
      '.vx-agent-node.is-gpu .vx-node-code { background: rgba(16, 185, 129, 0.2); color: #6ee7b7; }',
      '.vx-agent-node.is-active .vx-node-code { background: #10b981; color: #052e16; }',
      '.vx-node-dot { width: 7px; height: 7px; border-radius: 999px; background: #64748b; }',
      '.vx-agent-node.is-active .vx-node-dot { background: #10b981; box-shadow: 0 0 8px #10b981; }',
      '.vx-node-name { font-size: 0.88rem; font-weight: 700; color: #f8fafc; line-height: 1.25; }',
      '.vx-node-role { font-size: 0.76rem; color: #94a3b8; line-height: 1.35; }',
      '.vx-connector { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 8px 14px; margin: 10px auto; border-radius: 999px; background: rgba(15, 23, 42, 0.92); border: 1px dashed rgba(99, 102, 241, 0.5); color: #cbd5e1; font-size: 0.8rem; font-weight: 600; width: fit-content; max-width: 100%; text-align: center; }',
      '.vx-gpu-highlight { margin-top: 12px; padding: 10px 12px; border-radius: 10px; background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.32); color: #a7f3d0; font-size: 0.83rem; font-weight: 600; display: flex; align-items: center; gap: 8px; }',
      '.vx-delivery-flow { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; gap: 10px; align-items: center; }',
      '@media (max-width: 720px) { .vx-delivery-flow { grid-template-columns: 1fr; } .vx-flow-arrow { transform: rotate(90deg); justify-self: center; } }',
      '.vx-delivery-box { padding: 12px; border-radius: 12px; background: rgba(11, 16, 32, 0.85); border: 1px solid rgba(245, 158, 11, 0.25); }',
      '.vx-delivery-box strong { display: block; color: #f8fafc; font-size: 0.9rem; margin-bottom: 3px; }',
      '.vx-delivery-box span { display: block; color: #94a3b8; font-size: 0.79rem; line-height: 1.4; }',
      '.vx-flow-arrow { color: #f59e0b; font-weight: 800; font-size: 1.1rem; }',

      /* Inspector panel */
      '.vx-inspector { position: sticky; top: 106px; border-radius: 16px; border: 1px solid rgba(99, 102, 241, 0.35); background: linear-gradient(180deg, rgba(22, 31, 56, 0.96) 0%, rgba(13, 19, 36, 0.98) 100%); padding: 20px; box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35); }',
      '@media (max-width: 980px) { .vx-inspector { position: static; } }',
      '.vx-kv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 14px 0; }',
      '@media (max-width: 520px) { .vx-kv-grid { grid-template-columns: 1fr; } }',
      '.vx-kv { background: rgba(11, 16, 32, 0.72); border: 1px solid rgba(148, 163, 184, 0.14); border-radius: 10px; padding: 10px 12px; }',
      '.vx-kv-label { display: block; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.06em; color: #94a3b8; margin-bottom: 3px; font-weight: 700; }',
      '.vx-kv-val { display: block; font-size: 0.87rem; color: #f8fafc; font-weight: 600; line-height: 1.35; }',
      '.vx-io-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 12px 0; }',
      '@media (max-width: 520px) { .vx-io-grid { grid-template-columns: 1fr; } }',
      '.vx-io-box { background: rgba(11, 16, 32, 0.65); border: 1px solid rgba(148, 163, 184, 0.14); border-radius: 10px; padding: 11px 12px; }',
      '.vx-io-box ul { margin: 6px 0 0; padding-left: 16px; color: #cbd5e1; font-size: 0.83rem; line-height: 1.45; }',
      '.vx-compliance-box { margin-top: 12px; padding: 12px; border-radius: 10px; background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.32); color: #fde68a; font-size: 0.84rem; line-height: 1.45; }',
      '.vx-bullets { margin: 10px 0 0; padding-left: 18px; color: #cbd5e1; font-size: 0.85rem; line-height: 1.5; }',

      /* Plugue trocavel */
      '.vx-plug-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 18px; align-items: start; }',
      '@media (max-width: 820px) { .vx-plug-grid { grid-template-columns: 1fr; } }',
      '.vx-yaml { font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 0.8rem; line-height: 1.55; background: #070b16; border: 1px solid rgba(99, 102, 241, 0.3); border-radius: 12px; padding: 14px 16px; color: #e2e8f0; overflow-x: auto; margin: 0; white-space: pre; }',
      '.vx-yaml-hl { color: #34d399; font-weight: 700; }',
      '.vx-yaml-cmt { color: #64748b; }',

      /* Timeline & Batch (Tab 4) */
      '.vx-timeline { display: flex; flex-direction: column; gap: 10px; }',
      '.vx-step-item { border-radius: 14px; border: 1px solid rgba(148, 163, 184, 0.16); background: rgba(15, 22, 41, 0.86); overflow: hidden; transition: border-color 0.16s ease; }',
      '.vx-step-item.is-open { border-color: rgba(99, 102, 241, 0.55); background: rgba(23, 33, 60, 0.92); }',
      '.vx-step-trigger { width: 100%; background: transparent; border: 0; color: inherit; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; cursor: pointer; text-align: left; font-family: inherit; }',
      '.vx-step-left { display: flex; align-items: center; gap: 12px; min-width: 0; }',
      '.vx-step-num { width: 32px; height: 32px; border-radius: 10px; background: rgba(99, 102, 241, 0.22); color: #c7d2fe; font-weight: 800; font-size: 0.9rem; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }',
      '.vx-step-item.is-open .vx-step-num { background: #6366f1; color: #ffffff; }',
      '.vx-step-title { font-weight: 700; color: #f8fafc; font-size: 0.96rem; display: block; }',
      '.vx-step-mini { font-size: 0.82rem; color: #94a3b8; display: block; margin-top: 2px; }',
      '.vx-step-body { padding: 0 16px 15px 60px; color: #cbd5e1; font-size: 0.89rem; line-height: 1.55; }',
      '@media (max-width: 560px) { .vx-step-body { padding: 0 14px 14px 14px; } }',

      '.vx-batch-compare { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 12px; }',
      '@media (max-width: 720px) { .vx-batch-compare { grid-template-columns: 1fr; } }',
      '.vx-batch-box { border-radius: 12px; padding: 14px; border: 1px solid rgba(148, 163, 184, 0.18); background: rgba(11, 16, 32, 0.78); }',
      '.vx-batch-box.is-bad { border-color: rgba(244, 63, 94, 0.35); }',
      '.vx-batch-box.is-good { border-color: rgba(16, 185, 129, 0.42); background: rgba(16, 185, 129, 0.08); }',
      '.vx-bar-track { display: flex; gap: 3px; height: 18px; border-radius: 6px; overflow: hidden; margin: 10px 0 8px; background: rgba(148, 163, 184, 0.12); padding: 2px; }',
      '.vx-seg-cold { background: #f43f5e; border-radius: 3px; }',
      '.vx-seg-work { background: #10b981; border-radius: 3px; }',

      /* Guardrails */
      '.vx-guard-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }',
      '.vx-guard-card { border-radius: 14px; padding: 14px 15px; background: rgba(15, 22, 41, 0.88); border: 1px solid rgba(148, 163, 184, 0.16); display: flex; flex-direction: column; gap: 6px; }',
      '.vx-guard-top { display: flex; align-items: center; gap: 8px; }',
      '.vx-guard-idx { font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 0.76rem; font-weight: 700; padding: 2px 7px; border-radius: 999px; background: rgba(16, 185, 129, 0.16); color: #6ee7b7; }',

      /* Flywheel & 6 steps */
      '.vx-flywheel { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 14px; }',
      '@media (max-width: 880px) { .vx-flywheel { grid-template-columns: repeat(2, 1fr); } }',
      '@media (max-width: 520px) { .vx-flywheel { grid-template-columns: 1fr; } }',
      '.vx-fly-node { border-radius: 14px; padding: 14px; background: rgba(11, 16, 32, 0.8); border: 1px solid rgba(16, 185, 129, 0.28); position: relative; }',
      '.vx-fly-step { font-size: 0.74rem; font-weight: 800; color: #34d399; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 5px; display: block; }',
      '.vx-cycle-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px; }',
      '.vx-cycle-card { text-align: left; font-family: inherit; border-radius: 14px; padding: 15px; background: rgba(15, 22, 41, 0.85); border: 1px solid rgba(148, 163, 184, 0.16); color: inherit; cursor: pointer; transition: border-color 0.16s ease, transform 0.16s ease, background 0.16s ease; display: flex; flex-direction: column; gap: 6px; }',
      '.vx-cycle-card:hover { transform: translateY(-2px); border-color: rgba(99, 102, 241, 0.55); }',
      '.vx-cycle-card.is-active { border-color: #10b981; background: rgba(16, 185, 129, 0.11); }',
      '.vx-cycle-num { width: 28px; height: 28px; border-radius: 8px; background: rgba(99, 102, 241, 0.2); color: #c7d2fe; font-weight: 800; font-size: 0.85rem; display: inline-flex; align-items: center; justify-content: center; }',
      '.vx-cycle-card.is-active .vx-cycle-num { background: #10b981; color: #052e16; }',

      /* Tools view (Tab 5) */
      '.vx-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }',
      '.vx-search-wrap { position: relative; min-width: 240px; flex: 1; max-width: 360px; }',
      '.vx-search-input { width: 100%; padding: 10px 36px 10px 14px; border-radius: 10px; border: 1px solid rgba(148, 163, 184, 0.26); background: rgba(11, 16, 32, 0.9); color: #f8fafc; font-size: 0.9rem; font-family: inherit; outline: none; box-sizing: border-box; }',
      '.vx-search-input:focus { border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2); }',
      '.vx-search-clear { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); background: transparent; border: 0; color: #94a3b8; cursor: pointer; font-size: 1rem; padding: 4px 6px; }',
      '.vx-tools-table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }',
      '.vx-tools-table th { text-align: left; padding: 12px 14px; font-size: 0.76rem; text-transform: uppercase; letter-spacing: 0.06em; color: #94a3b8; border-bottom: 1px solid rgba(148, 163, 184, 0.2); white-space: nowrap; }',
      '.vx-tools-table td { padding: 13px 14px; border-bottom: 1px solid rgba(148, 163, 184, 0.11); vertical-align: top; color: #e2e8f0; line-height: 1.45; }',
      '.vx-tools-table tr:hover td { background: rgba(99, 102, 241, 0.06); }',
      '.vx-tools-cards { display: none; flex-direction: column; gap: 12px; }',
      '@media (max-width: 860px) { .vx-tools-desktop { display: none; } .vx-tools-cards { display: flex; } }',
      '.vx-veto-box { border-radius: 16px; padding: 20px; border: 1px solid rgba(244, 63, 94, 0.35); background: linear-gradient(180deg, rgba(244, 63, 94, 0.09) 0%, rgba(18, 25, 45, 0.92) 100%); }',

      /* Scale roadmap (Tab 6) */
      '.vx-stage-tabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }',
      '@media (max-width: 900px) { .vx-stage-tabs { grid-template-columns: repeat(2, 1fr); } }',
      '@media (max-width: 520px) { .vx-stage-tabs { grid-template-columns: 1fr; } }',
      '.vx-stage-btn { text-align: left; font-family: inherit; border-radius: 14px; padding: 15px; border: 1px solid rgba(148, 163, 184, 0.18); background: rgba(15, 22, 41, 0.85); color: #e2e8f0; cursor: pointer; transition: border-color 0.16s ease, transform 0.16s ease, background 0.16s ease; display: flex; flex-direction: column; gap: 6px; }',
      '.vx-stage-btn:hover { transform: translateY(-2px); border-color: rgba(99, 102, 241, 0.6); }',
      '.vx-stage-btn.is-active { border-color: #10b981; background: linear-gradient(180deg, rgba(16, 185, 129, 0.16) 0%, rgba(15, 22, 41, 0.95) 100%); box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2); }',
      '.vx-stage-detail { border-radius: 16px; padding: 20px; border: 1px solid rgba(16, 185, 129, 0.35); background: rgba(18, 25, 45, 0.92); }',
      '.vx-diff-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px; }',
      '.vx-calc-header { border-radius: 16px 16px 0 0; padding: 18px 20px; background: linear-gradient(90deg, rgba(16, 185, 129, 0.14) 0%, rgba(99, 102, 241, 0.14) 100%); border: 1px solid rgba(16, 185, 129, 0.28); border-bottom: 0; }',
      '.vx-calc-shell { border-radius: 0 0 16px 16px; border: 1px solid rgba(148, 163, 184, 0.18); border-top: 0; padding: 18px; background: rgba(11, 16, 32, 0.55); }'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* =========================================================================
   * Fallbacks fiéis aos documentos oficiais da Fase 0 (caso algum campo falte)
   * ========================================================================= */

  var FALLBACK_AGENTS = [
    {
      id: 'M10', code: 'M10', name: 'Painel de Controle', shortRole: 'Interface web de aprovação e operação',
      layer: 'vps', layerLabel: 'VPS Simples (Plano de Controle)',
      modelOrTool: 'React + Vite / HTML estático + Caddy HTTPS', license: 'MIT / Apache 2.0',
      costType: 'gratuito', costSummary: 'Incluso na VPS (~R$ 41/mês total)',
      inputs: ['Planilha CSV / formulário de imóveis', 'Aprovação humana do operador'],
      outputs: ['Jobs enfileirados no Postgres', 'Liberação de publicação e anúncios'],
      complianceRule: 'Exige autenticação HTTPS (Caddy) e registro de approved_by / approved_at antes de qualquer post.',
      description: 'Painel leve onde 1 operador controla toda a fábrica: cadastra pedidos, aprova roteiros, revisa vídeos finais, confere sites SEO e aprova rascunhos de anúncios.',
      detailBullets: ['Sem servidor Node.js pesado consumindo RAM na VPS', 'HTTPS automático via Caddy + Let\'s Encrypt']
    },
    {
      id: 'M7', code: 'M7', name: 'Fila, Lote & Orquestrador', shortRole: 'Controle de fila, idempotência e teto de gasto',
      layer: 'vps', layerLabel: 'VPS Simples (Plano de Controle)',
      modelOrTool: 'FastAPI + PostgreSQL 16+ (SKIP LOCKED / Procrastinate)', license: 'MIT + PostgreSQL License',
      costType: 'gratuito', costSummary: 'Open Source · Roda na VPS',
      inputs: ['Pedidos aprovados', 'Webhooks de retorno dos workers GPU'],
      outputs: ['Disparo em lote por ondas (M3 → M2 → M1)', 'Auditoria financeira em gpu_jobs e cost_ledger'],
      complianceRule: 'Idempotência em 2 camadas (sem cobrança duplicada) + disjuntor automático em 80% (alerta) e 95% (bloqueio) do teto de R$ 500/mês.',
      description: 'Cérebro operacional do sistema. Dispensa Redis no MVP usando PostgreSQL transacional para controlar filas, lotes diários e orçamento em tempo real.',
      detailBullets: ['Registra gpu_seconds e cost_usd de cada job', 'Máximo de 1 retry automático para evitar loop de gasto']
    },
    {
      id: 'M6', code: 'M6', name: 'Roteiro, Copy & Seleção', shortRole: 'Roteiros PT-BR, legendas por rede e copy de anúncios',
      layer: 'vps', layerLabel: 'VPS Simples + API Comercial LLM',
      modelOrTool: 'Groq / DeepSeek / OpenRouter (Zero Data Retention)', license: 'Termos Comerciais de API',
      costType: 'pago', costSummary: '~R$ 2 a R$ 10/mês (centavos por vídeo)',
      inputs: ['Dados do imóvel ou pauta da marca', 'Transcrição de vídeo longo (quando M4)'],
      outputs: ['Roteiro falado PT-BR com ganchos', 'Legendas adaptadas (Instagram, TikTok, Shorts) e textos de anúncios'],
      complianceRule: 'Proibido usar Gemini Free Tier (usa dados para treino). Somente APIs comerciais sem treino nos dados do cliente.',
      description: 'Gera roteiros prontos para narração, prompts de câmera para o M2 e adapta a linguagem nativa de cada rede social e anúncio.',
      detailBullets: ['Suporta fallback automático entre modelos via providers.yaml', 'Zero dados inventados: usa estritamente a ficha do imóvel']
    },
    {
      id: 'M5', code: 'M5', name: 'Montagem Final & Legendas', shortRole: 'Renderização 9:16 e 16:9 com animações e marca',
      layer: 'vps', layerLabel: 'VPS Simples (CPU — Custo GPU R$ 0)',
      modelOrTool: 'FFmpeg + HyperFrames v0.10.1', license: 'Apache 2.0 (HyperFrames) + LGPL/GPL (FFmpeg interno)',
      costType: 'gratuito', costSummary: 'R$ 0 adicional · Roda em CPU na VPS',
      inputs: ['Clipes aprovados do M2 + Avatar M1 + Voz M3', 'Template da marca (logo, cores, tarja de preço, CTA)'],
      outputs: ['Vídeo final 9:16 (Reels/TikTok/Shorts)', 'Vídeo final 16:9 (YouTube/Site SEO)'],
      complianceRule: 'Substitui Remotion (que cobra US$ 100+/mês acima de 3 pessoas) por HyperFrames Apache 2.0 com render local ilimitado.',
      description: 'Une voz, cenas, avatar em tela cheia ou PiP, legendas dinâmicas sincronizadas, trilha e identidade visual da marca com custo zero de GPU.',
      detailBullets: ['Concorrência controlada (1–2 renders por vez) na VPS CX32', 'Inclui fallback elegante Ken Burns para fotos de fachada/planta']
    },
    {
      id: 'M9', code: 'M9', name: 'Sites SEO Automáticos', shortRole: 'Landing pages ultra-rápidas de imóveis e marcas',
      layer: 'cloud', layerLabel: 'VPS Build → Cloudflare Pages (R$ 0/mês)',
      modelOrTool: 'Astro + Cloudflare Pages + PostHog Cloud Free', license: 'MIT + Free Tier Oficial',
      costType: 'gratuito', costSummary: 'R$ 0/mês (até 100 domínios SSL + banda ilimitada)',
      inputs: ['Ficha do imóvel do PostgreSQL', 'Vídeo 16:9 / 9:16 no Cloudflare R2'],
      outputs: ['Página estática SEO (Schema RealEstateListing, Open Graph, Sitemap)', 'Botão WhatsApp pré-preenchido + analytics'],
      complianceRule: 'Envia 0 KB de JS desnecessário (Core Web Vitals no verde) e rastreamento leve no PostHog Free Tier (1M eventos/mês).',
      description: 'Transforma cada imóvel atendido em uma página SEO profissional hospedada de graça no Cloudflare Pages — gerando receita recorrente mensal de alta margem.',
      detailBullets: ['Domínio próprio do corretor com SSL gratuito automático', 'Escala para dezenas de imobiliárias sem custo de servidor']
    },
    {
      id: 'M8', code: 'M8', name: 'Distribuição Social & Placar 48h', shortRole: 'Publicação via APIs oficiais e coleta de métricas',
      layer: 'vps', layerLabel: 'VPS Simples → APIs Oficiais das Redes',
      modelOrTool: 'Instagram Graph API + TikTok Content Posting API + YouTube Data API', license: 'Termos Oficiais de Plataforma',
      costType: 'gratuito', costSummary: 'R$ 0 (APIs oficiais diretas no FastAPI)',
      inputs: ['Vídeo aprovado pelo humano', 'Legenda nativa e janela de horário da marca'],
      outputs: ['Post publicado/agendado com selo de IA', 'Placar automático de 48h (views, retenção, salvamentos, cliques)'],
      complianceRule: 'Obrigatório enviar selos oficiais de IA: is_ai_generated=true (Meta), is_aigc: true (TikTok) e containsSyntheticMedia: true (YouTube). Zero automação clandestina.',
      description: 'Publica nas 3 redes após aprovação humana e mede o desempenho em 48h para identificar campeões para repostagem e tráfego pago.',
      detailBullets: ['Sem depender de Postiz AGPL + Temporal (economiza 4–8 GB RAM)', 'Identifica automaticamente o criativo vencedor para escalar']
    },
    {
      id: 'ADS', code: 'ADS', name: 'Gestor de Anúncios (Rascunhos)', shortRole: 'Cria campanhas pausadas em Meta Ads e Google Ads',
      layer: 'vps', layerLabel: 'VPS Simples → Meta Marketing API & Google Ads API',
      modelOrTool: 'Meta Marketing API + Google Ads API', license: 'APIs Oficiais de Anúncios',
      costType: 'gratuito', costSummary: 'R$ 0 de software (verba só após ativação humana)',
      inputs: ['Vídeo já validado no orgânico ou ficha do imóvel', 'Copy aprovada + link SEO/WhatsApp'],
      outputs: ['Rascunho Meta Ads (status="PAUSED", special_ad_categories=["HOUSING"])', 'Rascunho Google Ads (status="PAUSED", política Housing)'],
      complianceRule: 'REGRA DE OURO: Toda campanha nasce obrigatoriamente com status="PAUSED" e categoria HOUSING para imóveis. Nenhum centavo de mídia é gasto sem clique humano no Gerenciador.',
      description: 'Preenche estrutura, público permitido, criativo e textos nas contas de anúncio em modo rascunho pausado — pronto para o humano revisar e ativar.',
      detailBullets: ['Evita bloqueios de conta por política de moradia (HOUSING)', 'Só impulsiona criativos já validados no placar de 48h']
    },
    {
      id: 'M1', code: 'M1', name: 'Avatar Apresentador', shortRole: 'Sincroniza foto + áudio PT-BR em apresentador realista',
      layer: 'gpu', layerLabel: 'GPU Serverless (RunPod Flex — Escala a ZERO)',
      modelOrTool: 'LongCat-Video-Avatar 1.6 (MIT) · Fallback: InfiniteTalk / EchoMimicV3 / MuseTalk 1.5', license: 'MIT / Apache 2.0 (Comercial)',
      costType: 'pago', costSummary: 'Cobrança por segundo de GPU (L40S ~$0,00053/s · RTX 4090 ~$0,00031/s)',
      inputs: ['Foto autorizada do apresentador/corretor (consent_id válido)', 'Áudio PT-BR do M3'],
      outputs: ['Clipe de apresentador tela cheia ou Picture-in-Picture (PiP)'],
      complianceRule: 'Bloqueio nativo no PostgreSQL: impossível gerar avatar sem consent_id assinado e ativo (revoked_at IS NULL).',
      description: 'Gera apresentadores falantes realistas a partir de uma única foto e áudio, com pesos montados em Network Volume e GPU desligada fora do lote.',
      detailBullets: ['Permite alternar entre LongCat, InfiniteTalk e EchoMimicV3 via providers.yaml', 'Zero assinatura mensal fixa de ferramentas fechadas']
    },
    {
      id: 'M2', code: 'M2', name: 'Foto → Vídeo + Quality Gate', shortRole: 'Anima fotos reais de imóveis sem deformar móveis',
      layer: 'gpu', layerLabel: 'GPU Serverless (RunPod) + QA Anti-Alucinação',
      modelOrTool: 'Wan 2.2 I2V + Fun Control-Camera (Apache 2.0) + Quality Gate (DINOv2 + LPIPS + SSIM)', license: 'Apache 2.0 + BSD (100% Comercial)',
      costType: 'pago', costSummary: 'GPU A40 (~$0,00034/s) ou L40S sob demanda · QA em CPU/GPU leve',
      inputs: ['Fotos reais do imóvel (sala, cozinha, suíte, varanda)', 'Direção de câmera suave (dolly-in, pan lento)'],
      outputs: ['Clipes de vídeo cinematográficos fiéis ao imóvel real', 'Relatório de QA (DINOv2 + LPIPS + SSIM) ou fallback Ken Burns'],
      complianceRule: 'Quality Gate obrigatório: se a IA deformar parede/móvel, faz no máximo 1 retry suave; se reprovar de novo, cai automaticamente para Ken Burns FFmpeg (100% fiel, custo GPU R$ 0).',
      description: 'Transforma fotos estáticas de imóveis em movimentos reais de câmera, protegido por 3 métricas comerciais anti-alucinação (sem usar pyiqa não comercial).',
      detailBullets: ['Substitui HunyuanVideo-1.5 (restrição territorial) e flow-mcp (vetado)', 'Modo híbrido I2V + Ken Burns reduz custo GPU em >50%']
    },
    {
      id: 'M3', code: 'M3', name: 'Voz PT-BR & Clonagem', shortRole: 'Narração natural em português do Brasil',
      layer: 'gpu', layerLabel: 'Modal Starter (US$ 30/mês grátis) ou VPS CPU',
      modelOrTool: 'Qwen3-TTS (Apache 2.0) · Chatterbox PT-BR (MIT) · Kokoro-82M (CPU)', license: 'Apache 2.0 / MIT',
      costType: 'hibrido', costSummary: 'R$ 0 na CPU (Kokoro) ou coberto pelos US$ 30/mês grátis do Modal',
      inputs: ['Roteiro aprovado do M6', 'Amostra de voz autorizada (se clonagem, com consent_id)'],
      outputs: ['Áudio limpo PT-BR (WAV/MP3) sincronizado para M1 e M5'],
      complianceRule: 'Vetados XTTS-v2, F5-TTS e Fish Speech por licenças não comerciais. Clonagem exige consent_id formal.',
      description: 'Produz locuções naturais em português brasileiro tanto em modo ultraleve na CPU quanto com clonagem fiel de voz em GPU L4 no crédito grátis do Modal.',
      detailBullets: ['Roda primeiro na onda do lote diário', 'Troca instantânea entre voz padrão CPU e voz clonada GPU']
    },
    {
      id: 'M4', code: 'M4', name: 'Transcrição & Cortes Virais', shortRole: 'Transforma vídeos longos em cortes verticais 9:16',
      layer: 'gpu', layerLabel: 'VPS CPU (whisper.cpp + MediaPipe) + Modal (WhisperX)',
      modelOrTool: 'WhisperX (BSD-4) + whisper.cpp (MIT) + MediaPipe / OpenCV YuNet', license: 'BSD-4 / MIT / Apache 2.0',
      costType: 'hibrido', costSummary: 'R$ 0 na VPS ou coberto pelo crédito grátis do Modal',
      inputs: ['Vídeo longo próprio ou autorizado (rights_verified = TRUE)'],
      outputs: ['Transcrição palavra-a-palavra para legendas dinâmicas', 'Cortes 9:16 com reenquadramento facial automático'],
      complianceRule: 'Exige rights_verified = TRUE no banco (zero raspagem sem direito) e substitui YOLOv8 AGPL por MediaPipe/YuNet.',
      description: 'Extrai os melhores trechos de podcasts, aulas ou tours longos e reenquadra automaticamente o rosto em 9:16 sem licenças copyleft.',
      detailBullets: ['Alinhamento exato por palavra para legendas de alta retenção', 'Abastece TikTok, Reels e YouTube Shorts em escala']
    }
  ];

  var FALLBACK_OPERATION = {
    dailyRoutine: [
      {
        step: 1, time: '09:00 · 5 min', title: 'Entrada por Planilha CSV, Pasta ou Painel',
        summary: 'Fotos e ficha do imóvel entram no M10 em segundos.',
        details: 'O operador sobe as fotos reais e a ficha do imóvel (preço, bairro, metragem, diferenciais) ou importa um CSV com vários imóveis da semana. O banco já valida automaticamente direitos dos arquivos e consent_id quando há avatar/voz.'
      },
      {
        step: 2, time: '09:05 · 5 min', title: 'Geração de Roteiros & Aprovação Rápida',
        summary: 'M6 gera roteiro PT-BR, ganchos e copy para todas as redes.',
        details: 'O agente de copy escreve o roteiro enxuto de 20–45 segundos, as legendas nativas (Instagram, TikTok, Shorts) e o texto do site SEO. O operador revisa em tela única e aprova em lote — levando ~30 segundos por imóvel.'
      },
      {
        step: 3, time: '09:10 · 2 min (clique)', title: 'Disparo em Lote Diário (Ondas de GPU)',
        summary: '1 clique aciona a fila em ondas (M3 → M2 → M1 → M5) diluindo o cold start.',
        details: 'Em vez de ligar e desligar a GPU 10 vezes ao longo do dia, o M7 agrupa os 10 vídeos por modelo: gera todos os áudios primeiro, depois todas as cenas Foto→Vídeo com Quality Gate (DINOv2+LPIPS+SSIM), depois os avatares e monta os MP4 finais na VPS. Enquanto a máquina trabalha sozinha, o operador fica livre.'
      },
      {
        step: 4, time: '11:00 · 12 min', title: 'Fila de Aprovação Humana (Vídeo + Site SEO + Ads)',
        summary: 'Revisão executiva antes de qualquer publicação ou gasto.',
        details: 'Os vídeos 9:16 e 16:9, a prévia do Site SEO (Astro) e os rascunhos de anúncios (Meta Ads HOUSING PAUSED e Google Ads PAUSED) aparecem na fila única do M10. Nada vai ao ar sem clique humano explícito.'
      },
      {
        step: 5, time: '11:12 · 6 min', title: 'Entrega do Kit ao Cliente + Placar de 48h',
        summary: 'Link pronto no WhatsApp do corretor e leitura dos campeões orgânicos.',
        details: 'Com 1 clique o operador envia o kit completo ao cliente (vídeos + link SEO + rascunhos) e confere o placar automático de 48h das nossas redes próprias para repostar o vídeo campeão com nova legenda e impulsionar somente o que já converteu.'
      }
    ],
    batchBenefit: 'A cobrança do RunPod Serverless soma cold start + execução + 5s de idle. Rodar 1 vídeo avulso por vez obriga a carregar dezenas de GB do Network Volume para a VRAM 10 vezes por dia. Disparando em Lote Diário por ondas (todos os áudios → todos os I2V → todos os avatares), cada modelo carrega apenas 1 vez e processa a fila inteira em sequência quente — economizando tempo e orçamento.',
    guardrails: [
      { title: '100% Licenças Comerciais Auditadas', description: 'Apenas MIT, Apache 2.0, BSD ou APIs comerciais oficiais. Modelos não comerciais (XTTS-v2, F5-TTS, pyiqa) e AGPL de rede ficam bloqueados.' },
      { title: 'Autorização Formal de Rosto e Voz', description: 'Todo avatar (M1) ou clonagem de voz (M3) exige consent_id assinado e ativo no banco. Sem consentimento válido, o sistema bloqueia a fila.' },
      { title: 'Apenas APIs Oficiais + Selos de IA', description: 'Zero automação clandestina ou cookies pessoais (flow-mcp vetado). Toda publicação envia os selos nativos de IA da Meta, TikTok e YouTube.' },
      { title: 'Anúncios Sempre PAUSADOS + HOUSING', description: 'Meta Ads nasce com status="PAUSED" e special_ad_categories=["HOUSING"]; Google Ads nasce PAUSED. Nenhum real é gasto sem ativação humana.' },
      { title: 'Segredos Blindados em .env', description: 'Chaves de API, tokens OAuth e credenciais vivem exclusivamente em variáveis de ambiente protegidas — nunca em código ou Git.' },
      { title: 'Teto R$ 500/mês + Disjuntor 80% / 95%', description: 'Trava operacional de R$ 25/ação, alerta automático em 80% (R$ 400) e pausa rígida em 95% (R$ 475) direto no banco antes de chamar GPU.' },
      { title: 'Transparência Total nos Números', description: 'Separação rigorosa entre tarifas oficiais confirmadas em 01/12/2026 e projeções editáveis — medições reais gravadas por job na Fase 1.' }
    ]
  };

  var FALLBACK_GROWTH = {
    flywheelSummary: 'Clientes pagantes de Imóveis + Site SEO pagam 100% da infraestrutura fixa (VPS ~R$ 41/mês + Volume GPU ~R$ 59/mês). Com a máquina já paga, usamos o mesmo motor a custo marginal de centavos para produzir conteúdo diário para nossas próprias redes — gerando autoridade, leads orgânicos para novos contratos e monetização direta.',
    sixSteps: [
      { step: 1, title: 'Vídeo-base multi-formato', description: 'Cada produção nasce em 9:16 (Reels/TikTok/Shorts) e 16:9 (YouTube/Site SEO) com templates da marca prontos no HyperFrames.' },
      { step: 2, title: 'Copy e gancho nativo por rede', description: 'O M6 reescreve gancho, legenda e CTA para a cultura de cada plataforma (nada de copiar e colar texto robótico igual em todas).' },
      { step: 3, title: 'Capa e retenção nos 3s iniciais', description: 'Títulos curtos de alto contraste, legendas sincronizadas palavra-a-palavra e enquadramento limpo respeitando safe-areas.' },
      { step: 4, title: 'Teste orgânico simultâneo', description: 'Publicação oficial via M8 em Reels, TikTok e YouTube Shorts com selos de IA e janelas de melhor horário por marca.' },
      { step: 5, title: 'Placar automático de 48 horas', description: 'Após 48h, o M8 coleta views, retenção média, salvamentos, compartilhamentos e cliques no link/WhatsApp e ranqueia o vencedor.' },
      { step: 6, title: 'Repostar campeão + Anúncio só no provado', description: 'O vídeo vencedor é repostado com nova legenda/gancho e recebe rascunho de anúncio (PAUSED). Dinheiro de tráfego só vai no criativo já validado organicamente!' }
    ],
    ownBrands: [
      { name: 'Habitese', badge: 'Piloto & Caixa Rápido', objective: 'Captação de leads de imóveis e vitrine ao vivo da nossa própria fábrica para vender pacotes a imobiliárias.', format: 'Tours I2V + Avatar + Site SEO por imóvel', frequency: '1 a 3 vídeos/dia', monetization: 'Venda de pacotes (R$ 350–R$ 1.800) + recorrência mensal SEO/Leads + comissão/parcerias' },
      { name: 'TikTok Shop', badge: 'Comissão & Volume', objective: 'Vídeos curtos estilo UGC demonstrando produtos com gancho forte de compra imediata.', format: 'Avatar apresentador + demonstração + legendas dinâmicas 9:16', frequency: '2 a 4 vídeos/dia', monetization: 'Comissões diretas do TikTok Shop e links de afiliado escaláveis' },
      { name: 'Viral Instagram', badge: 'Audiência & Leads', objective: 'Reels diários de alto compartilhamento e salvamento para crescer perfis próprios e atrair clientes B2B.', format: 'Cortes M4 + Roteiros curtos + repostagem de campeões 48h', frequency: '2 vídeos/dia', monetization: 'Geração de leads orgânicos, publis e venda de produtos/serviços próprios' },
      { name: 'YouTube Shorts', badge: 'Cauda Longa & AdSense', objective: 'Aproveitamento automático do acervo vertical e cortes longos com tráfego recorrente de busca.', format: 'Shorts 9:16 + vídeos 16:9 no mesmo pipeline', frequency: '1 a 2 vídeos/dia', monetization: 'Monetização YouTube Partner + redirecionamento para páginas SEO e ofertas' }
    ]
  };

  var FALLBACK_TOOLS = [
    { name: 'LongCat-Video-Avatar 1.6', category: 'gratis', module: 'M1 Avatar', versionOrPlan: 'Open-weight 1.6', license: 'MIT License', priceOfficial: 'US$ 0 (software/pesos)', evidenceType: 'Oficial 01/12/2026', why: 'Avatar audio-driven comercialmente irrestrito (código e pesos MIT), ideal para apresentadores longos e curtos.' },
    { name: 'InfiniteTalk', category: 'gratis', module: 'M1 Avatar', versionOrPlan: 'Open-weight', license: 'Apache 2.0', priceOfficial: 'US$ 0 (software/pesos)', evidenceType: 'Oficial 01/12/2026', why: 'Fallback maduro Apache 2.0 para avatar falante em RTX 4090 / A40 / L40S.' },
    { name: 'EchoMimicV3 / MuseTalk 1.5', category: 'gratis', module: 'M1 Avatar', versionOrPlan: '1.3B / v1.5', license: 'Apache 2.0 / MIT*', priceOfficial: 'US$ 0 (software/pesos)', evidenceType: 'Oficial 01/12/2026', why: 'Opções mais leves e rápidas para avatares curtos e PiP (MuseTalk com auditoria de deps no Docker).' },
    { name: 'Wan 2.2 I2V + Fun Control-Camera', category: 'gratis', module: 'M2 Foto→Vídeo', versionOrPlan: 'A14B / 5B + Fun', license: 'Apache 2.0', priceOfficial: 'US$ 0 (software/pesos)', evidenceType: 'Oficial 01/12/2026', why: 'Melhor modelo aberto com controle de câmera real para tours de imóveis, sem restrição territorial.' },
    { name: 'DINOv2 + LPIPS + SSIM', category: 'gratis', module: 'M2 Quality Gate', versionOrPlan: 'vits14 + OpenCV', license: 'Apache 2.0 / BSD', priceOfficial: 'US$ 0', evidenceType: 'Oficial 01/12/2026', why: 'Detecta deformação de móveis e paredes automaticamente com licenças 100% comerciais (substitui pyiqa).' },
    { name: 'Qwen3-TTS & Kokoro-82M', category: 'gratis', module: 'M3 Voz PT-BR', versionOrPlan: '0.6B/1.7B · 82M CPU', license: 'Apache 2.0', priceOfficial: 'US$ 0 (software/pesos)', evidenceType: 'Oficial 01/12/2026', why: 'Voz PT-BR natural e clonagem em 3s (Qwen3-TTS) + voz ultraleve em CPU sem GPU (Kokoro-82M).' },
    { name: 'WhisperX + whisper.cpp + MediaPipe / YuNet', category: 'gratis', module: 'M4 Cortes', versionOrPlan: 'v3.8.6 / v1.9.6', license: 'BSD-4 / MIT / Apache 2.0', priceOfficial: 'US$ 0', evidenceType: 'Oficial 01/12/2026', why: 'Transcrição palavra-a-palavra e reenquadramento facial 9:16 em CPU sem licença AGPL do YOLOv8.' },
    { name: 'FFmpeg + HyperFrames', category: 'gratis', module: 'M5 Montagem', versionOrPlan: 'HyperFrames v0.10.1', license: 'Apache 2.0 / LGPL-GPL interno', priceOfficial: 'US$ 0 (render ilimitado)', evidenceType: 'Oficial 01/12/2026', why: 'Montagem HTML/CSS/GSAP → MP4 ilimitada na VPS, economizando US$ 100+/mês frente ao Remotion.' },
    { name: 'FastAPI + PostgreSQL 16 + Caddy', category: 'gratis', module: 'M7 / M10 / Infra', versionOrPlan: 'Estável 2026', license: 'MIT / PostgreSQL / Apache 2.0', priceOfficial: 'US$ 0', evidenceType: 'Oficial 01/12/2026', why: 'Orquestração, fila SKIP LOCKED (sem Redis), banco multi-marca e HTTPS automático leves e robustos.' },
    { name: 'Astro + Cloudflare Pages + PostHog Free', category: 'gratis', module: 'M9 Sites SEO', versionOrPlan: 'Free Tier Oficial', license: 'MIT + Free Tier', priceOfficial: 'US$ 0/mês (100 domínios, 1M eventos)', evidenceType: 'Oficial 01/12/2026', why: 'Hospeda até 100 sites SEO de clientes com banda ilimitada, SSL gratuito e analytics sem custo de servidor.' },
    { name: 'Modal Starter (Crédito Mensal)', category: 'gratis', module: 'M3 / M4 GPU leve', versionOrPlan: 'Plano Starter', license: 'Termos Comerciais', priceOfficial: 'US$ 30/mês grátis inclusos', evidenceType: 'Oficial 01/12/2026', why: 'Cobre voz GPU (Qwen3-TTS), WhisperX e testes de benchmark sem gastar o orçamento do RunPod.' },
    { name: 'RunPod Serverless (Flex + Network Volume)', category: 'pago', module: 'M1 / M2 GPU', versionOrPlan: 'Pay-per-second', license: 'Nuvem Comercial', priceOfficial: 'A40 $0,00034/s · L40S $0,00053/s · Vol $0,07/GB', evidenceType: 'Oficial 01/12/2026', why: 'Escala a ZERO quando ocioso; pesos ficam no Network Volume e teto global é travado em R$ 500/mês.' },
    { name: 'Hetzner Cloud CX32 (VPS sem GPU)', category: 'pago', module: 'Plano de Controle', versionOrPlan: '4 vCPU · 8 GB RAM · 80 GB NVMe', license: 'Infra Comercial', priceOfficial: '€6,80/mês (~R$ 41/mês)', evidenceType: 'Oficial 01/12/2026', why: 'Roda 24/7 o painel, Postgres, APIs oficiais e FFmpeg com 20 TB de tráfego por uma fração de AWS/DO.' },
    { name: 'Cloudflare R2 (Armazenamento Mídia)', category: 'pago', module: 'Storage Mídia', versionOrPlan: '10 GB grátis + uso', license: 'Nuvem Comercial', priceOfficial: '$0,015/GB/mês · Egress $0,00 (~R$ 6/mês)', evidenceType: 'Oficial 01/12/2026', why: 'Zero taxa de download (egress $0 ilimitado), essencial porque vídeos circulam várias vezes entre GPU, VPS e redes.' },
    { name: 'Groq / DeepSeek / OpenRouter (LLM)', category: 'pago', module: 'M6 Roteiro & Copy', versionOrPlan: 'API Comercial / ZDR', license: 'Termos Comerciais', priceOfficial: '$0,075–$0,60 / 1M tokens (~R$ 2–10/mês)', evidenceType: 'Oficial 01/12/2026', why: 'Gera centenas de roteiros, legendas e copies por mês custando centavos e sem treinar nos dados dos clientes.' },
    { name: 'GTAI-1/flow-mcp', category: 'vetado', module: 'M2 (Rejeitado)', versionOrPlan: 'Automação Chrome', license: 'Sem licença (All Rights Reserved)', priceOfficial: 'N/A — Risco de ban', evidenceType: 'Oficial 01/12/2026', why: 'Usa cookies pessoais no navegador tentando burlar anti-bot do Google; risco de banimento da conta e sem licença comercial.' },
    { name: 'Remotion', category: 'vetado', module: 'M5 (Rejeitado)', versionOrPlan: 'Source-Available', license: 'Remotion License', priceOfficial: 'US$ 100+/mês acima de 3 pessoas', evidenceType: 'Oficial 01/12/2026', why: 'Armadilha de escala: ao passar de 3 pessoas cobra taxa por render + mínimo de US$ 100/mês. Substituído pelo HyperFrames.' },
    { name: 'HunyuanVideo-1.5', category: 'vetado', module: 'M2 (Rejeitado)', versionOrPlan: 'Tencent Community', license: 'Restrição Territorial', priceOfficial: 'Proibido UE/UK/Coreia', evidenceType: 'Oficial 01/12/2026', why: 'Licença comunitária com exclusões territoriais e travas de uso; substituído com vantagem pelo Wan 2.2 (Apache 2.0).' },
    { name: 'XTTS-v2 / F5-TTS / Fish Speech', category: 'vetado', module: 'M3 (Rejeitado)', versionOrPlan: 'Pesos NC', license: 'CPML / CC-BY-NC', priceOfficial: 'Proibido comercial', evidenceType: 'Oficial 01/12/2026', why: 'Pesos estritamente não comerciais contaminam qualquer monetização. Substituídos por Qwen3-TTS e Kokoro-82M.' },
    { name: 'pyiqa (IQA-PyTorch)', category: 'vetado', module: 'M2-QA (Rejeitado)', versionOrPlan: 'Lib Python', license: 'PolyForm-Noncommercial', priceOfficial: 'Proibido comercial', evidenceType: 'Oficial 01/12/2026', why: 'Licença PolyForm Noncommercial proíbe uso comercial; substituído por DINOv2 + LPIPS + SSIM.' },
    { name: 'Ultralytics YOLOv8 / v11', category: 'vetado', module: 'M4 (Rejeitado)', versionOrPlan: 'AGPL-3.0 / Enterprise', license: 'GNU AGPL-3.0', priceOfficial: 'Exige Enterprise pago', evidenceType: 'Oficial 01/12/2026', why: 'Copyleft de rede em produção comercial exige abrir código ou licença cara; substituído por MediaPipe / OpenCV YuNet.' },
    { name: 'Google Gemini Free Tier', category: 'vetado', module: 'M6 (Rejeitado)', versionOrPlan: 'AI Studio Free', license: 'Treino c/ revisão humana', priceOfficial: 'Grátis c/ risco de dados', evidenceType: 'Oficial 01/12/2026', why: 'Termos do plano gratuito permitem usar prompts/dados para treino com revisão humana. Apenas Paid Tier ou Groq/OpenRouter ZDR.' }
  ];

  var FALLBACK_STAGES = [
    {
      stage: 1,
      title: 'Estágio 1 — MVP Imóveis & Habitese',
      volume: '10 vídeos/dia (~300/mês)',
      clients: 'Habitese + 3 a 8 imobiliárias/corretores',
      estimatedInfraBrl: 'R$ 200 a R$ 557/mês',
      revenuePotentialNote: 'Já paga 100% da infraestrutura nos primeiros 1–2 clientes Pro e gera caixa imediato.',
      unlocks: [
        'Benchmark real da Fase 1 medindo segundos exatos de GPU por cena',
        'Operação redonda com 1 pessoa gastando ~30 min/dia no lote diário',
        'Entrega de Vídeo Tour + Avatar + Site SEO (Astro/Cloudflare R$ 0)',
        'Prova social ao vivo da Habitese atraindo novas imobiliárias'
      ]
    },
    {
      stage: 2,
      title: 'Estágio 2 — Escala Agência + Sites SEO Recorrentes',
      volume: '25 a 50 vídeos/dia (750–1.500/mês)',
      clients: '15 a 40 clientes ativos + mensalidade SEO & Leads',
      estimatedInfraBrl: 'R$ 950 a R$ 1.800/mês (escalando sob demanda)',
      revenuePotentialNote: 'Mensalidades recorrentes (MRR) de Sites SEO + Gestão de Anúncios criam previsibilidade mensal de alta margem.',
      unlocks: [
        'Mesma VPS + workers GPU paralelos no RunPod Serverless (sem servidor ocioso)',
        'Até 100 sites de clientes hospedados no Cloudflare Pages mantendo hospedagem a R$ 0',
        'Rascunhos automáticos Meta Ads (HOUSING PAUSED) e Google Ads acelerando renovação',
        'Assistente operacional de revisão usando a mesma fila única do M10'
      ]
    },
    {
      stage: 3,
      title: 'Estágio 3 — Expansão Multi-Marca Própria',
      volume: '50 a 80 vídeos/dia (clientes + 4 marcas próprias)',
      clients: 'Carteira B2B + Habitese + TikTok Shop + Viral IG + YT Shorts',
      estimatedInfraBrl: 'R$ 1.800 a R$ 3.200/mês (financiado pelos clientes)',
      revenuePotentialNote: 'Flywheel completo: receita B2B sustenta a fábrica enquanto nossas 4 redes próprias geram comissões, AdSense e leads gratuitos.',
      unlocks: [
        'Placar automático de 48h repostando vencedores e criando rascunhos de ads só nos campeões',
        'M4 Cortes operando em volume a partir de vídeos longos próprios/autorizados',
        'Troca sem atrito para modelos mais rápidos/baratos de 2027 via providers.yaml',
        'Múltiplas fontes de receita descorrelacionadas rodando no mesmo motor'
      ]
    },
    {
      stage: 4,
      title: 'Estágio 4 — Escala Industrial & White-Label / SaaS Futuro',
      volume: '100+ vídeos/dia (3.000+/mês)',
      clients: 'Redes de imobiliárias, franquias e plataforma self-service',
      estimatedInfraBrl: 'Escalável proporcionalmente à margem (>75% margem bruta estimada)',
      revenuePotentialNote: 'Ativo tecnológico proprietário pronto para licenciamento B2B / White-Label sem dívida de licenças não comerciais.',
      unlocks: [
        'Arquitetura já nasceu 100% limpa juridicamente (MIT / Apache 2.0 / BSD — zero AGPL/NC)',
        'Workers Docker stateless escalam horizontalmente em múltiplos provedores (RunPod, Modal, Beam)',
        'Painel multi-tenant (tabela brands já nativa no PostgreSQL)',
        'Opção de licença White-Label para grandes redes imobiliárias e agências parceiras'
      ]
    }
  ];

  /* =========================================================================
   * 1. renderAgentsView(container) — Aba 3. Agentes & Fluxo
   * ========================================================================= */

  window.FabricaMVP.renderAgentsView = function renderAgentsView(container) {
    ensureStyles();
    if (!container) return;

    var data = getData();
    var agents = Array.isArray(data.agents) && data.agents.length ? data.agents : FALLBACK_AGENTS;

    function findAgent(code) {
      for (var i = 0; i < agents.length; i++) {
        if ((agents[i].code || agents[i].id) === code) return agents[i];
      }
      return null;
    }

    var vpsCodes = ['M10', 'M7', 'M6', 'M5', 'M9', 'M8', 'ADS'];
    var gpuCodes = ['M1', 'M2', 'M3', 'M4'];

    var vpsAgents = [];
    var gpuAgents = [];
    var seen = {};

    vpsCodes.forEach(function (c) {
      var a = findAgent(c);
      if (a) { vpsAgents.push(a); seen[c] = true; }
    });
    gpuCodes.forEach(function (c) {
      var a = findAgent(c);
      if (a) { gpuAgents.push(a); seen[c] = true; }
    });
    agents.forEach(function (a) {
      var key = a.code || a.id;
      if (!seen[key]) {
        if (a.layer === 'gpu') gpuAgents.push(a);
        else vpsAgents.push(a);
      }
    });

    var selectedCode = (findAgent('M2') && 'M2') || (agents[0] && (agents[0].code || agents[0].id)) || 'M1';
    var plugMode = 'longcat';

    var plugConfigs = {
      longcat: {
        label: 'Avatar Padrão: LongCat-Video-Avatar 1.6 (MIT · L40S)',
        note: 'Excelente realismo labial e vídeos longos. Troca para InfiniteTalk em 1 linha de YAML se quisermos economizar usando RTX 4090.',
        yaml: [
          '<span class="vx-yaml-cmt"># config/providers.yaml — Troque o modelo sem reescrever 1 linha de código</span>',
          'modules:',
          '  M1_AVATAR:',
          '    <span class="vx-yaml-hl">active_provider: "longcat_avatar_v16"</span>   <span class="vx-yaml-cmt"># MIT · RunPod L40S ($0.00053/s)</span>',
          '    fallback_provider: "infinitetalk_v1"     <span class="vx-yaml-cmt"># Apache 2.0 · RTX 4090 ($0.00031/s)</span>',
          '  M2_I2V:',
          '    <span class="vx-yaml-hl">active_provider: "wan22_fun_camera"</span>      <span class="vx-yaml-cmt"># Apache 2.0 · A40 ($0.00034/s)</span>',
          '  M3_TTS:',
          '    <span class="vx-yaml-hl">active_provider: "qwen3_tts_ptbr"</span>        <span class="vx-yaml-cmt"># Apache 2.0 · Modal Free ($30/mês)</span>'
        ].join('\n')
      },
      infinitetalk: {
        label: 'Modo Econômico: InfiniteTalk (RTX 4090) + Kokoro CPU (R$ 0)',
        note: 'Com 2 linhas editadas no providers.yaml, o mesmo pipeline troca para GPU mais barata (RTX 4090) e voz local em CPU (custo GPU R$ 0).',
        yaml: [
          '<span class="vx-yaml-cmt"># config/providers.yaml — Alternado para modo ultra-econômico em 5 segundos</span>',
          'modules:',
          '  M1_AVATAR:',
          '    <span class="vx-yaml-hl">active_provider: "infinitetalk_v1"</span>      <span class="vx-yaml-cmt"># Apache 2.0 · RunPod RTX 4090 ($0.00031/s)</span>',
          '    fallback_provider: "echomimic_v3"       <span class="vx-yaml-cmt"># Apache 2.0 · 1.3B ultraleve</span>',
          '  M2_I2V:',
          '    <span class="vx-yaml-hl">active_provider: "wan22_fun_camera"</span>      <span class="vx-yaml-cmt"># Apache 2.0 · + Quality Gate DINOv2/LPIPS/SSIM</span>',
          '  M3_TTS:',
          '    <span class="vx-yaml-hl">active_provider: "kokoro_cpu_local"</span>      <span class="vx-yaml-cmt"># Apache 2.0 · VPS CPU ($0.00000/s)</span>'
        ].join('\n')
      },
      future2027: {
        label: 'Futuro 2027+: Novo Modelo Open Source Plugado',
        note: 'Se amanhã sair um modelo 3× mais rápido e barato sob MIT/Apache 2.0, só criamos o container do worker e apontamos o endpoint aqui. O resto da fábrica não muda nada!',
        yaml: [
          '<span class="vx-yaml-cmt"># config/providers.yaml — Pronto para modelos de 2027+ sem lock-in</span>',
          'modules:',
          '  M1_AVATAR:',
          '    <span class="vx-yaml-hl">active_provider: "novo_avatar_2027_mit"</span>  <span class="vx-yaml-cmt"># Novo endpoint Docker plugado</span>',
          '    compute_backend: "runpod_serverless"     <span class="vx-yaml-cmt"># ou "modal" ou "beam"</span>',
          '  M2_I2V:',
          '    <span class="vx-yaml-hl">active_provider: "wan_next_gen_apache"</span>   <span class="vx-yaml-cmt"># Mesmo contrato JSON único</span>',
          '  M3_TTS:',
          '    <span class="vx-yaml-hl">active_provider: "qwen3_tts_ptbr"</span>        <span class="vx-yaml-cmt"># Zero impacto em M5/M7/M8/M9/M10</span>'
        ].join('\n')
      }
    };

    function costBadgeHtml(agent) {
      var t = String(agent.costType || '').toLowerCase();
      if (t === 'gratuito') return '<span class="badge badge-green">100% Gratuito</span>';
      if (t === 'pago') return '<span class="badge badge-indigo">Sob Demanda</span>';
      return '<span class="badge badge-amber">Híbrido (Free + Sob Demanda)</span>';
    }

    function layerBadgeHtml(agent) {
      if (agent.layer === 'gpu') return '<span class="badge badge-green">GPU Serverless · Escala a Zero</span>';
      if (agent.layer === 'cloud') return '<span class="badge badge-amber">Cloud / Edge R$ 0</span>';
      return '<span class="badge badge-indigo">VPS Plano de Controle</span>';
    }

    function renderNodeButton(agent, isGpu) {
      var code = agent.code || agent.id;
      var active = code === selectedCode ? ' is-active' : '';
      var gpuCls = isGpu ? ' is-gpu' : '';
      return (
        '<button type="button" class="vx-agent-node' + gpuCls + active + '" data-agent-code="' + esc(code) + '">' +
          '<span class="vx-node-top">' +
            '<span class="vx-node-code">' + esc(code) + '</span>' +
            '<span class="vx-node-dot" aria-hidden="true"></span>' +
          '</span>' +
          '<span class="vx-node-name">' + esc(agent.name) + '</span>' +
          '<span class="vx-node-role">' + esc(agent.shortRole || '') + '</span>' +
        '</button>'
      );
    }

    function renderInspectorHtml(agent) {
      if (!agent) return '';
      var code = agent.code || agent.id;
      var inputs = Array.isArray(agent.inputs) ? agent.inputs : [];
      var outputs = Array.isArray(agent.outputs) ? agent.outputs : [];
      var bullets = Array.isArray(agent.detailBullets) ? agent.detailBullets : [];

      return (
        '<div class="vx-row-between" style="margin-bottom:10px;">' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<span class="badge badge-indigo" style="font-family:\'JetBrains Mono\',monospace;">' + esc(code) + '</span>' +
            layerBadgeHtml(agent) +
            costBadgeHtml(agent) +
          '</div>' +
        '</div>' +
        '<h3 style="margin:0 0 6px;font-size:1.22rem;color:#f8fafc;">' + esc(agent.name) + '</h3>' +
        '<p class="vx-muted" style="margin:0 0 10px;">' + esc(agent.description || agent.shortRole || '') + '</p>' +

        '<div class="vx-kv-grid">' +
          '<div class="vx-kv">' +
            '<span class="vx-kv-label">Função exata</span>' +
            '<span class="vx-kv-val">' + esc(agent.shortRole || agent.name) + '</span>' +
          '</div>' +
          '<div class="vx-kv">' +
            '<span class="vx-kv-label">Modelo / Ferramenta</span>' +
            '<span class="vx-kv-val">' + esc(agent.modelOrTool || '—') + '</span>' +
          '</div>' +
          '<div class="vx-kv">' +
            '<span class="vx-kv-label">Licença Comercial</span>' +
            '<span class="vx-kv-val" style="color:#6ee7b7;">' + esc(agent.license || '—') + '</span>' +
          '</div>' +
          '<div class="vx-kv">' +
            '<span class="vx-kv-label">Onde roda</span>' +
            '<span class="vx-kv-val">' + esc(agent.layerLabel || (agent.layer === 'gpu' ? 'GPU Serverless' : 'VPS Plano de Controle')) + '</span>' +
          '</div>' +
          '<div class="vx-kv" style="grid-column:1 / -1;">' +
            '<span class="vx-kv-label">Custo estimado / modelo de cobrança</span>' +
            '<span class="vx-kv-val">' + esc(agent.costSummary || '—') + '</span>' +
          '</div>' +
        '</div>' +

        '<div class="vx-io-grid">' +
          '<div class="vx-io-box">' +
            '<span class="vx-kv-label">Entradas</span>' +
            '<ul>' + inputs.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
          '</div>' +
          '<div class="vx-io-box">' +
            '<span class="vx-kv-label">Saídas</span>' +
            '<ul>' + outputs.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
          '</div>' +
        '</div>' +

        '<div class="vx-compliance-box">' +
          '<strong>Regra de Segurança &amp; Compliance:</strong> ' + esc(agent.complianceRule || 'Operação auditada com aprovação humana.') +
        '</div>' +

        (bullets.length ? (
          '<ul class="vx-bullets">' +
            bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') +
          '</ul>'
        ) : '') +

        '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">' +
          '<button type="button" class="btn btn-primary btn-sm" id="vx-btn-try-sim">Testar este fluxo no Sistema Ao Vivo →</button>' +
          (code === 'M9' ? '<button type="button" class="btn btn-secondary btn-sm" id="vx-btn-open-seo">Abrir Preview do Site SEO</button>' : '') +
        '</div>'
      );
    }

    function render() {
      var activeAgent = findAgent(selectedCode) || agents[0];
      var activePlug = plugConfigs[plugMode] || plugConfigs.longcat;

      container.innerHTML =
        '<div class="vx-stack">' +
          /* Cabeçalho */
          '<section class="section-header">' +
            '<span class="vx-eyebrow">Arquitetura Executiva · 2 Planos Isolados</span>' +
            '<h2 class="vx-title">Mapa Completo dos 11 Agentes &amp; Fluxo da Fábrica</h2>' +
            '<p class="vx-subtitle">A Fábrica separa o <strong>Plano de Controle</strong> (uma VPS simples de ~R$ 41/mês ligada 24/7) do <strong>Plano de GPU Serverless</strong> (que só liga por segundos durante o lote e volta para ZERO). Clique em qualquer agente abaixo para inspecionar modelo, licença, custo e trava de segurança.</p>' +
          '</section>' +

          /* 3 KPIs rápidos */
          '<div class="grid-3">' +
            '<div class="stat-box card">' +
              '<span class="badge badge-indigo">Plano de Controle</span>' +
              '<strong style="display:block;font-size:1.35rem;margin-top:6px;color:#f8fafc;">~R$ 41 / mês</strong>' +
              '<span class="vx-muted">VPS simples sem GPU (4 vCPU, 8 GB RAM) rodando painel, fila Postgres, montagem e APIs.</span>' +
            '</div>' +
            '<div class="stat-box card">' +
              '<span class="badge badge-green">Plano de GPU Sob Demanda</span>' +
              '<strong style="display:block;font-size:1.35rem;margin-top:6px;color:#34d399;">Escala a ZERO</strong>' +
              '<span class="vx-muted">RunPod Serverless + Modal (US$ 30 grátis). Nenhuma placa de vídeo ligada ociosa.</span>' +
            '</div>' +
            '<div class="stat-box card">' +
              '<span class="badge badge-amber">Armazenamento &amp; Sites SEO</span>' +
              '<strong style="display:block;font-size:1.35rem;margin-top:6px;color:#fbbf24;">Egress R$ 0 · Sites R$ 0</strong>' +
              '<span class="vx-muted">Cloudflare R2 sem taxa de tráfego + Cloudflare Pages hospedando até 100 sites grátis.</span>' +
            '</div>' +
          '</div>' +

          /* Diagrama 2 Planos + Painel de Inspeção */
          '<div class="vx-arch-wrap">' +
            '<div style="display:flex;flex-direction:column;gap:8px;">' +
              /* Bloco 1: Plano de Controle */
              '<div class="vx-plane vx-plane-vps">' +
                '<div class="vx-plane-head">' +
                  '<div>' +
                    '<h3 class="vx-plane-title">1. Plano de Controle — VPS Simples Sem GPU (~R$ 41/mês)</h3>' +
                    '<p class="vx-plane-sub">Hetzner CX32 (4 vCPU · 8 GB RAM) · Ligada 24/7 orquestrando tudo com baixo custo fixo</p>' +
                  '</div>' +
                  '<span class="badge badge-indigo">Clique em um agente</span>' +
                '</div>' +
                '<div class="vx-agent-grid">' +
                  vpsAgents.map(function (a) { return renderNodeButton(a, false); }).join('') +
                '</div>' +
              '</div>' +

              /* Conector Central */
              '<div class="vx-connector">' +
                '<span>⇅ Contrato JSON Único + <code>idempotency_key</code> · Mídia via Cloudflare R2 (Egress R$ 0)</span>' +
              '</div>' +

              /* Bloco 2: Plano de GPU */
              '<div class="vx-plane vx-plane-gpu">' +
                '<div class="vx-plane-head">' +
                  '<div>' +
                    '<h3 class="vx-plane-title">2. Plano de GPU Sob Demanda — RunPod Serverless + Modal (Escala a ZERO)</h3>' +
                    '<p class="vx-plane-sub">Liga apenas durante o lote diário · Cobrança por segundo · Teto R$ 500/mês com disjuntor 80%/95%</p>' +
                  '</div>' +
                  '<span class="badge badge-green">Zero GPU Ociosa</span>' +
                '</div>' +
                '<div class="vx-agent-grid">' +
                  gpuAgents.map(function (a) { return renderNodeButton(a, true); }).join('') +
                '</div>' +
                '<div class="vx-gpu-highlight">' +
                  '<span>⚡</span>' +
                  '<span>Regra de ouro: Pesos em Network Volume, nunca na imagem Docker · Zero GPU ligada ociosa</span>' +
                '</div>' +
              '</div>' +

              /* Conector de Saída */
              '<div class="vx-connector">' +
                '<span>↓ Entrega Automática + Trava de Aprovação Humana</span>' +
              '</div>' +

              /* Bloco 3: Entrega & Armazenamento */
              '<div class="vx-plane vx-plane-cloud">' +
                '<div class="vx-plane-head">' +
                  '<div>' +
                    '<h3 class="vx-plane-title">3. Entrega &amp; Armazenamento — Custo Marginal Quase Zero</h3>' +
                    '<p class="vx-plane-sub">Saída limpa dos vídeos finais, páginas SEO dos clientes e rascunhos de campanha</p>' +
                  '</div>' +
                  '<span class="badge badge-amber">Fluxo de Saída</span>' +
                '</div>' +
                '<div class="vx-delivery-flow">' +
                  '<div class="vx-delivery-box">' +
                    '<strong>Cloudflare R2 (Egress R$ 0)</strong>' +
                    '<span>Vídeos 9:16 e 16:9 circulam entre GPU, VPS e redes sem pagar taxa de download.</span>' +
                  '</div>' +
                  '<span class="vx-flow-arrow" aria-hidden="true">→</span>' +
                  '<div class="vx-delivery-box">' +
                    '<strong>Cloudflare Pages (Sites SEO R$ 0)</strong>' +
                    '<span>Sites Astro publicados com SSL grátis, banda ilimitada e Core Web Vitals no verde.</span>' +
                  '</div>' +
                  '<span class="vx-flow-arrow" aria-hidden="true">→</span>' +
                  '<div class="vx-delivery-box">' +
                    '<strong>Redes &amp; Anúncios (Aprovação Humana)</strong>' +
                    '<span>Instagram, TikTok e Shorts com selo IA + Meta/Google Ads sempre em PAUSED.</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            /* Painel lateral de inspeção */
            '<aside class="vx-inspector" id="vx-agent-inspector" aria-live="polite">' +
              renderInspectorHtml(activeAgent) +
            '</aside>' +
          '</div>' +

          /* Bloco Plugue Trocável (providers.yaml) */
          '<section class="card">' +
            '<div class="vx-plug-grid">' +
              '<div>' +
                '<span class="vx-eyebrow">Independência Tecnológica · Zero Lock-in</span>' +
                '<h3 class="vx-subhead">O "Plugue Trocável" (<code>config/providers.yaml</code>)</h3>' +
                '<p class="vx-muted">Modelos de IA evoluem a cada poucos meses. Se amanhã lançar um gerador de vídeo ou avatar 3× mais rápido e barato, <strong>nunca ficamos reféns de um fornecedor</strong> nem precisamos reescrever o sistema.</p>' +
                '<p class="vx-muted" style="margin-top:8px;">Todo worker GPU fala o mesmo <strong>Contrato JSON Único</strong>. Basta trocar 1 linha no arquivo <code>providers.yaml</code> para mudar o modelo ou até trocar de nuvem (RunPod ↔ Modal ↔ Beam).</p>' +
                '<div class="pill-tabs" style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">' +
                  '<button type="button" class="pill-btn' + (plugMode === 'longcat' ? ' active' : '') + '" data-plug="longcat">Padrão (LongCat + Wan 2.2)</button>' +
                  '<button type="button" class="pill-btn' + (plugMode === 'infinitetalk' ? ' active' : '') + '" data-plug="infinitetalk">Econômico (4090 + CPU)</button>' +
                  '<button type="button" class="pill-btn' + (plugMode === 'future2027' ? ' active' : '') + '" data-plug="future2027">Modelo Novo 2027+</button>' +
                '</div>' +
                '<p class="vx-muted" style="margin-top:10px;color:#a7f3d0;"><strong>' + esc(activePlug.label) + ':</strong> ' + esc(activePlug.note) + '</p>' +
              '</div>' +
              '<div>' +
                '<pre class="vx-yaml">' + activePlug.yaml + '</pre>' +
              '</div>' +
            '</div>' +
          '</section>' +
        '</div>';

      /* Listeners dos cards de agente */
      var nodes = container.querySelectorAll('[data-agent-code]');
      nodes.forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedCode = btn.getAttribute('data-agent-code');
          render();
          var target = findAgent(selectedCode);
          if (target) {
            toast('Inspecionando ' + selectedCode + ' — ' + target.name, 'info');
          }
        });
      });

      /* Listeners do plugue trocável */
      var plugBtns = container.querySelectorAll('[data-plug]');
      plugBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          plugMode = btn.getAttribute('data-plug');
          render();
          toast('providers.yaml alternado — nenhuma linha de código do sistema precisou mudar!', 'success');
        });
      });

      var simBtn = container.querySelector('#vx-btn-try-sim');
      if (simBtn) {
        simBtn.addEventListener('click', function () {
          navTo('simulador');
        });
      }

      var seoBtn = container.querySelector('#vx-btn-open-seo');
      if (seoBtn) {
        seoBtn.addEventListener('click', function () {
          openSeoModal();
        });
      }
    }

    render();
  };

  /* =========================================================================
   * 2. renderOperationGrowthView(container) — Aba 4. Operação & Redes
   * ========================================================================= */

  window.FabricaMVP.renderOperationGrowthView = function renderOperationGrowthView(container) {
    ensureStyles();
    if (!container) return;

    var data = getData();
    var op = data.operation || {};
    var growth = data.growth || {};

    var rawRoutine = Array.isArray(op.dailyRoutine) && op.dailyRoutine.length ? op.dailyRoutine : FALLBACK_OPERATION.dailyRoutine;
    var routine = rawRoutine.map(function (item, idx) {
      if (typeof item === 'string') {
        return { step: idx + 1, time: 'Bloco ' + (idx + 1), owner: '', title: item, summary: '', description: item, bullets: [] };
      }
      var timeLabel = item.timeWindow && item.duration
        ? (item.timeWindow + ' · ' + item.duration)
        : (item.time || item.timeWindow || item.duration || ('Bloco ' + (idx + 1)));
      var bullets = Array.isArray(item.details) ? item.details : [];
      var descText = item.description || (typeof item.details === 'string' ? item.details : '') || item.summary || '';
      return {
        step: item.step || (idx + 1),
        time: timeLabel,
        owner: item.owner || '',
        title: item.title || item.name || ('Etapa ' + (idx + 1)),
        summary: item.summary || item.owner || '',
        description: descText,
        bullets: bullets
      };
    });

    var batchBenefit = op.batchBenefit || FALLBACK_OPERATION.batchBenefit;
    var batchWaves = Array.isArray(op.batchWaves) ? op.batchWaves : [];

    var rawGuardrails = Array.isArray(op.guardrails) && op.guardrails.length ? op.guardrails : FALLBACK_OPERATION.guardrails;
    var guardrails = rawGuardrails.map(function (g, idx) {
      if (typeof g === 'string') {
        return { idx: idx + 1, title: 'Regra #' + (idx + 1), description: g, enforcement: '' };
      }
      return {
        idx: g.number || g.id || (idx + 1),
        title: g.title || g.rule || g.name || ('Regra #' + (idx + 1)),
        description: g.summary || g.description || g.detail || g.text || '',
        enforcement: g.enforcement || ''
      };
    });

    var flywheelSummary = growth.flywheelSummary || FALLBACK_GROWTH.flywheelSummary;
    var rawSteps = Array.isArray(growth.sixSteps) && growth.sixSteps.length ? growth.sixSteps : FALLBACK_GROWTH.sixSteps;
    var sixSteps = rawSteps.map(function (s, idx) {
      if (typeof s === 'string') {
        return { step: idx + 1, title: 'Etapa ' + (idx + 1), module: '', description: s, outcome: '' };
      }
      return {
        step: s.step || s.number || (idx + 1),
        title: s.title || s.name || ('Etapa ' + (idx + 1)),
        module: s.module || '',
        description: s.description || s.detail || '',
        outcome: s.outcome || ''
      };
    });

    var rawBrands = Array.isArray(growth.ownBrands) && growth.ownBrands.length ? growth.ownBrands : FALLBACK_GROWTH.ownBrands;
    var ownBrands = rawBrands.map(function (b) {
      return {
        id: b.id || '',
        name: b.name || 'Marca Própria',
        badge: b.badge || b.role || 'Canal Próprio',
        objective: b.objective || b.goal || b.description || '',
        format: b.format || '9:16 + 16:9 multi-plataforma',
        frequency: b.frequency || 'Diário no lote',
        monetization: b.monetization || b.revenue || 'Receita direta + geração de leads',
        complianceNote: b.complianceNote || ''
      };
    });

    var openRoutineIdx = 2; // Começa destacando o passo 3 (Lote Diário)
    var activeCycleIdx = 4; // Começa destacando o Placar de 48h

    function render() {
      var activeStepObj = sixSteps[activeCycleIdx] || sixSteps[0];

      container.innerHTML =
        '<div class="vx-stack">' +
          /* Header */
          '<section class="section-header">' +
            '<span class="vx-eyebrow">Rotina Enxuta + Motor de Audiência Própria</span>' +
            '<h2 class="vx-title">Operação Diária (30 min/dia) &amp; Crescimento das Nossas Redes</h2>' +
            '<p class="vx-subtitle">Como <strong>1 única pessoa</strong> opera 10 vídeos/dia com segurança jurídica total — e como usamos a própria máquina, já financiada pelos clientes de imóveis, para crescer nossas 4 marcas próprias todos os dias.</p>' +
          '</section>' +

          /* BLOCO A — ROTINA DIÁRIA */
          '<section class="card">' +
            '<div class="vx-row-between" style="margin-bottom:14px;">' +
              '<div>' +
                '<span class="badge badge-indigo">Bloco A · Rotina Diária de Produção</span>' +
                '<h3 class="vx-subhead" style="margin-top:8px;">10 Vídeos por Dia em ~30 Minutos de 1 Operador</h3>' +
                '<p class="vx-muted">Clique em cada bloco do dia para expandir o passo a passo da operação.</p>' +
              '</div>' +
              '<span class="badge badge-green">Meta Inicial: ~300 vídeos / mês</span>' +
            '</div>' +

            '<div class="vx-timeline">' +
              routine.map(function (r, idx) {
                var isOpen = idx === openRoutineIdx;
                return (
                  '<div class="vx-step-item' + (isOpen ? ' is-open' : '') + '">' +
                    '<button type="button" class="vx-step-trigger" data-routine-idx="' + idx + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
                      '<span class="vx-step-left">' +
                        '<span class="vx-step-num">' + esc(r.step) + '</span>' +
                        '<span>' +
                          '<span class="vx-step-title">' + esc(r.title) + '</span>' +
                          (r.summary ? '<span class="vx-step-mini">' + esc(r.summary) + '</span>' : '') +
                        '</span>' +
                      '</span>' +
                      '<span style="display:flex;align-items:center;gap:8px;flex-shrink:0;">' +
                        '<span class="badge badge-indigo">' + esc(r.time) + '</span>' +
                        '<span style="color:#94a3b8;font-weight:700;">' + (isOpen ? '−' : '+') + '</span>' +
                      '</span>' +
                    '</button>' +
                    (isOpen ? (
                      '<div class="vx-step-body">' +
                        '<p style="margin:0;">' + esc(r.description) + '</p>' +
                        (r.bullets.length ? (
                          '<ul class="vx-bullets" style="margin-top:8px;">' +
                            r.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') +
                          '</ul>'
                        ) : '') +
                      '</div>'
                    ) : '') +
                  '</div>'
                );
              }).join('') +
            '</div>' +

            /* Explicação Visual do Lote Diário (Cold Start) */
            '<div style="margin-top:18px;padding-top:16px;border-top:1px solid rgba(148,163,184,0.14);">' +
              '<h4 style="margin:0 0 6px;color:#f8fafc;font-size:1rem;">Por que o Lote Diário em Ondas derruba o custo de GPU?</h4>' +
              '<p class="vx-muted" style="margin:0;">' + esc(batchBenefit) + '</p>' +
              '<div class="vx-batch-compare">' +
                '<div class="vx-batch-box is-bad">' +
                  '<div class="vx-row-between">' +
                    '<strong style="color:#fda4af;">❌ Jeito Caro: 1 vídeo avulso por vez</strong>' +
                    '<span class="badge badge-red">10× Cold Start</span>' +
                  '</div>' +
                  '<div class="vx-bar-track" aria-hidden="true">' +
                    '<div class="vx-seg-cold" style="flex:1;"></div><div class="vx-seg-work" style="flex:1;"></div>' +
                    '<div class="vx-seg-cold" style="flex:1;"></div><div class="vx-seg-work" style="flex:1;"></div>' +
                    '<div class="vx-seg-cold" style="flex:1;"></div><div class="vx-seg-work" style="flex:1;"></div>' +
                    '<div class="vx-seg-cold" style="flex:1;"></div><div class="vx-seg-work" style="flex:1;"></div>' +
                    '<div class="vx-seg-cold" style="flex:1;"></div><div class="vx-seg-work" style="flex:1;"></div>' +
                  '</div>' +
                  '<span class="vx-muted" style="font-size:0.82rem;">A GPU paga o carregamento dos pesos (vermelho) toda hora que um vídeo isolado é disparado.</span>' +
                '</div>' +
                '<div class="vx-batch-box is-good">' +
                  '<div class="vx-row-between">' +
                    '<strong style="color:#6ee7b7;">✓ Nosso Jeito: Lote Diário em Ondas</strong>' +
                    '<span class="badge badge-green">1× Cold Start / Modelo</span>' +
                  '</div>' +
                  '<div class="vx-bar-track" aria-hidden="true">' +
                    '<div class="vx-seg-cold" style="flex:1;"></div>' +
                    '<div class="vx-seg-work" style="flex:9;"></div>' +
                  '</div>' +
                  '<span class="vx-muted" style="font-size:0.82rem;">Carrega o modelo 1 única vez (vermelho) e processa todos os 10 vídeos do dia em sequência quente (verde).</span>' +
                '</div>' +
              '</div>' +
              (batchWaves.length ? (
                '<div class="grid-4" style="margin-top:12px;">' +
                  batchWaves.map(function (w) {
                    return (
                      '<div class="vx-kv">' +
                        '<span class="vx-kv-label" style="color:#6ee7b7;">' + esc(w.wave || '') + '</span>' +
                        '<strong style="display:block;font-size:0.82rem;color:#f8fafc;margin:3px 0;">' + esc(w.backend || '') + '</strong>' +
                        '<span class="vx-muted" style="font-size:0.78rem;">' + esc(w.detail || '') + '</span>' +
                      '</div>'
                    );
                  }).join('') +
                '</div>'
              ) : '') +
            '</div>' +
          '</section>' +

          /* 7 REGRAS INEGOCIÁVEIS */
          '<section class="card">' +
            '<div class="vx-row-between" style="margin-bottom:14px;">' +
              '<div>' +
                '<span class="badge badge-amber">Blindagem Jurídica &amp; Financeira</span>' +
                '<h3 class="vx-subhead" style="margin-top:8px;">As 7 Regras Inegociáveis da Operação</h3>' +
                '<p class="vx-muted">Travas construídas no código e no banco de dados para proteger o caixa, a reputação e as contas de anúncios da sociedade.</p>' +
              '</div>' +
            '</div>' +
            '<div class="vx-guard-grid">' +
              guardrails.map(function (g) {
                return (
                  '<div class="vx-guard-card">' +
                    '<div class="vx-guard-top">' +
                      '<span class="vx-guard-idx">Regra #' + esc(g.idx) + '</span>' +
                      '<strong style="color:#f8fafc;font-size:0.93rem;">' + esc(g.title) + '</strong>' +
                    '</div>' +
                    '<p class="vx-muted" style="margin:0;font-size:0.84rem;">' + esc(g.description) + '</p>' +
                    (g.enforcement ? '<p style="margin:4px 0 0;font-size:0.78rem;color:#93c5fd;"><strong>Trava:</strong> ' + esc(g.enforcement) + '</p>' : '') +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</section>' +

          /* BLOCO B — FLYWHEEL + CRESCIMENTO DAS PRÓPRIAS REDES */
          '<section class="card card-highlight">' +
            '<span class="badge badge-green">Bloco B · A Fábrica Trabalhando a Nosso Favor</span>' +
            '<h3 class="vx-subhead" style="margin-top:8px;">O Efeito Flywheel: A Máquina se Paga Sozinha e Cresce Nossas Redes</h3>' +
            '<p class="vx-muted">' + esc(flywheelSummary) + '</p>' +

            '<div class="vx-flywheel">' +
              '<div class="vx-fly-node">' +
                '<span class="vx-fly-step">1. Caixa Imediato</span>' +
                '<strong style="display:block;color:#f8fafc;margin-bottom:4px;">Clientes Pagantes</strong>' +
                '<span class="vx-muted" style="font-size:0.82rem;">Imobiliárias e corretores contratam Vídeo Tour + Avatar + Site SEO recorrente.</span>' +
              '</div>' +
              '<div class="vx-fly-node">' +
                '<span class="vx-fly-step">2. Infra 100% Paga</span>' +
                '<strong style="display:block;color:#f8fafc;margin-bottom:4px;">Custo Fixo Quitado</strong>' +
                '<span class="vx-muted" style="font-size:0.82rem;">1 a 2 contratos já pagam toda a VPS (~R$ 41) + Volume GPU (~R$ 59) + R2 + LLM.</span>' +
              '</div>' +
              '<div class="vx-fly-node">' +
                '<span class="vx-fly-step">3. Produção Própria</span>' +
                '<strong style="display:block;color:#f8fafc;margin-bottom:4px;">Nossas 4 Redes Todo Dia</strong>' +
                '<span class="vx-muted" style="font-size:0.82rem;">Usamos a mesma esteira a custo marginal baixíssimo para postar todos os dias.</span>' +
              '</div>' +
              '<div class="vx-fly-node">' +
                '<span class="vx-fly-step">4. Retorno Composto</span>' +
                '<strong style="display:block;color:#f8fafc;margin-bottom:4px;">Leads + Comissões</strong>' +
                '<span class="vx-muted" style="font-size:0.82rem;">Nossos canais geram novos clientes B2B sem CAC + vendas de TikTok Shop e AdSense.</span>' +
              '</div>' +
            '</div>' +
          '</section>' +

          /* CICLO DE 6 ETAPAS ORGÂNICO + PAGO */
          '<section class="card">' +
            '<div class="vx-row-between" style="margin-bottom:14px;">' +
              '<div>' +
                '<span class="badge badge-indigo">Metodologia de Distribuição Inteligente</span>' +
                '<h3 class="vx-subhead" style="margin-top:8px;">Ciclo de 6 Etapas: Orgânico + Placar de 48h + Anúncio Só no Vencedor</h3>' +
                '<p class="vx-muted">Clique em qualquer etapa para ver como evitamos queimar verba de tráfego em vídeos fracos.</p>' +
              '</div>' +
            '</div>' +

            '<div class="vx-cycle-grid">' +
              sixSteps.map(function (st, idx) {
                var active = idx === activeCycleIdx ? ' is-active' : '';
                var extraBadge = st.module
                  ? '<span class="badge ' + (idx === 4 ? 'badge-amber' : (idx === 5 ? 'badge-green' : 'badge-indigo')) + '">' + esc(st.module) + '</span>'
                  : (idx === 4 ? '<span class="badge badge-amber">Automático</span>' : (idx === 5 ? '<span class="badge badge-green">Tráfego Seguro</span>' : ''));
                return (
                  '<button type="button" class="vx-cycle-card' + active + '" data-cycle-idx="' + idx + '">' +
                    '<div class="vx-row-between">' +
                      '<span class="vx-cycle-num">' + esc(st.step) + '</span>' +
                      extraBadge +
                    '</div>' +
                    '<strong style="color:#f8fafc;font-size:0.95rem;margin-top:4px;">' + esc(st.title) + '</strong>' +
                    '<span class="vx-muted" style="font-size:0.83rem;">' + esc(st.description) + '</span>' +
                  '</button>'
                );
              }).join('') +
            '</div>' +

            (activeStepObj ? (
              '<div style="margin-top:14px;padding:14px 16px;border-radius:12px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
                '<div style="flex:1;min-width:240px;">' +
                  '<strong style="color:#6ee7b7;">Etapa ' + esc(activeStepObj.step) + ' em foco — ' + esc(activeStepObj.title) + '</strong>' +
                  '<p class="vx-muted" style="margin:4px 0 0;color:#e2e8f0;">' + esc(activeStepObj.description) + '</p>' +
                  (activeStepObj.outcome ? '<p style="margin:6px 0 0;font-size:0.84rem;color:#a7f3d0;"><strong>Impacto:</strong> ' + esc(activeStepObj.outcome) + '</p>' : '') +
                '</div>' +
                '<button type="button" class="btn btn-secondary btn-sm" id="vx-btn-see-scoreboard">Ver Placar de 48h ao Vivo →</button>' +
              '</div>'
            ) : '') +
          '</section>' +

          /* GRID DAS 4 MARCAS PRÓPRIAS */
          '<section class="card">' +
            '<span class="badge badge-indigo">Portfólio Multi-Marca Nativo (tabela brands no Postgres)</span>' +
            '<h3 class="vx-subhead" style="margin-top:8px;">Nossas 4 Marcas Próprias Rodando na Mesma Infraestrutura</h3>' +
            '<p class="vx-muted" style="margin-bottom:16px;">Cada marca tem identidade visual, janela de postagem e modelo de caixa próprios — sem duplicar servidores.</p>' +

            '<div class="grid-2">' +
              ownBrands.map(function (b) {
                return (
                  '<div class="card" style="background:rgba(11,16,32,0.78);margin:0;">' +
                    '<div class="vx-row-between" style="margin-bottom:8px;">' +
                      '<strong style="font-size:1.08rem;color:#f8fafc;">' + esc(b.name) + '</strong>' +
                      '<span class="badge badge-green">' + esc(b.badge) + '</span>' +
                    '</div>' +
                    '<p class="vx-muted" style="margin:0 0 10px;">' + esc(b.objective) + '</p>' +
                    '<div class="vx-kv-grid" style="margin:10px 0;">' +
                      '<div class="vx-kv"><span class="vx-kv-label">Formato</span><span class="vx-kv-val">' + esc(b.format) + '</span></div>' +
                      '<div class="vx-kv"><span class="vx-kv-label">Frequência</span><span class="vx-kv-val">' + esc(b.frequency) + '</span></div>' +
                    '</div>' +
                    '<div style="padding:10px 12px;border-radius:10px;background:rgba(16,185,129,0.09);border:1px solid rgba(16,185,129,0.25);font-size:0.84rem;color:#a7f3d0;">' +
                      '<strong>Como gera caixa:</strong> ' + esc(b.monetization) +
                    '</div>' +
                    (b.complianceNote ? '<p class="vx-muted" style="margin:8px 0 0;font-size:0.78rem;color:#fde68a;"><strong>Compliance:</strong> ' + esc(b.complianceNote) + '</p>' : '') +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</section>' +
        '</div>';

      /* Listeners */
      container.querySelectorAll('[data-routine-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(btn.getAttribute('data-routine-idx'), 10);
          openRoutineIdx = openRoutineIdx === idx ? -1 : idx;
          render();
        });
      });

      container.querySelectorAll('[data-cycle-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCycleIdx = parseInt(btn.getAttribute('data-cycle-idx'), 10);
          render();
        });
      });

      var sbBtn = container.querySelector('#vx-btn-see-scoreboard');
      if (sbBtn) {
        sbBtn.addEventListener('click', function () {
          navTo('simulador');
          toast('Role até o Painel 4 do Sistema Ao Vivo para testar o Placar de 48h!', 'info');
        });
      }
    }

    render();
  };

  /* =========================================================================
   * 3. renderToolsView(container) — Aba 5. Grátis vs. Pago
   * ========================================================================= */

  window.FabricaMVP.renderToolsView = function renderToolsView(container) {
    ensureStyles();
    if (!container) return;

    var data = getData();
    var tools = Array.isArray(data.tools) && data.tools.length ? data.tools : FALLBACK_TOOLS;

    var activeFilter = 'all';
    var searchTerm = '';

    function countBy(cat) {
      return tools.filter(function (t) { return t.category === cat; }).length;
    }

    var totalAll = tools.length;
    var totalGratis = countBy('gratis');
    var totalPago = countBy('pago');
    var totalVetado = countBy('vetado');

    function catBadge(cat) {
      if (cat === 'gratis') return '<span class="badge badge-green">100% Gratuita</span>';
      if (cat === 'pago') return '<span class="badge badge-indigo">Paga sob Demanda</span>';
      return '<span class="badge badge-red">Vetada</span>';
    }

    function evidenceBadge(ev) {
      var s = String(ev || '');
      if (s.toLowerCase().indexOf('estim') !== -1) {
        return '<span class="badge badge-amber">Estimativa</span>';
      }
      return '<span class="badge badge-green">Confirmado em fonte oficial</span>';
    }

    function filterTools() {
      var q = searchTerm.trim().toLowerCase();
      return tools.filter(function (t) {
        if (activeFilter !== 'all' && t.category !== activeFilter) return false;
        if (!q) return true;
        var hay = [t.name, t.module, t.versionOrPlan, t.license, t.priceOfficial, t.why].join(' ').toLowerCase();
        return hay.indexOf(q) !== -1;
      });
    }

    function renderResultsOnly() {
      var list = filterTools();
      var countEl = container.querySelector('#vx-tools-count');
      var tbody = container.querySelector('#vx-tools-tbody');
      var cardsWrap = container.querySelector('#vx-tools-cards');

      if (countEl) {
        countEl.textContent = 'Exibindo ' + list.length + ' de ' + totalAll + ' ferramentas auditadas';
      }

      if (!list.length) {
        var emptyHtml = '<tr><td colspan="7" style="text-align:center;padding:28px;color:#94a3b8;">Nenhuma ferramenta encontrada para "<strong>' + esc(searchTerm) + '</strong>". Tente outro termo ou limpe os filtros.</td></tr>';
        if (tbody) tbody.innerHTML = emptyHtml;
        if (cardsWrap) cardsWrap.innerHTML = '<div class="card" style="text-align:center;color:#94a3b8;">Nenhuma ferramenta encontrada para este filtro.</div>';
        return;
      }

      if (tbody) {
        tbody.innerHTML = list.map(function (t) {
          return (
            '<tr>' +
              '<td>' +
                '<strong style="color:#f8fafc;display:block;margin-bottom:4px;">' + esc(t.name) + '</strong>' +
                catBadge(t.category) +
              '</td>' +
              '<td><span class="badge badge-indigo" style="white-space:nowrap;">' + esc(t.module || '—') + '</span></td>' +
              '<td>' + esc(t.versionOrPlan || '—') + '</td>' +
              '<td><strong style="color:' + (t.category === 'vetado' ? '#fda4af' : '#6ee7b7') + ';">' + esc(t.license || '—') + '</strong></td>' +
              '<td>' + esc(t.priceOfficial || '—') + '</td>' +
              '<td>' + evidenceBadge(t.evidenceType) + '</td>' +
              '<td style="min-width:220px;color:#cbd5e1;">' + esc(t.why || '') + '</td>' +
            '</tr>'
          );
        }).join('');
      }

      if (cardsWrap) {
        cardsWrap.innerHTML = list.map(function (t) {
          return (
            '<div class="card" style="margin:0;background:rgba(15,22,41,0.9);">' +
              '<div class="vx-row-between" style="margin-bottom:8px;">' +
                '<strong style="color:#f8fafc;font-size:1rem;">' + esc(t.name) + '</strong>' +
                catBadge(t.category) +
              '</div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">' +
                '<span class="badge badge-indigo">' + esc(t.module || '—') + '</span>' +
                evidenceBadge(t.evidenceType) +
              '</div>' +
              '<div class="vx-kv-grid" style="margin:8px 0;">' +
                '<div class="vx-kv"><span class="vx-kv-label">Versão / Plano</span><span class="vx-kv-val">' + esc(t.versionOrPlan || '—') + '</span></div>' +
                '<div class="vx-kv"><span class="vx-kv-label">Licença</span><span class="vx-kv-val">' + esc(t.license || '—') + '</span></div>' +
                '<div class="vx-kv" style="grid-column:1 / -1;"><span class="vx-kv-label">Preço Oficial (01/12/2026)</span><span class="vx-kv-val">' + esc(t.priceOfficial || '—') + '</span></div>' +
              '</div>' +
              '<p class="vx-muted" style="margin:8px 0 0;font-size:0.85rem;">' + esc(t.why || '') + '</p>' +
            '</div>'
          );
        }).join('');
      }
    }

    container.innerHTML =
      '<div class="vx-stack">' +
        /* Header */
        '<section class="section-header">' +
          '<span class="vx-eyebrow">Auditoria Técnica &amp; Jurídica · Data-base 01/12/2026</span>' +
          '<h2 class="vx-title">Matriz de Ferramentas: Gratuitas vs. Pagas vs. Vetadas</h2>' +
          '<p class="vx-subtitle">Nossa stack elimina assinaturas SaaS caras de US$ 100–300/mês. Usamos <strong>software e modelos abertos comerciais</strong> e pagamos apenas por 4 itens de infraestrutura sob demanda — enquanto bloqueamos ferramentas da moda que oferecem risco jurídico ou de banimento.</p>' +
        '</section>' +

        /* Resumo superior em 3 cards */
        '<div class="grid-3">' +
          '<div class="stat-box card">' +
            '<span class="badge badge-green">100% Gratuitas Comerciais</span>' +
            '<strong style="display:block;font-size:1.7rem;margin:6px 0 2px;color:#34d399;">' + totalGratis + '</strong>' +
            '<span class="vx-muted">Softwares open source (MIT / Apache 2.0 / BSD) e Free Tiers oficiais (Cloudflare Pages, PostHog, Modal US$ 30).</span>' +
          '</div>' +
          '<div class="stat-box card">' +
            '<span class="badge badge-indigo">Únicos Itens Pagos sob Demanda</span>' +
            '<strong style="display:block;font-size:1.7rem;margin:6px 0 2px;color:#818cf8;">' + totalPago + '</strong>' +
            '<span class="vx-muted">Somente GPU por segundo (RunPod), VPS simples (~R$ 41), Cloudflare R2 (~R$ 6) e centavos de API LLM.</span>' +
          '</div>' +
          '<div class="stat-box card">' +
            '<span class="badge badge-red">Vetadas p/ Proteger o Negócio</span>' +
            '<strong style="display:block;font-size:1.7rem;margin:6px 0 2px;color:#fb7185;">' + totalVetado + '</strong>' +
            '<span class="vx-muted">Bloqueadas na raiz por licença Não Comercial (NC), AGPL restritiva, banimento de conta ou preço punitivo.</span>' +
          '</div>' +
        '</div>' +

        /* Filtros + Busca */
        '<section class="card">' +
          '<div class="vx-toolbar">' +
            '<div class="pill-tabs" role="group" aria-label="Filtrar ferramentas" style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<button type="button" class="pill-btn active" data-tool-filter="all">Todas (' + totalAll + ')</button>' +
              '<button type="button" class="pill-btn" data-tool-filter="gratis">100% Gratuitas (Open Source / Free Tier) (' + totalGratis + ')</button>' +
              '<button type="button" class="pill-btn" data-tool-filter="pago">Pagas sob Demanda (Infra/GPU) (' + totalPago + ')</button>' +
              '<button type="button" class="pill-btn" data-tool-filter="vetado">Vetadas por Segurança/Licença (' + totalVetado + ')</button>' +
            '</div>' +
            '<div class="vx-search-wrap">' +
              '<input type="search" id="vx-tools-search" class="vx-search-input" placeholder="Buscar ferramenta, módulo ou licença..." aria-label="Buscar ferramentas">' +
              '<button type="button" id="vx-tools-clear" class="vx-search-clear" title="Limpar busca" hidden>✕</button>' +
            '</div>' +
          '</div>' +

          '<div class="vx-row-between" style="margin:12px 0 10px;">' +
            '<span id="vx-tools-count" class="vx-muted" style="font-size:0.84rem;"></span>' +
            '<span class="vx-muted" style="font-size:0.8rem;">Tarifas e licenças conferidas em fontes oficiais em 01/12/2026</span>' +
          '</div>' +

          /* Tabela Desktop */
          '<div class="table-wrap vx-tools-desktop">' +
            '<table class="vx-tools-table">' +
              '<thead>' +
                '<tr>' +
                  '<th>Ferramenta</th>' +
                  '<th>Módulo</th>' +
                  '<th>Versão / Plano</th>' +
                  '<th>Licença Comercial</th>' +
                  '<th>Preço Oficial (01/12/2026)</th>' +
                  '<th>Evidência</th>' +
                  '<th>Motivo da Escolha / Veto</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody id="vx-tools-tbody"></tbody>' +
            '</table>' +
          '</div>' +

          /* Cards Mobile */
          '<div class="vx-tools-cards" id="vx-tools-cards"></div>' +
        '</section>' +

        /* Destaque Especial: Por que vetamos ferramentas da moda */
        '<section class="vx-veto-box">' +
          '<span class="badge badge-red">Decisão Executiva de Proteção</span>' +
          '<h3 class="vx-subhead" style="margin-top:8px;">Por que vetamos "ferramentas da moda" que todo mundo posta no Instagram?</h3>' +
          '<p class="vx-muted" style="margin-bottom:16px;">Muitos tutoriais virais ignoram termos de uso e licenças — o que funciona num teste caseiro, mas derruba uma empresa na hora de escalar. Veja os 4 grandes vetos da nossa auditoria:</p>' +

          '<div class="grid-2">' +
            '<div class="card" style="margin:0;background:rgba(11,16,32,0.82);border-color:rgba(244,63,94,0.28);">' +
              '<div class="vx-row-between" style="margin-bottom:6px;"><strong style="color:#fda4af;">1. flow-mcp (Vetado)</strong><span class="badge badge-red">Risco de Banimento</span></div>' +
              '<p class="vx-muted" style="margin:0;font-size:0.86rem;">Automatiza navegador logado na conta pessoal do Google tentando burlar anti-bot, não tem arquivo de licença (All Rights Reserved) e quebra em servidor nuvem. Substituído por <strong>Wan 2.2 (Apache 2.0)</strong> em GPU serverless oficial.</p>' +
            '</div>' +
            '<div class="card" style="margin:0;background:rgba(11,16,32,0.82);border-color:rgba(244,63,94,0.28);">' +
              '<div class="vx-row-between" style="margin-bottom:6px;"><strong style="color:#fda4af;">2. Remotion (Vetado)</strong><span class="badge badge-red">US$ 100+/mês ao crescer</span></div>' +
              '<p class="vx-muted" style="margin:0;font-size:0.86rem;">Parece grátis no começo, mas acima de 3 pessoas passa a cobrar US$ 0,01/render com <strong>mínimo de US$ 100/mês</strong>. Substituído pelo <strong>HyperFrames (Apache 2.0)</strong> + FFmpeg com renderização ilimitada e gratuita.</p>' +
            '</div>' +
            '<div class="card" style="margin:0;background:rgba(11,16,32,0.82);border-color:rgba(244,63,94,0.28);">' +
              '<div class="vx-row-between" style="margin-bottom:6px;"><strong style="color:#fda4af;">3. HunyuanVideo-1.5 (Vetado)</strong><span class="badge badge-red">Restrição Territorial</span></div>' +
              '<p class="vx-muted" style="margin:0;font-size:0.86rem;">Licença comunitária da Tencent proíbe uso na União Europeia, Reino Unido e Coreia do Sul e traz travas comerciais. Substituído pelo <strong>Wan 2.2 + Fun Control-Camera (Apache 2.0 global)</strong>.</p>' +
            '</div>' +
            '<div class="card" style="margin:0;background:rgba(11,16,32,0.82);border-color:rgba(244,63,94,0.28);">' +
              '<div class="vx-row-between" style="margin-bottom:6px;"><strong style="color:#fda4af;">4. XTTS-v2, F5-TTS, Fish Speech e pyiqa</strong><span class="badge badge-red">Licenças Não Comerciais</span></div>' +
              '<p class="vx-muted" style="margin:0;font-size:0.86rem;">Seus pesos carregam licenças estritamente <strong>Non-Commercial (CPML / CC-BY-NC / PolyForm-NC)</strong>, proibindo uso comercial. Substituídos por <strong>Qwen3-TTS, Kokoro-82M</strong> e <strong>DINOv2 + LPIPS + SSIM</strong> (100% livres comercialmente).</p>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';

    /* Bind de filtros e busca */
    var filterBtns = container.querySelectorAll('[data-tool-filter]');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-tool-filter');
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        renderResultsOnly();
      });
    });

    var searchInput = container.querySelector('#vx-tools-search');
    var clearBtn = container.querySelector('#vx-tools-clear');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchTerm = searchInput.value || '';
        if (clearBtn) clearBtn.hidden = !searchTerm;
        renderResultsOnly();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        searchTerm = '';
        if (searchInput) { searchInput.value = ''; searchInput.focus(); }
        clearBtn.hidden = true;
        renderResultsOnly();
      });
    }

    renderResultsOnly();
  };

  /* =========================================================================
   * 4. renderScaleView(container) — Aba 6. Escala & Lucro (+ Slot Calculadora)
   * ========================================================================= */

  window.FabricaMVP.renderScaleView = function renderScaleView(container) {
    ensureStyles();
    if (!container) return;

    var data = getData();
    var rawStages = Array.isArray(data.scaleStages) && data.scaleStages.length ? data.scaleStages : FALLBACK_STAGES;
    var stages = rawStages.map(function (st, idx) {
      return {
        stage: st.stage || (idx + 1),
        title: st.title || ('Estágio ' + (idx + 1)),
        subtitle: st.subtitle || '',
        volume: st.volume || '—',
        clients: st.clients || '—',
        estimatedInfraBrl: st.estimatedInfraBrl || 'Sob demanda',
        revenuePotentialNote: st.revenuePotentialNote || '',
        unlocks: Array.isArray(st.unlocks) ? st.unlocks : [],
        techHighlights: Array.isArray(st.techHighlights) ? st.techHighlights : []
      };
    });

    var selectedStageIdx = 0;

    function renderStageDetailHtml(st) {
      return (
        '<div class="vx-row-between" style="margin-bottom:12px;">' +
          '<div>' +
            '<span class="badge badge-green">Estágio ' + esc(st.stage) + ' de ' + stages.length + '</span>' +
            '<h3 style="margin:8px 0 4px;font-size:1.25rem;color:#f8fafc;">' + esc(st.title) + '</h3>' +
            (st.subtitle ? '<p class="vx-muted" style="margin:0;font-size:0.88rem;">' + esc(st.subtitle) + '</p>' : '') +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-sm" id="vx-scroll-calc">Simular este cenário na Calculadora ↓</button>' +
        '</div>' +

        '<div class="grid-3" style="margin-bottom:14px;">' +
          '<div class="vx-kv">' +
            '<span class="vx-kv-label">Volume de Produção</span>' +
            '<span class="vx-kv-val" style="color:#6ee7b7;">' + esc(st.volume) + '</span>' +
          '</div>' +
          '<div class="vx-kv">' +
            '<span class="vx-kv-label">Base de Clientes / Marcas</span>' +
            '<span class="vx-kv-val">' + esc(st.clients) + '</span>' +
          '</div>' +
          '<div class="vx-kv">' +
            '<span class="vx-kv-label">Infra + GPU Estimada</span>' +
            '<span class="vx-kv-val" style="color:#c7d2fe;">' + esc(st.estimatedInfraBrl) + '</span>' +
          '</div>' +
        '</div>' +

        (st.revenuePotentialNote ? (
          '<div style="padding:12px 14px;border-radius:10px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);color:#a7f3d0;font-size:0.9rem;margin-bottom:14px;">' +
            '<strong>Destravamento Financeiro:</strong> ' + esc(st.revenuePotentialNote) +
          '</div>'
        ) : '') +

        '<strong style="display:block;color:#f8fafc;font-size:0.9rem;margin-bottom:6px;">Marcos Técnicos &amp; Operacionais Destravados:</strong>' +
        '<ul class="vx-bullets" style="margin-top:0;">' +
          st.unlocks.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') +
        '</ul>' +
        (st.techHighlights.length ? (
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">' +
            st.techHighlights.map(function (h) { return '<span class="badge badge-indigo">✓ ' + esc(h) + '</span>'; }).join('') +
          '</div>'
        ) : '')
      );
    }

    container.innerHTML =
      '<div class="vx-stack">' +
        /* Header */
        '<section class="section-header">' +
          '<span class="vx-eyebrow">Crescimento Sustentável · Margem Alta desde o Dia 1</span>' +
          '<h2 class="vx-title">Como Escalaremos de 10 para 100+ Vídeos/Dia sem Explodir Custos</h2>' +
          '<p class="vx-subtitle">Clique nos 4 estágios abaixo para explorar a evolução de volume, infraestrutura e destravamento de receita — e simule ao vivo o faturamento e a margem líquida na calculadora logo abaixo.</p>' +
        '</section>' +

        /* Roadmap Interativo de 4 Estágios */
        '<section class="card">' +
          '<div class="vx-row-between" style="margin-bottom:14px;">' +
            '<div>' +
              '<span class="badge badge-indigo">Roadmap Interativo · 4 Estágios</span>' +
              '<h3 class="vx-subhead" style="margin-top:8px;">Trajetória da Fábrica de Vídeos</h3>' +
            '</div>' +
            '<span class="vx-muted" style="font-size:0.84rem;">Clique em qualquer estágio para expandir</span>' +
          '</div>' +

          '<div class="vx-stage-tabs" id="vx-stage-tabs">' +
            stages.map(function (st, idx) {
              var active = idx === selectedStageIdx ? ' is-active' : '';
              return (
                '<button type="button" class="vx-stage-btn' + active + '" data-stage-idx="' + idx + '">' +
                  '<div class="vx-row-between">' +
                    '<span class="badge ' + (idx === selectedStageIdx ? 'badge-green' : 'badge-indigo') + '">Estágio ' + esc(st.stage) + '</span>' +
                  '</div>' +
                  '<strong style="color:#f8fafc;font-size:0.95rem;margin-top:4px;line-height:1.3;">' + esc(st.title.replace(/^Estágio\s+\d+\s*[—:-]\s*/i, '')) + '</strong>' +
                  '<span style="color:#6ee7b7;font-size:0.82rem;font-weight:600;">' + esc(st.volume) + '</span>' +
                  '<span class="vx-muted" style="font-size:0.78rem;">Infra: ' + esc(st.estimatedInfraBrl) + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>' +

          '<div class="vx-stage-detail" id="vx-stage-detail" style="margin-top:16px;">' +
            renderStageDetailHtml(stages[selectedStageIdx]) +
          '</div>' +
        '</section>' +

        /* Diferenciais técnicos que impedem os custos de explodir */
        '<section class="card">' +
          '<span class="badge badge-green">Engenharia de Margem</span>' +
          '<h3 class="vx-subhead" style="margin-top:8px;">5 Diferenciais Técnicos que Permitem Escalar sem Explodir Custos</h3>' +
          '<p class="vx-muted" style="margin-bottom:14px;">Diferente de agências tradicionais (que precisam contratar editores a cada novo cliente) ou stacks baseadas em SaaS por crédito, nosso custo marginal cresce muito mais devagar que a receita:</p>' +

          '<div class="vx-diff-grid">' +
            '<div class="vx-guard-card">' +
              '<span class="badge badge-indigo" style="width:fit-content;">1. Workers Docker Stateless</span>' +
              '<strong style="color:#f8fafc;font-size:0.95rem;">Escala Horizontal sob Demanda</strong>' +
              '<p class="vx-muted" style="margin:0;font-size:0.84rem;">Se amanhã precisarmos renderizar 50 vídeos em 1 hora, o RunPod sobe múltiplos workers em paralelo e desliga tudo ao terminar.</p>' +
            '</div>' +
            '<div class="vx-guard-card">' +
              '<span class="badge badge-indigo" style="width:fit-content;">2. Plugue Trocável</span>' +
              '<strong style="color:#f8fafc;font-size:0.95rem;">providers.yaml sem Lock-in</strong>' +
              '<p class="vx-muted" style="margin:0;font-size:0.84rem;">Cada geração nova de modelos open source fica mais rápida e barata. Capturamos esse ganho em minutos trocando apenas 1 linha de configuração.</p>' +
            '</div>' +
            '<div class="vx-guard-card">' +
              '<span class="badge badge-green" style="width:fit-content;">3. Astro + Cloudflare Pages</span>' +
              '<strong style="color:#f8fafc;font-size:0.95rem;">100 Sites SEO por R$ 0/mês</strong>' +
              '<p class="vx-muted" style="margin:0;font-size:0.84rem;">Cada mensalidade SEO vendida a corretores (R$ 297–R$ 597/mês) tem custo de hospedagem literalmente zero — margem recorrente quase pura.</p>' +
            '</div>' +
            '<div class="vx-guard-card">' +
              '<span class="badge badge-green" style="width:fit-content;">4. Cloudflare R2</span>' +
              '<strong style="color:#f8fafc;font-size:0.95rem;">Egress (Download) R$ 0 Ilimitado</strong>' +
              '<p class="vx-muted" style="margin:0;font-size:0.84rem;">Enquanto o AWS S3 cobra ~US$ 0,09 por GB trafegado, o R2 permite movimentar milhares de vídeos entre GPU, VPS e clientes sem taxa surpresa.</p>' +
            '</div>' +
            '<div class="vx-guard-card">' +
              '<span class="badge badge-amber" style="width:fit-content;">5. Lotes em Ondas + Híbrido</span>' +
              '<strong style="color:#f8fafc;font-size:0.95rem;">Menos Cold Start, Mais Margem</strong>' +
              '<p class="vx-muted" style="margin:0;font-size:0.84rem;">Agrupar jobs por modelo dilui o cold start e combinar clipes I2V com Ken Burns em CPU corta em mais de 50% o gasto de GPU em imóveis.</p>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* Slot obrigatório para a Calculadora Financeira (montada por app.js via renderCalculator) */
        '<section>' +
          '<div class="vx-calc-header">' +
            '<div class="vx-row-between">' +
              '<div>' +
                '<span class="badge badge-green">Simulador Financeiro Editável</span>' +
                '<h3 class="vx-subhead" style="margin-top:8px;">Calculadora de Faturamento, Recorrência (MRR) &amp; Margem Líquida</h3>' +
                '<p class="vx-muted" style="margin:0;">Ajuste os clientes por pacote e o volume das nossas redes próprias para testar o retorno financeiro da sociedade em tempo real.</p>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="vx-calc-shell">' +
            '<div id="scale-calculator-slot"></div>' +
          '</div>' +
        '</section>' +
      '</div>';

    function updateStageUI() {
      var tabs = container.querySelectorAll('[data-stage-idx]');
      tabs.forEach(function (btn) {
        var idx = parseInt(btn.getAttribute('data-stage-idx'), 10);
        var isActive = idx === selectedStageIdx;
        btn.classList.toggle('is-active', isActive);
        var badge = btn.querySelector('.badge');
        if (badge) {
          badge.className = 'badge ' + (isActive ? 'badge-green' : 'badge-indigo');
        }
      });

      var detailEl = container.querySelector('#vx-stage-detail');
      if (detailEl) {
        detailEl.innerHTML = renderStageDetailHtml(stages[selectedStageIdx]);
        var scrollBtn = detailEl.querySelector('#vx-scroll-calc');
        if (scrollBtn) {
          scrollBtn.addEventListener('click', function () {
            var slot = container.querySelector('#scale-calculator-slot');
            if (slot && typeof slot.scrollIntoView === 'function') {
              slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        }
      }
    }

    container.querySelectorAll('[data-stage-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedStageIdx = parseInt(btn.getAttribute('data-stage-idx'), 10);
        updateStageUI();
      });
    });

    var initialScrollBtn = container.querySelector('#vx-scroll-calc');
    if (initialScrollBtn) {
      initialScrollBtn.addEventListener('click', function () {
        var slot = container.querySelector('#scale-calculator-slot');
        if (slot && typeof slot.scrollIntoView === 'function') {
          slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  };
})();
