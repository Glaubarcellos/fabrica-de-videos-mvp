/* ============================================================================
 * Fábrica de Vídeos — Dados Oficiais da Fase 0 & Contrato Global do MVP
 * Referência oficial: 01/12/2026 (docs/estudo.md, licencas.md, custos.md, arquitetura.md)
 * Compatível com <script src="js/data.js"></script> (https:// e file://)
 * ============================================================================ */

window.FabricaMVP = window.FabricaMVP || {};

window.FabricaMVP.DATA = {
  /* --------------------------------------------------------------------------
   * 1. METADADOS E PARÂMETROS OFICIAIS (01/12/2026)
   * -------------------------------------------------------------------------- */
  meta: {
    projectName: "Fábrica de Vídeos",
    partnerBrand: "Habitese",
    updatedAt: "01/12/2026",
    exchangeRateUsdBrl: 5.58,
    exchangeRateEurBrl: 6.00,
    gpuMonthlyBudgetBrl: 500,
    gpuMonthlyBudgetUsd: 89.60,
    actionCapBrl: 25,
    targetDailyVideos: 10,
    targetMonthlyVideos: 300,
    circuitBreakerAlertPct: 80,
    circuitBreakerStopPct: 95,
    fixedInfraBrl: {
      vps: 41.00,
      r2: 6.00,
      llm: 10.00,
      gpuVolume: 59.00,
      seoHosting: 0.00
    },
    rigorNotice:
      "Tarifas, licenças e versões foram confirmadas em páginas oficiais em 01/12/2026. Tempos de GPU, custos por vídeo e receitas na calculadora são projeções editáveis (medição real na Fase 1)."
  },

  /* --------------------------------------------------------------------------
   * 2. PACOTES COMERCIAIS VENDÁVEIS (IMOBILIÁRIAS E CORRETORES)
   * -------------------------------------------------------------------------- */
  packages: [
    {
      id: "essencial",
      shortName: "Essencial",
      name: "Pacote Essencial — Vídeo Tour",
      badge: "Entrada Rápida",
      highlight: false,
      suggestedPriceBrl: 350,
      monthlyFeeBrl: 0,
      estimatedGpuCostBrl: 0.90,
      whenMoneyEnters: "Na entrega (por imóvel ou pacote de 5–10 imóveis)",
      targetClient:
        "Corretores autônomos e imobiliárias que querem dar movimento profissional às fotos do estoque sem diária de filmagem.",
      summary:
        "Transforma fotos reais do imóvel em vídeo tour vertical e horizontal com narração PT-BR, trilha, legendas e Quality Gate anti-alucinação.",
      modules: ["M6", "M3", "M2", "M5"],
      deliverables: [
        "Roteiro comercial focado em diferenciais do imóvel e CTA para WhatsApp (M6)",
        "Locução em português do Brasil com voz natural de alta clareza (M3)",
        "Vídeo Tour híbrido com movimento realista de câmera + Quality Gate DINOv2/LPIPS/SSIM que impede inventar móveis ou paredes (M2)",
        "Entrega em dois formatos prontos: 9:16 (Reels/TikTok/Shorts) e 16:9 (YouTube/Portais) com identidade da imobiliária (M5)",
        "Kit pronto para envio no WhatsApp do corretor após aprovação humana"
      ]
    },
    {
      id: "pro",
      shortName: "Pro",
      name: "Pacote Pro — Tour + Avatar + Site SEO",
      badge: "Mais Vendido",
      highlight: true,
      suggestedPriceBrl: 1200,
      monthlyFeeBrl: 297,
      estimatedGpuCostBrl: 2.20,
      whenMoneyEnters: "Na entrega + mensalidade recorrente do site SEO",
      targetClient:
        "Imobiliárias e corretores de médio e alto padrão que querem presença constante em vídeo e página própria ranqueando no Google.",
      summary:
        "Combina o Vídeo Tour fiel ao imóvel com apresentador em Avatar autorizado e uma página SEO ultra-rápida hospedada a custo zero no Cloudflare Pages.",
      modules: ["M6", "M3", "M2", "M1", "M5", "M9"],
      deliverables: [
        "Tudo do Pacote Essencial (roteiro, voz PT-BR, tour fiel com Quality Gate e exportação 9:16 + 16:9)",
        "Avatar apresentador autorizado (tela cheia ou Picture-in-Picture) com consentimento formal registrado em banco (M1)",
        "Landing page / Site SEO exclusivo do imóvel em Astro + Cloudflare Pages (hospedagem R$ 0/mês, Core Web Vitals no verde e Schema RealEstateListing) (M9)",
        "Botão de WhatsApp pré-preenchido com dados do imóvel e rastreamento de cliques via PostHog Cloud Free (M9)",
        "Atualização recorrente de imóveis e manutenção mensal gerando receita previsível (MRR)"
      ]
    },
    {
      id: "completo",
      shortName: "Completo",
      name: "Pacote Completo — Máquina de Leads",
      badge: "Recorrência Máxima",
      highlight: false,
      suggestedPriceBrl: 1800,
      monthlyFeeBrl: 597,
      estimatedGpuCostBrl: 2.50,
      whenMoneyEnters: "Na entrega + mensalidade (site + redes + gestão de anúncios)",
      targetClient:
        "Imobiliárias, incorporadoras e operações que querem vídeo, site SEO, distribuição oficial nas redes e campanhas em rascunho prontas para captar leads.",
      summary:
        "Operação ponta a ponta: produção de vídeo tour + avatar, página SEO, publicação oficial com selo de IA, placar de 48h e campanhas prontas em modo PAUSED no Meta e Google Ads.",
      modules: ["M6", "M3", "M2", "M1", "M5", "M9", "M8", "ADS"],
      deliverables: [
        "Tudo do Pacote Pro (Vídeo Tour com Quality Gate + Avatar autorizado + Site SEO ultra-rápido)",
        "Adaptação nativa de legendas, ganchos e hashtags para Instagram Reels, TikTok e YouTube Shorts (M6)",
        "Publicação via APIs oficiais com selo obrigatório de IA após aprovação humana em 1 clique (M8)",
        "Placar automático de 48 horas identificando os vídeos campeões para repostagem e impulso inteligente (M8)",
        "Campanhas de Meta Ads (categoria HOUSING, status PAUSED) e Google Ads (política Housing, status PAUSED) prontas para revisão humana sem gastar 1 centavo antes do aceite (ADS)"
      ]
    }
  ],

  /* --------------------------------------------------------------------------
   * 3. MAPA DOS 11 AGENTES / MÓDULOS (M1–M10 + ADS)
   * -------------------------------------------------------------------------- */
  agents: [
    {
      id: "M1",
      code: "M1",
      name: "Avatar Falante",
      shortRole: "Apresentador em vídeo a partir de foto ou clipe gravado + áudio PT-BR",
      layer: "gpu",
      layerLabel: "GPU Serverless (RunPod)",
      modelOrTool: "LongCat-Video-Avatar 1.6 (primário) · InfiniteTalk · EchoMimicV3 · MuseTalk 1.5",
      license: "MIT / Apache 2.0 (comercial livre)",
      costType: "hibrido",
      costSummary: "Software R$ 0 · GPU sob demanda (estimativa ~R$ 1,33/vídeo denso em L40S; medir Fase 1)",
      inputs: [
        "Foto ou vídeo-base de apresentador com consent_id ativo",
        "Áudio PT-BR gerado pelo M3",
        "Enquadramento desejado (9:16, 16:9 ou overlay PiP)"
      ],
      outputs: [
        "Clipe MP4 do apresentador com sincronia labial natural (15s a 10+ min)",
        "Métricas reais de gpu_seconds, cold_start_seconds e cost_usd no R2/PostgreSQL"
      ],
      complianceRule:
        "Obrigatório consent_id válido no PostgreSQL (revoked_at IS NULL) antes de enfileirar. Proibido usar LivePortrait/InsightFace (NC), SkyReels ou OmniHuman.",
      description:
        "Gera o corretor ou apresentador falando diretamente para a câmera em português natural, tanto em tela cheia quanto em bolha/janela sobre o tour do imóvel, rodando apenas pelos segundos necessários em GPU serverless.",
      detailBullets: [
        "LongCat-Video-Avatar 1.6 (MIT, lançado 15/11/2026): suporta vídeos acima de 10 min, 9:16 e 16:9, destilado em 8 passos + INT8.",
        "InfiniteTalk (Apache 2.0) atua como fallback maduro de duração ilimitada; EchoMimicV3 (1.3B, Apache 2.0) é a opção leve de menor custo.",
        "MuseTalk 1.5 (MIT, auditar deps de face-parsing no Docker) faz lip-sync ultrarrápido sobre apresentador já gravado em estúdio.",
        "Trocável em minutos via config/providers.yaml usando o contrato JSON único."
      ]
    },
    {
      id: "M2",
      code: "M2",
      name: "Foto→Vídeo Imóveis + Quality Gate",
      shortRole: "Dá movimento realista às fotos do imóvel sem inventar móveis ou paredes",
      layer: "gpu",
      layerLabel: "GPU Serverless (RunPod) + QA CPU",
      modelOrTool: "Wan 2.2 I2V + Fun Camera / InP · Quality Gate DINOv2 + LPIPS + SSIM · Fallback FFmpeg",
      license: "Apache 2.0 / BSD-2 / BSD-3 (comercial livre)",
      costType: "hibrido",
      costSummary: "Software R$ 0 · Híbrido GPU (~R$ 0,31–R$ 0,89/tour de 30s; medir Fase 1)",
      inputs: [
        "Fotos reais de alta resolução do imóvel (sala, varanda, cozinha, suíte, fachada)",
        "Direção de câmera controlada (dolly-in lento, pan suave, primeiro-último frame)",
        "Prompt negativo anti-deformação (sem objetos extras ou distorção arquitetônica)"
      ],
      outputs: [
        "Clipes curtos de 3–5s fiéis ao ambiente real",
        "Relatório automático de scores DINOv2, LPIPS e SSIM por cena",
        "Fallback determinístico FFmpeg (Ken Burns) quando a cena exigir 100% de precisão geométrica"
      ],
      complianceRule:
        "Quality Gate obrigatório (DINOv2 + LPIPS + SSIM) contra alucinação em imóveis: reprova e refaz com menor movimento (máx. 1 retry) ou aplica Ken Burns determinístico. Vetados pyiqa (PolyForm-NC), HunyuanVideo-1.5 (restrição territorial) e flow-mcp.",
      description:
        "Especializado no desafio crítico da Habitese: transformar fotos estáticas de imóveis em tomadas cinematográficas preservando exatamente paredes, janelas, móveis e acabamentos reais.",
      detailBullets: [
        "Wan 2.2 I2V + Wan2.2-Fun-A14B-Control-Camera / InP (Apache 2.0): controle explícito de pan/zoom/tilt e transição primeiro-último frame.",
        "Quality Gate anti-alucinação 100% comercialmente livre: DINOv2 (Apache 2.0) valida integridade do cômodo, LPIPS (BSD-2) detecta derretimento de texturas e SSIM (BSD-3/OpenCV) protege linhas retas.",
        "Estratégia híbrida reduz em mais de 50% o gasto de GPU ao combinar 2–3 cenas I2V curtas com fotos de fachada/planta em Ken Burns via FFmpeg na VPS (custo GPU zero).",
        "LTX-2.5 (LTX-2.x Community License) fica como alternativa condicional na Fase 1 apenas para faturamento anual abaixo de US$ 10M."
      ]
    },
    {
      id: "M3",
      code: "M3",
      name: "Voz PT-BR & Clonagem Autorizada",
      shortRole: "Narração natural em português do Brasil em CPU grátis ou clonagem sob consentimento",
      layer: "gpu",
      layerLabel: "Modal Starter (Crédito Grátis) / VPS CPU",
      modelOrTool: "Qwen3-TTS · Chatterbox Multilingual V3 (pt-br) · Kokoro-82M (CPU)",
      license: "Apache 2.0 / MIT (comercial livre)",
      costType: "gratuito",
      costSummary: "R$ 0 em CPU (Kokoro) ou abatido nos US$ 30/mês grátis do Modal Starter (Qwen3/Chatterbox)",
      inputs: [
        "Roteiro PT-BR aprovado pelo M6",
        "Áudio de referência de 3s+ com consent_id válido (para voz clonada) ou ID de voz padrão (pf_dora / pm_alex)"
      ],
      outputs: [
        "Trilha de áudio WAV/MP3 limpa e normalizada em PT-BR",
        "Metadados de duração exata para sincronizar cenas no M5 e avatar no M1"
      ],
      complianceRule:
        "Clonagem de voz humana exige consent_id ativo no banco. Vetados definitivamente XTTS-v2 (CPML NC), F5-TTS pesos oficiais (CC-BY-NC-4.0) e Fish Speech pesos oficiais (NC).",
      description:
        "Entrega narrações fluidas em português do Brasil sem pagar assinatura por caractere, dividindo a carga entre voz padrão direto na VPS e clonagem autorizada nos créditos gratuitos do Modal.",
      detailBullets: [
        "Qwen3-TTS (0.6B/1.7B, Apache 2.0, lançado 22/01/2026): português nativo + clonagem zero-shot com 3s de amostra.",
        "Chatterbox Multilingual V3 + pack pt-br (MIT, jun/2026): alternativa PT-BR para teste cego AB na Fase 1 (versões congeladas no Dockerfile).",
        "Kokoro-82M (Apache 2.0): roda em CPU direto na VPS a custo R$ 0 de GPU com vozes nativas PT-BR (pf_dora, pm_alex)."
      ]
    },
    {
      id: "M4",
      code: "M4",
      name: "Transcrição & Cortes 9:16",
      shortRole: "Transforma vídeos longos em cortes verticais legendados com enquadramento facial limpo",
      layer: "vps",
      layerLabel: "VPS CPU + Modal (WhisperX)",
      modelOrTool: "whisper.cpp (v1.9.6) · WhisperX (v3.8.6) · MediaPipe / OpenCV YuNet · FFmpeg",
      license: "MIT / BSD-4 / Apache 2.0 (sem AGPL)",
      costType: "hibrido",
      costSummary: "Software R$ 0 · Triagem e crop em CPU na VPS; alinhamento fino ~R$ 0,02–R$ 0,04/corte (ou $0 no Modal)",
      inputs: [
        "Vídeo longo original com rights_verified = TRUE e source_origin registrado",
        "Critérios de gancho e duração (30–60s)"
      ],
      outputs: [
        "Transcrição com timestamps palavra por palavra em PT-BR",
        "Clipes verticais 9:16 com rosto centralizado suavemente e pausas removidas"
      ],
      complianceRule:
        "Bloqueia qualquer vídeo sem rights_verified = TRUE no PostgreSQL. Vetados Ultralytics YOLOv8 (AGPL-3.0) e ClipsAI (abandonado desde jan/2024).",
      description:
        "Módulo que multiplica o conteúdo das redes próprias (podcasts, visitas gravadas, reviews TikTok Shop) em cortes virais prontos sem depender de bibliotecas AGPL.",
      detailBullets: [
        "Triagem inicial via whisper.cpp (MIT) em CPU na VPS economiza GPU; apenas os trechos escolhidos passam pelo WhisperX (BSD-4) para legenda palavra por palavra.",
        "Auto-reframe 9:16 próprio com Google MediaPipe (Apache 2.0) ou OpenCV YuNet (MIT) + FFmpeg, eliminando o risco jurídico do YOLOv8 AGPL descoberto no OpenShorts."
      ]
    },
    {
      id: "M5",
      code: "M5",
      name: "Montagem, Templates & Exportação",
      shortRole: "Monta o vídeo final 9:16 e 16:9 com legendas, tarjas, trilha e identidade da marca",
      layer: "vps",
      layerLabel: "VPS Plano de Controle (CPU)",
      modelOrTool: "FFmpeg + HyperFrames v0.10.1 (HTML/CSS/GSAP → MP4)",
      license: "Apache 2.0 (HyperFrames) · LGPL/GPL interno (FFmpeg)",
      costType: "gratuito",
      costSummary: "R$ 0 por render (ilimitado na própria VPS; substitui Remotion que cobraria US$ 100+/mês)",
      inputs: [
        "Clipes validados do M2, avatar do M1 (opcional), áudio do M3 e legendas sincronizadas",
        "Identidade visual da marca (logo, cores, safe-areas, tarja de preço e CTA)"
      ],
      outputs: [
        "Vídeo final 9:16 (Reels, TikTok, Shorts) e 16:9 (YouTube, Site SEO)",
        "Capa / thumbnail automática otimizada para clique"
      ],
      complianceRule:
        "Execução server-side interna na VPS (concorrência limitada a 1–2 renders para proteger 8 GB RAM). Remotion descartado por cobrar US$ 0,01/render (mín. US$ 100/mês) acima de 3 pessoas.",
      description:
        "Linha de montagem programática que padroniza cada vídeo com cara de agência premium: transições suaves, legendas dinâmicas, tarja de preço/bairro e overlay do avatar.",
      detailBullets: [
        "HyperFrames v0.10.1 (lançado 30/11/2026, Apache 2.0): permite templates ricos em HTML/CSS/GSAP/Three.js sem limite de equipe ou taxa por render.",
        "FFmpeg atua na composição rápida, mixagem de áudio, cortes determinísticos e fallback de templates leves caso o pico de RAM exija folga."
      ]
    },
    {
      id: "M6",
      code: "M6",
      name: "Roteiro, Copy & Seleção de Ganchos",
      shortRole: "Escreve roteiros PT-BR, legendas por rede, textos de SEO e copies de anúncios",
      layer: "cloud",
      layerLabel: "APIs Comerciais de LLM (ZDR)",
      modelOrTool: "OpenRouter (Zero Data Retention) · Groq (gpt-oss-20b/120b) · DeepSeek-Flash · Qwen Flash · Gemini Paid",
      license: "Termos Comerciais de API (sem treino de dados)",
      costType: "pago",
      costSummary: "~R$ 2 a R$ 10/mês para 300–500 vídeos (Groq a partir de US$ 0,075/1M tokens input)",
      inputs: [
        "Ficha do imóvel (metragem, suítes, bairro, preço, diferenciais) ou transcrição do M4",
        "Tom de voz da marca e regras de plataforma (Instagram, TikTok, YouTube, Meta/Google Ads)"
      ],
      outputs: [
        "Roteiro narrado com gancho de 3s, corpo objetivo e CTA para WhatsApp",
        "3 variações de legenda + hashtags adaptadas por rede e sugestão de capa",
        "Headlines e descrições prontas para SEO e rascunhos de anúncios"
      ],
      complianceRule:
        "Uso exclusivo de APIs comerciais sem retenção/treino (Groq ou OpenRouter com filtro Zero Data Retention). Gemini Free Tier é estritamente proibido (treina modelos com revisão humana).",
      description:
        "Cérebro editorial da fábrica: custa centavos por centena de vídeos e evita o desperdício de manter um modelo de texto pesado ocupando GPU própria.",
      detailBullets: [
        "Groq (gpt-oss-20b/120b) não usa dados para treino nem no plano gratuito e oferece 50% de desconto em modo Batch.",
        "OpenRouter atua como roteador com fallback automático entre modelos e filtro Zero Data Retention ativado.",
        "Gera prompts técnicos controlados de câmera para o M2 evitando pedidos que induzam alucinação."
      ]
    },
    {
      id: "M7",
      code: "M7",
      name: "Orquestração, Fila & Disjuntor Financeiro",
      shortRole: "Coordena lotes diários, garante idempotência e trava o orçamento em R$ 500/mês",
      layer: "vps",
      layerLabel: "VPS Plano de Controle (24/7)",
      modelOrTool: "FastAPI + PostgreSQL 16+ (SKIP LOCKED / Procrastinate) + config/providers.yaml",
      license: "MIT / PostgreSQL License",
      costType: "gratuito",
      costSummary: "Software R$ 0 · Roda na VPS única (~R$ 41/mês) sem precisar de Redis ou Celery",
      inputs: [
        "Pedidos individuais (/novo-video) ou lotes diários (/lote)",
        "Respostas padronizadas WorkerJobResponse com métricas reais dos workers GPU"
      ],
      outputs: [
        "Disparo em ondas otimizadas (dilui cold start) com idempotency_key em 2 camadas",
        "Fechamento real de custos na tabela cost_ledger (/custos) e alertas automáticos"
      ],
      complianceRule:
        "Trava por ação sugerida de R$ 25,00 (para e pergunta antes de passar), alerta em 80% (R$ 400) e pausa automática em 95% (R$ 475) do teto de R$ 500/mês. Máximo de 1 retry transitório.",
      description:
        "A espinha dorsal da fábrica: elimina infraestrutura desnecessária no MVP (zero Redis), impede cobranças duplicadas em retries e desacopla os modelos de IA via arquivo declarativo.",
      detailBullets: [
        "PostgreSQL 16+ com SKIP LOCKED (via Procrastinate MIT) garante zero perda de jobs em reboot e backup único.",
        "Contrato JSON único entre VPS e GPU permite trocar RunPod/Modal ou qualquer modelo em minutos só editando config/providers.yaml.",
        "Idempotência em 2 camadas (PostgreSQL UNIQUE + checagem de manifest.json no R2) retorna gpu_seconds: 0 se o clipe já existe."
      ]
    },
    {
      id: "M8",
      code: "M8",
      name: "Distribuição Oficial & Placar de 48h",
      shortRole: "Publica via APIs oficiais com selo de IA e mede os vídeos vencedores em 48 horas",
      layer: "cloud",
      layerLabel: "FastAPI → APIs Oficiais das Redes",
      modelOrTool: "Instagram Graph API · TikTok Content Posting/Display API · YouTube Data API v3",
      license: "Termos Oficiais de Plataforma (APIs gratuitas)",
      costType: "gratuito",
      costSummary: "R$ 0 de licença de API · Substitui Postiz (economiza 4–8 GB RAM e elimina AGPL-3.0)",
      inputs: [
        "Vídeo aprovado por humano (approved_at IS NOT NULL)",
        "Legenda nativa por rede, melhor janela de horário e flag obrigatória de conteúdo sintético"
      ],
      outputs: [
        "Publicação oficial (ou rascunho MEDIA_UPLOAD no TikTok enquanto auditoria do app tramita)",
        "Placar automático de +48h (views, retenção, salvamentos, cliques) indicando o campeão para repostagem"
      ],
      complianceRule:
        "Selo obrigatório de IA em todas as plataformas: Instagram is_ai_generated=true (no container de criação), TikTok is_aigc: true (com auditoria oficial do app) e YouTube containsSyntheticMedia: true. Zero publicação sem aprovação humana.",
      description:
        "Integra diretamente as 3 redes principais dentro do FastAPI, sem o peso de Temporal/Redis do Postiz e com controle cirúrgico sobre transparência de IA e ciclo de 48 horas.",
      detailBullets: [
        "Instagram Graph API exige is_ai_generated=true já na criação do container (não pode ser adicionado depois).",
        "TikTok Content Posting API exige is_aigc: true; iniciamos auditoria do app já na Fase 1 usando modo rascunho MEDIA_UPLOAD nesse intervalo.",
        "YouTube Data API v3 recebe status.containsSyntheticMedia: true na chamada videos.insert.",
        "Após 48h, coleta métricas automaticamente e sugere repostar o campeão com nova legenda + criar rascunho de anúncio."
      ]
    },
    {
      id: "M9",
      code: "M9",
      name: "Sites SEO Ultra-Rápidos",
      shortRole: "Gera páginas de imóveis e portfólios que carregam instantaneamente a custo zero",
      layer: "cloud",
      layerLabel: "Astro + Cloudflare Pages",
      modelOrTool: "Astro (SSG) + Cloudflare Pages + PostHog Cloud Free",
      license: "MIT (Astro e núcleo PostHog) · Free Tier Cloudflare",
      costType: "gratuito",
      costSummary: "R$ 0/mês de hospedagem (banda ilimitada, 500 builds/mês, 100 domínios SSL e 1M eventos PostHog)",
      inputs: [
        "Dados estruturados do imóvel no PostgreSQL",
        "Vídeo Tour 16:9/9:16 do M5 hospedado no Cloudflare R2 (egress $0)",
        "Copy otimizada para Google e número de WhatsApp do corretor"
      ],
      outputs: [
        "Página HTML estática com 0 KB de JS padrão e Schema.org RealEstateListing",
        "Sitemap automático, Open Graph pronto para compartilhamento no WhatsApp e funil de cliques no PostHog"
      ],
      complianceRule:
        "Usa PostHog Cloud Free (evita 16 GB de RAM do self-hosted) e hospedagem estática sem servidor Node pago. Cada domínio de cliente recebe SSL automático.",
      description:
        "Transforma cada vídeo entregue em um ativo permanente de busca no Google — e é o motor que destrava a mensalidade recorrente (R$ 297 a R$ 597/mês) com custo marginal de hospedagem igual a zero.",
      detailBullets: [
        "Astro gera páginas estáticas ultrarrápidas com Core Web Vitals no verde.",
        "Cloudflare Pages suporta até 100 domínios customizados com SSL gratuito e tráfego ilimitado.",
        "O vídeo embutido é servido direto do Cloudflare R2 com egress $0,00."
      ]
    },
    {
      id: "M10",
      code: "M10",
      name: "Painel Executivo & Aprovação Humana",
      shortRole: "Interface limpa para o Marcos operar 10 vídeos/dia em ~30 minutos sem tocar em terminal",
      layer: "vps",
      layerLabel: "VPS Estático + Caddy HTTPS",
      modelOrTool: "React + Vite estático (ou Jinja2 + HTMX) + Caddy + Cloudflare R2",
      license: "MIT / BSD-2 / Apache 2.0",
      costType: "gratuito",
      costSummary: "R$ 0 em software · Zero servidor Node SSR consumindo RAM na VPS",
      inputs: [
        "Planilha/formulário de novos imóveis e pautas do dia",
        "Prévias de vídeos, scores do Quality Gate, links SEO e métricas de custo em tempo real"
      ],
      outputs: [
        "Aprovação humana registrada (approved_by, approved_at) liberando M8 e ADS",
        "Dashboard financeiro (/custos) acompanhando o saldo do teto de R$ 500/mês"
      ],
      complianceRule:
        "HTTPS automático via Caddy (obrigatório para OAuth/webhooks). Segredos nunca expostos no front-end — ficam apenas em .env fora do Git no servidor.",
      description:
        "A cabine de comando da fábrica: concentra pedidos, revisão visual dos vídeos, gestão de termos de consentimento (consents) e botão final de aprovação humana.",
      detailBullets: [
        "Arquivos estáticos servidos pelo Caddy liberam 300–800 MB de RAM que um servidor Next.js SSR consumiria.",
        "Mostra lado a lado foto original vs. vídeo gerado com os scores do Quality Gate antes de aprovar.",
        "Permite disparar comandos simples (/novo-video, /lote, /custos) sem decorar linha de comando."
      ]
    },
    {
      id: "ADS",
      code: "ADS",
      name: "Agente de Anúncios em Rascunho",
      shortRole: "Preenche campanhas de Meta Ads e Google Ads em modo PAUSED para revisão humana",
      layer: "cloud",
      layerLabel: "Meta Marketing API v27.0 + Google Ads API",
      modelOrTool: "Meta Marketing API v27.0 + Google Ads API (somente rascunho PAUSED)",
      license: "APIs Oficiais Gratuitas (verba de mídia definida pelo cliente)",
      costType: "gratuito",
      costSummary: "R$ 0 de taxa de API · R$ 0 de mídia gasto até ativação humana explícita no gerenciador",
      inputs: [
        "Criativo validado (preferencialmente vídeo campeão do Placar de 48h)",
        "URL do Site SEO (M9), CTA WhatsApp e orçamento diário sugerido",
        "Categoria do anunciante (imóveis = política Housing)"
      ],
      outputs: [
        "Campanha, conjunto e anúncio criados no Meta Ads com status=\"PAUSED\" e special_ad_categories: [\"HOUSING\"]",
        "Campanha criada no Google Ads com status=\"PAUSED\" aderente à política Housing",
        "Resumo auditável no Painel M10 para revisão e ativação manual"
      ],
      complianceRule:
        "Trava absoluta contra gasto indevido: toda campanha nasce obrigatoriamente com status=\"PAUSED\". Em imóveis (Habitese), aplica special_ad_categories: [\"HOUSING\"] no Meta Ads e política Housing no Google Ads. Só um humano altera para ACTIVE.",
      description:
        "Elimina o trabalho braçal de subir campanhas no Gerenciador de Anúncios mantendo 100% do controle financeiro na mão humana — e direciona verba apenas para criativos já validados organicamente.",
      detailBullets: [
        "Meta Marketing API v27.0 (POST /act_<AD_ACCOUNT_ID>/campaigns) recebe status=\"PAUSED\" e special_ad_categories: [\"HOUSING\"].",
        "Google Ads API cria campanha Performance Max / Pesquisa em status=\"PAUSED\" respeitando restrições de segmentação da política Housing.",
        "Integrado ao Placar de 48h: o agente sugere impulsionar somente os vídeos com maior retenção e cliques no WhatsApp."
      ]
    }
  ],

  /* --------------------------------------------------------------------------
   * 4. MATRIZ DE FERRAMENTAS — GRATUITAS vs. PAGAS SOB DEMANDA vs. VETADAS
   * -------------------------------------------------------------------------- */
  tools: [
    /* --- 100% GRATUITAS (OPEN SOURCE COMERCIAL OU FREE TIER) --- */
    {
      name: "LongCat-Video-Avatar 1.6",
      category: "gratis",
      module: "M1 Avatar",
      versionOrPlan: "v1.6 (15/11/2026) · Open-Weight",
      license: "MIT License",
      priceOfficial: "R$ 0 (software/pesos) · roda em GPU/s",
      evidenceType: "Oficial 01/12/2026",
      why: "Avatar falante open source líder para vídeos de 15s a 10+ min em 9:16 e 16:9 com código e pesos comercialmente livres."
    },
    {
      name: "InfiniteTalk",
      category: "gratis",
      module: "M1 Avatar",
      versionOrPlan: "Open-Weight (ago/2025)",
      license: "Apache License 2.0",
      priceOfficial: "R$ 0 (software/pesos) · roda em GPU/s",
      evidenceType: "Oficial 01/12/2026",
      why: "Fallback maduro para avatar de duração ilimitada (I2V e V2V) sob licença comercial permissiva."
    },
    {
      name: "EchoMimicV3",
      category: "gratis",
      module: "M1 Avatar",
      versionOrPlan: "1.3B · Open-Weight",
      license: "Apache License 2.0",
      priceOfficial: "R$ 0 (software/pesos) · 12–16 GB VRAM",
      evidenceType: "Oficial 01/12/2026",
      why: "Modelo compacto (1.3B) candidato a menor custo de GPU por segundo em testes da Fase 1."
    },
    {
      name: "MuseTalk 1.5",
      category: "gratis",
      module: "M1 Avatar",
      versionOrPlan: "v1.5 (mar/2025) · Lip-sync vídeo",
      license: "MIT (auditar deps face-parsing)",
      priceOfficial: "R$ 0 (software/pesos) · 4–16 GB VRAM",
      evidenceType: "Oficial 01/12/2026",
      why: "Sincronia labial em tempo real sobre vídeo já gravado em estúdio, com custo mínimo de GPU."
    },
    {
      name: "Wan 2.2 I2V + Fun Camera",
      category: "gratis",
      module: "M2 Foto→Vídeo",
      versionOrPlan: "Wan2.2 A14B / 5B + Control-Camera / InP",
      license: "Apache License 2.0",
      priceOfficial: "R$ 0 (software/pesos) · roda em GPU/s",
      evidenceType: "Oficial 01/12/2026",
      why: "Última versão aberta da família Wan (2.5–2.7 são fechados); controle preciso de câmera e primeiro-último frame ideal para imóveis."
    },
    {
      name: "DINOv2 + LPIPS + SSIM",
      category: "gratis",
      module: "M2-QA Imóveis",
      versionOrPlan: "dinov2_vits14 + PerceptualSimilarity + OpenCV",
      license: "Apache 2.0 / BSD-2 / BSD-3",
      priceOfficial: "R$ 0 (roda em CPU/GPU leve)",
      evidenceType: "Oficial 01/12/2026",
      why: "Quality Gate 100% livre comercialmente que detecta móveis inventados, texturas derretidas e paredes tortas (substitui pyiqa)."
    },
    {
      name: "Qwen3-TTS",
      category: "gratis",
      module: "M3 Voz PT-BR",
      versionOrPlan: "0.6B / 1.7B (22/01/2026)",
      license: "Apache License 2.0",
      priceOfficial: "R$ 0 (software/pesos) · roda no Modal grátis",
      evidenceType: "Oficial 01/12/2026",
      why: "Português nativo e clonagem zero-shot com apenas 3 segundos de áudio sob licença Apache 2.0 ativa em 2026."
    },
    {
      name: "Chatterbox Multilingual V3 (pt-br)",
      category: "gratis",
      module: "M3 Voz PT-BR",
      versionOrPlan: "V3 + pack pt-br (jun/2026)",
      license: "MIT License",
      priceOfficial: "R$ 0 (software/pesos) · congelar Docker",
      evidenceType: "Oficial 01/12/2026",
      why: "Pack dedicado PT-BR com clonagem zero-shot para teste cego AB contra Qwen3-TTS na Fase 1 (versões travadas no container)."
    },
    {
      name: "Kokoro-82M",
      category: "gratis",
      module: "M3 Voz CPU",
      versionOrPlan: "82M params (pf_dora, pm_alex)",
      license: "Apache License 2.0",
      priceOfficial: "R$ 0 total (roda direto na CPU da VPS)",
      evidenceType: "Oficial 01/12/2026",
      why: "Locução PT-BR natural sem gastar 1 centavo de GPU para vídeos que usam voz padrão da marca."
    },
    {
      name: "WhisperX",
      category: "gratis",
      module: "M4 Cortes",
      versionOrPlan: "v3.8.6 (wav2vec2 PT-BR)",
      license: "BSD 4-Clause License",
      priceOfficial: "R$ 0 (software) · $0 no crédito Modal",
      evidenceType: "Oficial 01/12/2026",
      why: "Alinhamento preciso palavra por palavra em português para legendas dinâmicas de alta retenção."
    },
    {
      name: "whisper.cpp",
      category: "gratis",
      module: "M4 Cortes",
      versionOrPlan: "v1.9.6 (CPU nativo)",
      license: "MIT License",
      priceOfficial: "R$ 0 (roda direto na CPU da VPS)",
      evidenceType: "Oficial 01/12/2026",
      why: "Faz a triagem rápida de vídeos longos na VPS sem acordar GPU, filtrando apenas os melhores momentos."
    },
    {
      name: "MediaPipe / OpenCV YuNet",
      category: "gratis",
      module: "M4 Cortes",
      versionOrPlan: "Face Detection / YuNet CPU",
      license: "Apache 2.0 / MIT License",
      priceOfficial: "R$ 0 (roda direto na CPU da VPS)",
      evidenceType: "Oficial 01/12/2026",
      why: "Enquadramento facial 9:16 rápido em CPU que substitui completamente o Ultralytics YOLOv8 (AGPL-3.0)."
    },
    {
      name: "FFmpeg",
      category: "gratis",
      module: "M4 / M5 Edição",
      versionOrPlan: "Motor multimídia server-side",
      license: "LGPL v2.1+ / GPL (uso interno servidor)",
      priceOfficial: "R$ 0 (ilimitado na VPS)",
      evidenceType: "Oficial 01/12/2026",
      why: "Base industrial para cortes, mixagem, exportação 9:16/16:9 e efeito Ken Burns determinístico a custo zero de GPU."
    },
    {
      name: "HyperFrames v0.10.1",
      category: "gratis",
      module: "M5 Montagem",
      versionOrPlan: "v0.10.1 (30/11/2026)",
      license: "Apache License 2.0",
      priceOfficial: "R$ 0 por render (equipe e volume ilimitados)",
      evidenceType: "Oficial 01/12/2026",
      why: "Renderização programática HTML/CSS/GSAP → MP4 sem limite de equipe nem taxa por vídeo, substituindo o Remotion."
    },
    {
      name: "FastAPI",
      category: "gratis",
      module: "M7 / M8 API",
      versionOrPlan: "Backend Python assíncrono",
      license: "MIT License",
      priceOfficial: "R$ 0 (open source)",
      evidenceType: "Oficial 01/12/2026",
      why: "Orquestra o plano de controle, webhooks dos workers e integração direta com as 3 APIs oficiais sem precisar de Postiz."
    },
    {
      name: "PostgreSQL",
      category: "gratis",
      module: "M7 Banco & Fila",
      versionOrPlan: "PostgreSQL 16+ (SKIP LOCKED)",
      license: "PostgreSQL License",
      priceOfficial: "R$ 0 (open source na VPS)",
      evidenceType: "Oficial 01/12/2026",
      why: "Armazena marcas, autorizações (consents), custos reais e opera como fila transacional durável eliminando Redis no MVP."
    },
    {
      name: "Astro",
      category: "gratis",
      module: "M9 Sites SEO",
      versionOrPlan: "Static Site Generator (0 KB JS padrão)",
      license: "MIT License",
      priceOfficial: "R$ 0 (open source)",
      evidenceType: "Oficial 01/12/2026",
      why: "Gera páginas de imóveis extremamente leves que pontuam no verde no Google Core Web Vitals."
    },
    {
      name: "Cloudflare Pages",
      category: "gratis",
      module: "M9 Sites SEO",
      versionOrPlan: "Free Tier (100 domínios SSL · banda ilimitada)",
      license: "Termos Cloudflare Free Tier",
      priceOfficial: "US$ 0,00 / mês (500 builds/mês)",
      evidenceType: "Oficial 01/12/2026",
      why: "Permite hospedar até 100 sites de clientes com SSL gratuito e tráfego ilimitado mantendo margem altíssima na mensalidade SEO."
    },
    {
      name: "PostHog Cloud Free",
      category: "gratis",
      module: "M9 / M10 Analytics",
      versionOrPlan: "Cloud Free (1.000.000 eventos/mês)",
      license: "MIT no núcleo · Free Tier Cloud",
      priceOfficial: "US$ 0,00 / mês até 1M eventos",
      evidenceType: "Oficial 01/12/2026",
      why: "Rastreia visitas nos sites SEO e cliques no WhatsApp sem consumir 16 GB de RAM em servidor próprio."
    },
    {
      name: "Modal Starter US$ 30 grátis",
      category: "gratis",
      module: "GPU M3 / M4 / Testes",
      versionOrPlan: "Plano Starter ($0 fixo + US$ 30/mês grátis)",
      license: "Termos Modal Cloud",
      priceOfficial: "US$ 0,00 fixo · L4 $0,000206–$0,000222/s · Vol $0,09/GiB",
      evidenceType: "Oficial 01/12/2026",
      why: "Crédito mensal gratuito cobre testes da Fase 1, clonagem de voz (M3) e WhisperX (M4), preservando o saldo do RunPod para vídeo."
    },

    /* --- PAGAS SOB DEMANDA (ÚNICOS 4 ITENS PAGOS DA OPERAÇÃO) --- */
    {
      name: "RunPod Serverless",
      category: "pago",
      module: "GPU M1 / M2",
      versionOrPlan: "Serverless Flex (escala a zero)",
      license: "Pay-as-you-go por segundo",
      priceOfficial: "4090 $0,00031/s · A40 $0,00034/s · L40S $0,00048–$0,00053/s · Vol $0,07/GB/mês · Egress $0",
      evidenceType: "Oficial 01/12/2026",
      why: "Único gasto principal de GPU; só cobra pelos segundos exatos de inferência e desliga a zero entre lotes. Marcos já possui conta."
    },
    {
      name: "Hetzner Cloud CX32",
      category: "pago",
      module: "VPS Controle",
      versionOrPlan: "4 vCPU · 8 GB RAM · 80 GB NVMe · 20 TB",
      license: "Servidor dedicado virtual mensal",
      priceOfficial: "€6,80 / mês (~R$ 41,00/mês sem VAT)",
      evidenceType: "Oficial 01/12/2026",
      why: "Melhor custo-benefício (3x a 5x mais barato que DigitalOcean) para rodar FastAPI, Postgres, Caddy, FFmpeg e Painel 24/7."
    },
    {
      name: "Cloudflare R2",
      category: "pago",
      module: "Mídia & Storage",
      versionOrPlan: "Object Storage S3-compatível (10 GB grátis)",
      license: "Pay-as-you-go com egress zero",
      priceOfficial: "US$ 0,015/GB/mês · Egress US$ 0,00 ilimitado (~R$ 6/mês p/ 80 GB)",
      evidenceType: "Oficial 01/12/2026",
      why: "Vídeos trafegam entre GPU, VPS, Painel, Redes e Sites SEO sem nunca pagar a taxa cara de download do Amazon S3 ($0,09/GB)."
    },
    {
      name: "Groq / DeepSeek / OpenRouter",
      category: "pago",
      module: "M6 LLM Roteiro",
      versionOrPlan: "APIs Comerciais ZDR (sem treino)",
      license: "Termos Comerciais de API",
      priceOfficial: "Groq $0,075–$0,15/1M in · DeepSeek $0,15 off-peak · ~R$ 2–R$ 10/mês (estimativa)",
      evidenceType: "Oficial 01/12/2026",
      why: "Gera centenas de roteiros, legendas e copies de anúncios por poucos reais por mês, com privacidade comercial garantida."
    },

    /* --- VETADAS POR SEGURANÇA, LICENÇA OU RISCO COMERCIAL --- */
    {
      name: "flow-mcp",
      category: "vetado",
      module: "M2 (Rejeitado)",
      versionOrPlan: "GTAI-1/flow-mcp (Chrome CDP)",
      license: "Sem licença (All Rights Reserved — Issue #39)",
      priceOfficial: "Vetado (risco de banimento da conta Google)",
      evidenceType: "Oficial 01/12/2026",
      why: "Sem licença comercial, exige Chrome gráfico local e usa cookies pessoais para burlar anti-bot do flow.google.com — viola ToS do Google e Regra #4."
    },
    {
      name: "HunyuanVideo-1.5",
      category: "vetado",
      module: "M2 (Rejeitado)",
      versionOrPlan: "Tencent Hunyuan 1.5",
      license: "Tencent Community License (exclusão territorial)",
      priceOfficial: "Vetado por restrição jurídica",
      evidenceType: "Oficial 01/12/2026",
      why: "Proíbe uso na União Europeia, Reino Unido e Coreia do Sul; substituído com vantagem pelo Wan 2.2 (Apache 2.0 global)."
    },
    {
      name: "Remotion",
      category: "vetado",
      module: "M5 (Rejeitado)",
      versionOrPlan: "Remotion License (Source-Available)",
      license: "Restrito acima de 3 pessoas",
      priceOfficial: "US$ 0,01/render (mínimo US$ 100/mês acima de 3 pessoas)",
      evidenceType: "Oficial 01/12/2026",
      why: "Sozinho estouraria o orçamento de GPU assim que a equipe passar de 3 pessoas; substituído pelo HyperFrames v0.10.1 (Apache 2.0)."
    },
    {
      name: "XTTS-v2 / F5-TTS / Fish Speech",
      category: "vetado",
      module: "M3 (Rejeitados)",
      versionOrPlan: "Pesos oficiais Non-Commercial",
      license: "CPML (NC) · CC-BY-NC-4.0 · Community NC",
      priceOfficial: "Vetado para uso comercial/monetização",
      evidenceType: "Oficial 01/12/2026",
      why: "Proíbem uso comercial e contaminam finetunes derivados; substituídos por Qwen3-TTS, Chatterbox PT-BR e Kokoro-82M."
    },
    {
      name: "pyiqa",
      category: "vetado",
      module: "M2-QA (Rejeitado)",
      versionOrPlan: "IQA-PyTorch",
      license: "PolyForm-Noncommercial-1.0.0",
      priceOfficial: "Vetado para uso comercial",
      evidenceType: "Oficial 01/12/2026",
      why: "Licença estritamente não comercial; substituído pela pilha aberta DINOv2 (Apache 2.0) + LPIPS (BSD-2) + SSIM (BSD-3)."
    },
    {
      name: "Ultralytics YOLOv8",
      category: "vetado",
      module: "M4 (Rejeitado)",
      versionOrPlan: "YOLOv8 / v11 (usado no OpenShorts TRACK)",
      license: "GNU AGPL-3.0 (ou Enterprise pago)",
      priceOfficial: "Vetado em produção sem licença Enterprise",
      evidenceType: "Oficial 01/12/2026",
      why: "Copyleft de rede embutido em produção exigiria abrir código-fonte ou pagar Enterprise; substituído por MediaPipe e OpenCV YuNet."
    },
    {
      name: "Gemini Free Tier",
      category: "vetado",
      module: "M6 (Rejeitado)",
      versionOrPlan: "Google AI Studio Free Tier",
      license: "Termos Google Free Tier (treino humano)",
      priceOfficial: "Vetado para dados de clientes/negócio",
      evidenceType: "Oficial 01/12/2026",
      why: "No plano gratuito, prompts e saídas podem ser usados para treinar modelos com revisão humana; usar somente Paid Tier ou Groq/OpenRouter ZDR."
    }
  ],

  /* --------------------------------------------------------------------------
   * 5. OPERAÇÃO DIÁRIA (1 PESSOA · ~30 MIN/DIA · 10 VÍDEOS/DIA) & REGRAS
   * -------------------------------------------------------------------------- */
  operation: {
    totalOperatorMinutes: 30,
    dailyTarget: "10 vídeos/dia (~300 vídeos/mês)",
    batchBenefit:
      "Como o RunPod cobra cold start + execução + 5s ociosos, gerar 1 vídeo por vez paga o aquecimento da placa de vídeo 10 vezes no dia. Rodando em lote diário por ondas (primeiro todos os áudios M3, depois todos os clipes M2, depois avatares M1), os pesos carregam 1 única vez na VRAM e toda a fila roda quente em sequência — diluindo o cold start e mantendo a meta dentro dos R$ 500/mês.",
    batchWaves: [
      {
        wave: "Onda 1 · Vozes (M3)",
        backend: "Modal Starter ($30 grátis) ou Kokoro CPU",
        detail: "Gera os 10 áudios PT-BR em sequência com custo quase zero no RunPod."
      },
      {
        wave: "Onda 2 · Cenas Imóveis (M2 + QA)",
        backend: "RunPod Serverless (A40 / 4090 / L40S)",
        detail: "Carrega Wan 2.2 uma única vez, anima todas as cenas do dia e passa pelo Quality Gate DINOv2+LPIPS+SSIM."
      },
      {
        wave: "Onda 3 · Avatares (M1)",
        backend: "RunPod Serverless (escala a zero após fila)",
        detail: "Processa os apresentadores autorizados em lote único e desliga a GPU imediatamente ao terminar."
      },
      {
        wave: "Onda 4 · Montagem & SEO (M5 + M9)",
        backend: "VPS CPU (FFmpeg/HyperFrames) + Cloudflare Pages",
        detail: "Monta 9:16 e 16:9, publica sites SEO a R$ 0 e envia tudo para a fila de aprovação do Marcos."
      }
    ],
    dailyRoutine: [
      {
        step: 1,
        timeWindow: "08:30 – 08:35",
        duration: "5 min",
        title: "Entrada do Dia (Imóveis + Pautas Próprias)",
        owner: "Marcos (Painel M10)",
        description:
          "Subir pasta de fotos ou planilha CSV com os imóveis dos clientes e os temas do dia das marcas próprias.",
        details: [
          "Sistema valida automaticamente consent_id (rosto/voz) e rights_verified (cortes).",
          "Seleciona o pacote de cada cliente (Essencial, Pro ou Completo) em 1 clique."
        ]
      },
      {
        step: 2,
        timeWindow: "08:35 – 08:40",
        duration: "5 min",
        title: "Revisão Rápida dos Roteiros & Ganchos (M6)",
        owner: "M6 automático + aceite rápido",
        description:
          "O M6 gera os 10 roteiros PT-BR, legendas adaptadas por rede e textos de SEO em segundos para revisão em bloco.",
        details: [
          "Ajustes finos de preço, bairro ou CTA feitos direto no painel antes de gastar 1 segundo de GPU.",
          "Exibe estimativa prévia de custo do lote dentro da trava de R$ 25 por ação."
        ]
      },
      {
        step: 3,
        timeWindow: "08:40 – 10:00",
        duration: "Automático (0 min humano)",
        title: "Processamento em Lote Diário (/lote)",
        owner: "Fábrica autônoma (VPS + GPU Serverless)",
        description:
          "A fábrica executa as 4 ondas em segundo plano, roda o Quality Gate anti-alucinação nos imóveis e desliga as GPUs a zero ao concluir.",
        details: [
          "Idempotency_key em 2 camadas impede cobrança dupla em qualquer reconexão.",
          "Disjuntor financeiro monitora o teto mensal de R$ 500 (alerta 80% / pausa 95%)."
        ]
      },
      {
        step: 4,
        timeWindow: "10:00 – 10:15",
        duration: "15 min",
        title: "Fila de Aprovação Humana (Painel M10)",
        owner: "Marcos (Revisão executiva)",
        description:
          "Assistir às prévias 9:16/16:9, checar os selos verdes do Quality Gate, abrir o preview do Site SEO e revisar os rascunhos de anúncios.",
        details: [
          "Nenhum vídeo vai ao ar e nenhum real de mídia é gasto sem clique explícito de aprovação.",
          "Campanhas Meta Ads (HOUSING) e Google Ads são conferidas sempre em status PAUSED."
        ]
      },
      {
        step: 5,
        timeWindow: "10:15 – 10:20",
        duration: "5 min",
        title: "Entrega de Kits + Placar de 48h",
        owner: "M8 / M9 + decisão de escala",
        description:
          "Clientes recebem vídeo + link SEO no WhatsApp; redes oficiais recebem agendamentos com selo de IA; vídeos campeões de 48h ganham repostagem e rascunho de anúncio.",
        details: [
          "Relatório /custos fecha o gasto real do dia em reais e dólares no PostgreSQL.",
          "Regras de limpeza no R2 apagam arquivos temporários após 15–30 dias mantendo só entregas finais."
        ]
      }
    ],
    guardrails: [
      {
        number: 1,
        title: "Somente Licenças Comerciais Gratuitas",
        summary:
          "Apenas software e pesos com licença comercial verificada (MIT, Apache 2.0, BSD). Zero modelos não comerciais (XTTS-v2, F5-TTS, pyiqa), sem licença (flow-mcp) ou AGPL viral (YOLOv8).",
        enforcement: "Auditoria obrigatória em docs/licencas.md antes de instalar qualquer pacote."
      },
      {
        number: 2,
        title: "Rosto e Voz Só com Autorização Registrada",
        summary:
          "Nenhum avatar ou voz clonada pode ser gerado sem consentimento formal salvo no banco (quem autorizou, escopo, data e comprovante).",
        enforcement: "Trava no PostgreSQL exige consent_id válido com revoked_at IS NULL."
      },
      {
        number: 3,
        title: "Selo Obrigatório de IA em Todas as Redes",
        summary:
          "Transparência total para proteger alcance e contas: Instagram (is_ai_generated=true), TikTok (is_aigc: true) e YouTube (containsSyntheticMedia: true).",
        enforcement: "API do M8 bloqueia envio de conteúdo sintético sem ai_label_sent = TRUE."
      },
      {
        number: 4,
        title: "Apenas APIs Oficiais — Zero Burla de Termos",
        summary:
          "Proibido automatizar navegador com cookies pessoais, burlar captchas ou violar Termos de Serviço. O flow-mcp está definitivamente vetado.",
        enforcement: "Toda publicação e campanha usa exclusivamente APIs oficiais de Meta, TikTok e Google."
      },
      {
        number: 5,
        title: "Segredos Protegidos & Aprovação Humana Obrigatória",
        summary:
          "Chaves ficam apenas em .env fora do Git. Toda postagem e toda campanha paga (Meta HOUSING / Google Housing) nasce como rascunho PAUSED até aprovação humana.",
        enforcement: "Nenhum endpoint publica sem approved_at preenchido nem ativa verba sem clique humano."
      },
      {
        number: 6,
        title: "Orçamento Blindado (R$ 500/mês + Disjuntor)",
        summary:
          "Teto mensal de R$ 500 para GPU, trava sugerida de R$ 25 por ação/lote, idempotency_key contra cobrança duplicada e desligamento automático.",
        enforcement: "Alerta automático em 80% (R$ 400) e pausa rígida em 95% (R$ 475)."
      },
      {
        number: 7,
        title: "Fidelidade Total em Imóveis & Rigor nos Números",
        summary:
          "Na Habitese é proibido inventar móveis, portas ou paredes (Quality Gate DINOv2+LPIPS+SSIM). E nenhum benchmark ou tarifa é inventado: fato oficial sempre separado de estimativa.",
        enforcement: "Retry automático + fallback FFmpeg Ken Burns e selo de evidência em todo dado."
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * 6. CRESCIMENTO DAS NOSSAS PRÓPRIAS REDES (FLYWHEEL + 6 ETAPAS + 4 MARCAS)
   * -------------------------------------------------------------------------- */
  growth: {
    flywheelSummary:
      "A máquina se paga sozinha: poucos clientes pagantes de Imóveis + Site SEO já cobrem 100% da VPS (~R$ 41/mês) e do Volume GPU (~R$ 59/mês). Com a infraestrutura paga pelos clientes, usamos a mesma fábrica a custo marginal de centavos para abastecer nossas 4 redes próprias todos os dias — testando organicamente e investindo tráfego pago apenas nos criativos já provados no Placar de 48h.",
    sixSteps: [
      {
        step: 1,
        title: "Legenda Nativa por Rede",
        module: "M6 Copy",
        description:
          "O mesmo vídeo-base recebe textos, estrutura de gancho e hashtags sob medida para o algoritmo do Instagram Reels, TikTok e YouTube Shorts.",
        outcome: "Evita copy genérica e aumenta salvamentos e comentários orgânicos."
      },
      {
        step: 2,
        title: "Capa & Gancho nos 3 Segundos Iniciais",
        module: "M5 + M6",
        description:
          "Geração automática de capa chamativa e frase de abertura curta que segura atenção antes do usuário arrastar o dedo.",
        outcome: "Eleva taxa de retenção inicial e taxa de clique no perfil."
      },
      {
        step: 3,
        title: "Janela de Melhor Horário por Marca",
        module: "M8 Agendamento",
        description:
          "Cada marca possui sua agenda otimizada em brands.default_posting_windows para publicar quando a audiência está mais ativa.",
        outcome: "Consistência diária sem depender de lembrar de postar manualmente."
      },
      {
        step: 4,
        title: "Teste Orgânico Multi-Rede Simultâneo",
        module: "M8 APIs Oficiais",
        description:
          "O criativo roda primeiro organicamente nas redes oficiais (com selo de IA) para validar tração real sem queimar orçamento de mídia.",
        outcome: "Descoberta de criativos campeões com custo zero de tráfego."
      },
      {
        step: 5,
        title: "Placar Automático de 48 Horas",
        module: "M8 Métricas",
        description:
          "Em +48h o sistema coleta views, retenção média, salvamentos, compartilhamentos e cliques no WhatsApp, ranqueando os vencedores.",
        outcome: "Decisão 100% guiada por dados reais, não por achismo."
      },
      {
        step: 6,
        title: "Repostagem do Vencedor + Anúncio Só no Validado",
        module: "M8 + ADS",
        description:
          "Somente os vídeos campeões entram na fila de repostagem com nova legenda/gancho e viram rascunho PAUSED no Meta Ads e Google Ads.",
        outcome: "Dinheiro de anúncio vai exclusivamente no vídeo que já provou que converte."
      }
    ],
    ownBrands: [
      {
        id: "habitese",
        slug: "habitese",
        name: "Habitese",
        badge: "Marca Piloto · Imóveis",
        objective:
          "Vitrine viva da tecnologia de Vídeo Tour fiel + Sites SEO para atrair imobiliárias, corretores e compradores de alto padrão.",
        format: "Tours híbridos 30–45s (9:16 e 16:9) + Avatar corretor + Páginas SEO Astro",
        frequency: "3–5 vídeos/dia (clientes + imóveis-vitrine)",
        monetization: "Venda dos Pacotes Essencial/Pro/Completo + mensalidade SEO (MRR) + leads qualificados",
        complianceNote: "Quality Gate DINOv2+LPIPS+SSIM obrigatório · Meta/Google Ads sob política HOUSING."
      },
      {
        id: "tiktok_shop",
        slug: "tiktok-shop",
        name: "TikTok Shop",
        badge: "Comissão & Afiliados",
        objective:
          "Escalar demonstrações rápidas e reviews com avatar/voz PT-BR de produtos de alta conversão no ecossistema TikTok Shop.",
        format: "Vídeos verticais 9:16 de 20–45s com gancho de dor → demonstração → link do carrinho",
        frequency: "3 vídeos/dia em teste orgânico contínuo",
        monetization: "Comissões por venda direta no TikTok Shop + escala paga apenas nos campeões de 48h",
        complianceNote: "Selo is_aigc: true obrigatório · auditoria do app TikTok protocolada desde a Fase 1."
      },
      {
        id: "viral_instagram",
        slug: "viral-instagram",
        name: "Viral Instagram",
        badge: "Audiência & Autoridade",
        objective:
          "Crescer perfis temáticos próprios com cortes dinâmicos e pílulas de alto compartilhamento para gerar audiência proprietária.",
        format: "Reels 9:16 de 30–60s com legenda palavra por palavra (WhisperX) e enquadramento MediaPipe",
        frequency: "2 vídeos/dia + repostagem dos vencedores de 48h",
        monetization: "Publis, infoprodutos, captura de leads para a agência e redirecionamento para páginas SEO",
        complianceNote: "Selo is_ai_generated=true em sintéticos · rights_verified = TRUE em todos os cortes."
      },
      {
        id: "youtube_shorts",
        slug: "youtube-shorts",
        name: "YouTube Shorts",
        badge: "Busca & Monetização Contínua",
        objective:
          "Aproveitar a cauda longa de busca do YouTube com Shorts diários e versões 16:9 conectadas aos artigos e imóveis.",
        format: "Shorts verticais 9:16 (30–60s) + compilações/tours 16:9 com alta retenção",
        frequency: "2 vídeos/dia reaproveitando ativos já renderizados no M5",
        monetization: "AdSense (YouTube Partner), links de afiliados e geração orgânica de leads no WhatsApp",
        complianceNote: "Flag status.containsSyntheticMedia: true via YouTube Data API v3."
      }
    ]
  },

  /* --------------------------------------------------------------------------
   * 7. ROADMAP DE ESCALA (4 ESTÁGIOS)
   * -------------------------------------------------------------------------- */
  scaleStages: [
    {
      stage: 1,
      code: "Estágio 1",
      title: "MVP Imóveis & Habitese",
      subtitle: "Validação real em produção com a marca piloto e primeiros clientes pagantes",
      volume: "~10 vídeos/dia (~300/mês)",
      clients: "3 a 8 imobiliárias / corretores piloto",
      estimatedInfraBrl: "~R$ 200 a R$ 557 / mês (projeção Fase 0 c/ teto GPU R$ 500)",
      revenuePotentialNote:
        "Apenas 1 a 2 clientes no Pacote Pro (setup + mensalidade) já cobrem 100% da VPS, storage e GPU do mês inteiro.",
      unlocks: [
        "Benchmark real da Fase 1 confirmando segundos de GPU e calibrando o Quality Gate com 5 fotos reais da Habitese",
        "Subida da VPS única (Hetzner CX32) + FastAPI + PostgreSQL + Cloudflare R2 + RunPod Serverless",
        "Primeiras entregas comerciais dos Pacotes Essencial e Pro com aprovação humana em 30 min/dia"
      ],
      techHighlights: [
        "Escala a zero na GPU (sem custo ocioso)",
        "Auditoria do app TikTok protocolada cedo",
        "Disjuntor financeiro 80%/95% ativo"
      ]
    },
    {
      stage: 2,
      code: "Estágio 2",
      title: "Escala Agência + Sites SEO Recorrentes",
      subtitle: "Construção de base previsível (MRR) unindo vídeos em lote e sites Astro a custo R$ 0",
      volume: "25 a 50 vídeos/dia (~750–1.500/mês)",
      clients: "15 a 35 imobiliárias e corretores recorrentes",
      estimatedInfraBrl: "~R$ 900 a R$ 1.800 / mês (infra escala linearmente só sob receita confirmada)",
      revenuePotentialNote:
        "Base recorrente de sites SEO (R$ 297–R$ 597/mês) cria caixa estável enquanto Cloudflare Pages mantém hospedagem em R$ 0 até 100 domínios.",
      unlocks: [
        "Ativação plena do Pacote Completo com M8 (APIs oficiais + placar 48h) e ADS (rascunhos PAUSED Meta/Google)",
        "Biblioteca de templates HyperFrames sob medida por nicho imobiliário (lançamentos, alto padrão, locação)",
        "Operação em ondas maiores diluindo ainda mais o cold start por vídeo"
      ],
      techHighlights: [
        "Cloudflare Pages: até 100 domínios SSL grátis",
        "Cloudflare R2: egress R$ 0 mesmo com milhares de plays",
        "Troca de modelos novos via config/providers.yaml sem reescrever código"
      ]
    },
    {
      stage: 3,
      code: "Estágio 3",
      title: "Expansão Multi-Marca Própria",
      subtitle: "Flywheel acelerado abastecendo TikTok Shop, Viral Instagram e YouTube Shorts",
      volume: "50 a 80 vídeos/dia (~1.500–2.400/mês)",
      clients: "Carteira de clientes + 4 marcas próprias monetizando em paralelo",
      estimatedInfraBrl: "~R$ 1.800 a R$ 3.200 / mês (financiado pela margem da agência)",
      revenuePotentialNote:
        "Receita diversificada em 3 motores: pacotes B2B, mensalidades recorrentes e monetização própria (comissões TikTok Shop + audiência + leads).",
      unlocks: [
        "Módulo M4 (cortes 9:16 com whisper.cpp + WhisperX + MediaPipe) multiplicando vídeos longos a ~R$ 0,02–R$ 0,04/corte",
        "Ciclo fechado de 48h repostando vencedores e gerando rascunhos de tráfego pago só no que já validou",
        "Múltiplos apresentadores virtuais autorizados por nicho com gestão centralizada de consents"
      ],
      techHighlights: [
        "Separação total por brand_id no PostgreSQL",
        "Workers Docker stateless escalam horizontalmente sem mudar a VPS",
        "PostHog Cloud monitorando funil de todas as marcas"
      ]
    },
    {
      stage: 4,
      code: "Estágio 4",
      title: "Escala Industrial & White-Label / SaaS Futuro",
      subtitle: "Plataforma multi-tenant pronta para franquias imobiliárias, redes de corretores ou licenciamento",
      volume: "100+ vídeos/dia (3.000+/mês)",
      clients: "Redes imobiliárias, incorporadoras ou assinantes self-service",
      estimatedInfraBrl: "Custo variável proporcional à demanda (workers dedicados/serverless + fila dedicada)",
      revenuePotentialNote:
        "Base 100% construída sobre licenças comerciais permissivas (MIT/Apache 2.0/BSD) permite evoluir para SaaS ou white-label sem bloqueio jurídico nem reescrita.",
      unlocks: [
        "Portal do cliente com upload direto de imóveis, acompanhamento de produção e aprovação em 1 clique",
        "Múltiplos provedores GPU simultâneos (RunPod + Modal + Beam) roteados pelo menor preço/segundo em tempo real",
        "Eventual introdução de Redis ou réplica de leitura apenas quando o volume justificar centenas de jobs/minuto"
      ],
      techHighlights: [
        "Zero dívida jurídica de licença (sem AGPL/NC no núcleo)",
        "Contrato JSON único pronto para modelos de 2027+",
        "Margem SaaS preservada sem taxas por render de terceiros"
      ]
    }
  ],

  /* --------------------------------------------------------------------------
   * 8. IMÓVEL-PILOTO DA HABITESE (USADO NO SIMULADOR, PLAYER E PREVIEW SEO)
   * -------------------------------------------------------------------------- */
  sampleProperty: {
    brand: "Habitese",
    title: "Apartamento Jardins 148m²",
    subtitle: "3 Suítes · Varanda Gourmet · 2 Vagas",
    price: "R$ 1.890.000",
    priceBrl: 1890000,
    neighborhood: "Jardins, São Paulo",
    city: "São Paulo - SP",
    areaM2: 148,
    suites: 3,
    parkingSpots: 2,
    condoFee: "R$ 2.150/mês",
    iptu: "R$ 680/mês",
    seoPath: "/imoveis/jardins-apartamento-3-suites-148m2",
    seoUrl: "https://habitese.com.br/imoveis/jardins-apartamento-3-suites-148m2",
    whatsappNumber: "5511999990000",
    whatsappCta: "Agendar visita pelo WhatsApp",
    whatsappPrefillMessage:
      "Olá! Vi o vídeo tour do Apartamento Jardins 148m² (3 suítes — R$ 1.890.000) na página da Habitese e gostaria de agendar uma visita.",
    idempotencyKey: "habitese:video-20261201-001:jardins-148m2:v1",
    consentRecord: {
      consentId: "CONSENT-HAB-2026-001",
      personName: "Corretor Autorizado Habitese",
      scope: "Rosto + Voz PT-BR para tours e apresentações Habitese",
      signedAt: "01/12/2026",
      status: "ATIVO"
    },
    seoMetrics: {
      coreWebVitals: "99/100",
      schemaType: "RealEstateListing",
      hostingCost: "R$ 0/mês (Cloudflare Pages)",
      jsPayload: "0 KB JS padrão (Astro)"
    },
    scenes: [
      {
        index: 1,
        name: "Living Integrado & Luz Natural",
        room: "Sala de Estar",
        camera: "Dolly-in lento (Wan2.2 Fun Camera)",
        durationSec: 4,
        provider: "wan22_fun_camera_14b",
        dinov2: 0.94,
        lpips: 0.07,
        ssim: 0.91,
        status: "APROVADA",
        retried: false,
        retryNote: "Fidelidade geométrica confirmada na 1ª passada (móveis e janelas intactos).",
        captionLine: "148m² nos Jardins com living integrado e luz natural o dia todo.",
        gradient: "linear-gradient(135deg, #1e293b 0%, #334155 45%, #0f172a 100%)"
      },
      {
        index: 2,
        name: "Varanda Gourmet Panorâmica",
        room: "Varanda Gourmet",
        camera: "Pan horizontal suave (Wan2.2 Fun Camera)",
        durationSec: 4,
        provider: "wan22_fun_camera_14b",
        dinov2: 0.92,
        lpips: 0.09,
        ssim: 0.89,
        status: "APROVADA",
        retried: false,
        retryNote: "Panorâmica aprovada preservando guarda-corpo e bancada gourmet reais.",
        captionLine: "Varanda gourmet espaçosa pronta para receber amigos e família.",
        gradient: "linear-gradient(135deg, #14532d 0%, #1e3a5f 55%, #0f172a 100%)"
      },
      {
        index: 3,
        name: "Cozinha Planejada em Mármore",
        room: "Cozinha",
        camera: "Tentativa 1 reprovada → Retry motion suave (Wan2.2 InP)",
        durationSec: 4,
        provider: "wan22_fun_camera_14b",
        initialAttempt: {
          dinov2: 0.71,
          lpips: 0.24,
          ssim: 0.74,
          reason: "Quality Gate barrou leve distorção nos veios da ilha de mármore."
        },
        dinov2: 0.96,
        lpips: 0.04,
        ssim: 0.95,
        status: "APROVADA_APOS_RETRY",
        retried: true,
        retryNote:
          "Tentativa 1 reprovada (DINOv2 0.71 / LPIPS 0.24) → Retry automático com motion reduzido aprovado (DINOv2 0.96 / LPIPS 0.04 / SSIM 0.95).",
        captionLine: "Cozinha planejada em mármore natural, exatamente como na foto real.",
        gradient: "linear-gradient(135deg, #312e81 0%, #1e293b 50%, #0f172a 100%)"
      },
      {
        index: 4,
        name: "Suíte Master & Fachada",
        room: "Suíte Master / Fachada",
        camera: "Ken Burns determinístico (FFmpeg CPU · R$ 0 GPU)",
        durationSec: 4,
        provider: "ffmpeg_ken_burns_cpu",
        dinov2: 0.99,
        lpips: 0.01,
        ssim: 0.99,
        status: "APROVADA_FALLBACK_FFMPEG",
        retried: false,
        retryNote: "Fachada e detalhes finais em Ken Burns determinístico: 100% fiel e custo zero de GPU.",
        captionLine: "3 suítes, 2 vagas nos Jardins por R$ 1.890.000. Agende sua visita no WhatsApp!",
        gradient: "linear-gradient(135deg, #064e3b 0%, #1e1b4b 55%, #090d1a 100%)"
      }
    ],
    scriptPtBr:
      "[GANCHO 0–3s] Morar nos Jardins com 148m² de planta inteligente, 3 suítes e luz natural o dia inteiro.\n\n[CORPO 3–13s] Este apartamento une living amplo integrado à varanda gourmet, cozinha planejada em mármore natural e acabamento impecável em cada ambiente — com imagens 100% fiéis ao imóvel real.\n\n[CTA 13–16s] São 3 suítes e 2 vagas no coração dos Jardins por R$ 1.890.000. Clique no link da página Habitese ou chame agora no WhatsApp para agendar sua visita.",
    scriptLines: [
      {
        startSec: 0,
        endSec: 4,
        sceneIndex: 0,
        text: "148m² nos Jardins com living integrado e luz natural o dia inteiro."
      },
      {
        startSec: 4,
        endSec: 8,
        sceneIndex: 1,
        text: "Varanda gourmet panorâmica pronta para receber amigos e família."
      },
      {
        startSec: 8,
        endSec: 12,
        sceneIndex: 2,
        text: "Cozinha planejada em mármore natural — 100% fiel ao imóvel real."
      },
      {
        startSec: 12,
        endSec: 16,
        sceneIndex: 3,
        text: "3 suítes e 2 vagas por R$ 1.890.000. Agende sua visita no WhatsApp!"
      }
    ],
    aiDisclosures: {
      instagram: "is_ai_generated=true",
      tiktok: "is_aigc: true",
      youtube: "containsSyntheticMedia: true"
    },
    captions: {
      instagram:
        "Apartamento nos Jardins com 148m², 3 suítes, varanda gourmet e 2 vagas — R$ 1.890.000.\n\nVeja a ficha completa, fotos e agende sua visita direto no WhatsApp pelo link da bio (habitese.com.br/imoveis/jardins-apartamento-3-suites-148m2).\n\n#Habitese #ImoveisSP #JardinsSP #ApartamentoAltoPadrao #MercadoImobiliario",
      tiktok:
        "Tour rápido por esse 148m² nos Jardins (3 suítes + varanda gourmet) por R$ 1.890.000. Qual cômodo você mais gostou? Link da página completa e WhatsApp no perfil! #jardins #imoveissp #apartamentodeluxo #habitese",
      youtube:
        "Apartamento Jardins 148m² | 3 Suítes, Varanda Gourmet e 2 Vagas | R$ 1.890.000 — Habitese\n\nConfira o tour completo deste apartamento nos Jardins, São Paulo. Página com detalhes, valores de condomínio e agendamento direto via WhatsApp: https://habitese.com.br/imoveis/jardins-apartamento-3-suites-148m2 #Shorts #ImoveisSP #Jardins"
    },
    metaAdsPayload: {
      endpoint: "POST https://graph.facebook.com/v27.0/act_<AD_ACCOUNT_ID>/campaigns",
      campaign: {
        name: "HABITESE | Jardins 148m2 3 Suites | Leads WhatsApp",
        objective: "OUTCOME_LEADS",
        status: "PAUSED",
        special_ad_categories: ["HOUSING"],
        special_ad_category_country: ["BR"]
      },
      ad_set: {
        name: "Jardins SP + 15km | Interessados Imoveis Alto Padrao",
        daily_budget_brl: 50.00,
        status: "PAUSED",
        optimization_goal: "CONVERSATIONS",
        destination_type: "WHATSAPP"
      },
      creative: {
        video_format: "9:16 Reels + 4:5 Feed",
        headline: "Apartamento Jardins 148m² — 3 Suítes e 2 Vagas",
        primary_text:
          "Living integrado, varanda gourmet e 3 suítes no coração dos Jardins por R$ 1.890.000. Veja o tour e agende sua visita.",
        landing_url: "https://habitese.com.br/imoveis/jardins-apartamento-3-suites-148m2",
        ai_disclosure_applied: true,
        requires_human_activation: true
      }
    },
    googleAdsPayload: {
      endpoint: "POST https://googleads.googleapis.com/v18/customers/<CUSTOMER_ID>/campaigns:mutate",
      campaign: {
        name: "HABITESE | PMax Imovel Jardins 148m2",
        advertising_channel_type: "PERFORMANCE_MAX",
        status: "PAUSED",
        policy_compliance: "HOUSING_PERSONALIZED_ADS_RESTRICTED",
        daily_budget_brl: 50.00
      },
      assets: {
        final_url: "https://habitese.com.br/imoveis/jardins-apartamento-3-suites-148m2",
        youtube_video_format: "16:9 + 9:16 Shorts",
        headlines: [
          "Apartamento Jardins 148m²",
          "3 Suítes e Varanda Gourmet",
          "Agende sua Visita — Habitese"
        ],
        descriptions: [
          "148m² nos Jardins com 3 suítes, 2 vagas e living integrado. R$ 1.890.000.",
          "Veja o vídeo tour real e fale direto no WhatsApp com a equipe Habitese."
        ],
        requires_human_activation: true
      }
    },
    deliveryKitSummary:
      "Olá! Seu kit da Fábrica de Vídeos (Habitese) está pronto para aprovação:\n• Imóvel: Apartamento Jardins 148m² (3 suítes · R$ 1.890.000)\n• Vídeo Tour 9:16 (Reels/TikTok/Shorts) + 16:9 (YouTube/Site) — Quality Gate aprovado (0 alucinações)\n• Site SEO no ar: https://habitese.com.br/imoveis/jardins-apartamento-3-suites-148m2\n• Legendas prontas + rascunhos PAUSED no Meta Ads (HOUSING) e Google Ads aguardando seu OK."
  },

  /* --------------------------------------------------------------------------
   * 9. PLACAR DE 48 HORAS (DADOS ILUSTRATIVOS DE DEMONSTRAÇÃO)
   * -------------------------------------------------------------------------- */
  scoreboard48h: [
    {
      id: "post-demo-01",
      brand: "Habitese",
      title: "Apartamento Jardins 148m² — Gancho Luz Natural",
      network: "Instagram Reels",
      hook: "\"148m² nos Jardins com living integrado e luz natural o dia inteiro\"",
      views: 18420,
      retentionPct: 68,
      saves: 312,
      whatsappClicks: 47,
      status: "Vencedor — Pronto p/ Repostar + Impulsionar",
      statusType: "winner",
      recommendedAction: "Repostar com nova legenda + ativar rascunho PAUSED no Meta Ads (HOUSING)",
      isIllustrative: true,
      dataLabel: "Dado ilustrativo de demonstração"
    },
    {
      id: "post-demo-02",
      brand: "Habitese",
      title: "Apartamento Jardins 148m² — Gancho Preço/m²",
      network: "TikTok",
      hook: "\"Quanto custa um 3 suítes reformado no coração dos Jardins?\"",
      views: 11250,
      retentionPct: 54,
      saves: 148,
      whatsappClicks: 19,
      status: "Em teste (48h em andamento)",
      statusType: "testing",
      recommendedAction: "Aguardar fechamento das 48h antes de decidir impulsionamento",
      isIllustrative: true,
      dataLabel: "Dado ilustrativo de demonstração"
    },
    {
      id: "post-demo-03",
      brand: "Habitese",
      title: "Cobertura Itaim 210m² — Tour + Avatar PiP",
      network: "YouTube Shorts",
      hook: "\"Terraço privativo com piscina a 2 quadras do parque\"",
      views: 9640,
      retentionPct: 61,
      saves: 129,
      whatsappClicks: 24,
      status: "Bom orgânico — Manter no Site SEO",
      statusType: "keep",
      recommendedAction: "Manter incorporado na página SEO Astro para converter tráfego do Google",
      isIllustrative: true,
      dataLabel: "Dado ilustrativo de demonstração"
    },
    {
      id: "post-demo-04",
      brand: "TikTok Shop",
      title: "Luminária LED Sem Fio p/ Cozinha — Demo 25s",
      network: "TikTok",
      hook: "\"O detalhe de R$ 49 que muda a iluminação da cozinha sem quebrar parede\"",
      views: 24890,
      retentionPct: 72,
      saves: 540,
      whatsappClicks: 83,
      status: "Vencedor — Pronto p/ Repostar + Impulsionar",
      statusType: "winner",
      recommendedAction: "Criar variação de gancho + subir rascunho PAUSED para escalar comissão",
      isIllustrative: true,
      dataLabel: "Dado ilustrativo de demonstração"
    }
  ]
};
