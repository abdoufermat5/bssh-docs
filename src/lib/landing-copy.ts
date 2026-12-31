import type { Locale } from '@/lib/i18n';

export interface LandingCopy {
  metaTitle: string;
  metaDescription: string;
  skipToContent: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
  metrics: { value: string; label: string }[];
  pillarsTitle: string;
  pillarsSubtitle: string;
  pillars: { title: string; description: string; href: string; badge: string }[];
  aiHeading: string;
  aiBody: string;
  aiCta: string;
  securityHeading: string;
  securityItems: { title: string; body: string }[];
  footerNote: string;
}

export const landingCopy: Record<Locale, LandingCopy> = {
  en: {
    metaTitle: 'Bayesian SSH — Native GPUI SSH Workstation, CLI & AI Governance',
    metaDescription:
      'Native Rust SSH session manager and GPU-accelerated Spatial Workstation with Bayesian search, cloud transports, policy-governed AI agents, post-quantum readiness, and E2E encrypted Teams.',
    skipToContent: 'Skip to content',
    eyebrow: 'v3 · Pure Rust + Native GPUI',
    title: 'SSH for people, fleets, and AI agents.',
    subtitle:
      'One local SQLite engine powering a Bayesian fuzzy CLI and a GPU-accelerated Spatial Workstation—with cloud transports, Landlock-jailed MCP agents, hybrid post-quantum readiness, and E2E encrypted Teams.',
    ctaPrimary: 'Get started',
    ctaSecondary: 'Connect an AI agent',
    metrics: [
      { value: '100% Rust', label: 'Native GPUI — zero Electron or WebKit' },
      { value: '28 Tools', label: 'Policy-governed MCP server for AI agents' },
      { value: '10 Sources', label: 'SSH, AWS, GCP, Azure, K8s, Proxmox & more' },
      { value: 'ML-KEM-768', label: 'Post-quantum hybrid readiness & audits' },
    ],
    pillarsTitle: 'Four pillars, one keyboard-first workflow',
    pillarsSubtitle:
      'Enable only what you need from Settings → Workspace & Deck, or drive everything straight from your shell.',
    pillars: [
      {
        title: 'Native GPUI Workstation',
        badge: 'bayesian-ssh-gpui',
        description:
          'Spatial Canvas topology, multi-split Terminal Focus with OSC 133 error diagnosis, Smart Broadcast prod locks, SFTP, and a customizable hover-or-pinned Floating Dock.',
        href: 'workstation/spatial-canvas/',
      },
      {
        title: 'Bayesian CLI & Cloud Routes',
        badge: 'bssh',
        description:
          'Type part of a host name and connect. Ranked by recency, frequency, and context across direct SSH, bastions, Kerberos, AWS SSM, GCP IAP, Cloudflare, Azure, and bssh-mux.',
        href: 'cli/connections-and-search/',
      },
      {
        title: 'Policy-Governed bssh AI',
        badge: 'MCP + Landlock',
        description:
          'Let Claude Code, Codex, Cursor, or Antigravity inspect hosts safely. AST analysis allows reads, blocks or gates mutations with exact diffs, and hands off live terminals in 1 click.',
        href: 'ai/overview/',
      },
      {
        title: 'Encrypted Teams & Pair Ops',
        badge: 'Zero-Knowledge E2E',
        description:
          'Share encrypted host vaults with out-of-band device verification, signed audit logs, unattended team agents, and AES-256-GCM collaborative Pair Ops terminals.',
        href: 'teams/overview/',
      },
    ],
    aiHeading: 'AI governance with live terminal handoff',
    aiBody:
      'Agents never touch your SSH keys. Read-only checks run inside a Landlock jail, changes wait for explicit approval with exact diffs, and every session can be taken over live.',
    aiCta: 'Explore bssh AI',
    securityHeading: 'Security enforced by architecture, not convention',
    securityItems: [
      {
        title: 'Local keys & encrypted password vault',
        body: 'SSH keys stay in your agent or ~/.ssh. Password-only hosts use an environment-scoped encrypted vault that never writes secrets to argv, SQLite, or team sync.',
      },
      {
        title: 'Hybrid post-quantum readiness',
        body: 'Inspect fleet ML-KEM-768 / sntrup761 negotiation in real time, sign session replays with hybrid Ed25519 + ML-DSA-65, and fix ~/.ssh permissions in one click.',
      },
      {
        title: 'Signed supply chain',
        body: 'Every release binary, tarball, .deb, .rpm, and install.sh is covered by Sigstore keyless cosign bundles and GitHub build provenance attestations.',
      },
    ],
    footerNote: 'MIT Licensed · Built in Rust by Abdou Yaya Sadiakhou',
  },
  fr: {
    metaTitle: 'Bayesian SSH — Station de travail SSH GPUI native, CLI et gouvernance IA',
    metaDescription:
      'Gestionnaire SSH natif en Rust et station de travail GPU Spatial Canvas avec recherche bayésienne, transports cloud, agents MCP sous Landlock, posture post-quantique et Teams chiffré E2E.',
    skipToContent: 'Aller au contenu principal',
    eyebrow: 'v3 · 100 % Rust + GPUI natif',
    title: 'SSH pour les équipes, les flottes et les agents IA.',
    subtitle:
      'Un moteur SQLite local unique pour le CLI bayésien et la station de travail GPU native — transports cloud, agents MCP sous Landlock, posture post-quantique et Teams chiffré de bout en bout.',
    ctaPrimary: 'Démarrer',
    ctaSecondary: 'Connecter un agent IA',
    metrics: [
      { value: '100 % Rust', label: 'GPUI natif — zéro Electron ni WebKit' },
      { value: '28 outils', label: 'Serveur MCP gouverné par politiques' },
      { value: '10 sources', label: 'SSH, AWS, GCP, Azure, K8s, Proxmox…' },
      { value: 'ML-KEM-768', label: 'Préparation post-quantique & audits' },
    ],
    pillarsTitle: 'Quatre piliers, un flux piloté au clavier',
    pillarsSubtitle:
      'Activez uniquement vos modules dans Réglages → Workspace & Deck, ou pilotez tout depuis votre terminal.',
    pillars: [
      {
        title: 'Station de travail GPUI native',
        badge: 'bayesian-ssh-gpui',
        description:
          'Topologie Spatial Canvas, terminaux multi-splits avec diagnostic OSC 133, verrouillage prod Smart Broadcast, SFTP et Dock flottant personnalisable.',
        href: 'workstation/spatial-canvas/',
      },
      {
        title: 'CLI bayésien & routes cloud',
        badge: 'bssh',
        description:
          'Tapez quelques lettres pour vous connecter. Classement contextuel sur SSH direct, bastions, Kerberos, AWS SSM, GCP IAP, Cloudflare, Azure et bssh-mux.',
        href: 'cli/connections-and-search/',
      },
      {
        title: 'bssh AI gouverné par politiques',
        badge: 'MCP + Landlock',
        description:
          'Connectez Claude Code, Codex, Cursor ou Antigravity sans exposer vos clés. Lectures en bac à sable, mutations approuvées par diff exact et reprise de main en direct.',
        href: 'ai/overview/',
      },
      {
        title: 'Teams chiffré & Pair Ops E2E',
        badge: 'Zero-Knowledge E2E',
        description:
          'Partagez vos coffres d’hôtes avec vérification d’empreinte hors bande, journaux d’audit signés et sessions collaboratives Pair Ops chiffrées AES-256-GCM.',
        href: 'teams/overview/',
      },
    ],
    aiHeading: 'Gouvernance IA avec reprise de terminal en direct',
    aiBody:
      'Les agents ne voient jamais vos clés SSH. Les lectures s’exécutent dans une prison Landlock, les modifications attendent votre accord et chaque session peut être reprise en un clic.',
    aiCta: 'Découvrir bssh AI',
    securityHeading: 'La sécurité garantie par l’architecture',
    securityItems: [
      {
        title: 'Clés locales et coffre de mots de passe',
        body: 'Vos clés restent dans votre agent SSH. Les mots de passe sont stockés dans un coffre chiffré par environnement, jamais dans argv ni SQLite.',
      },
      {
        title: 'Posture post-quantique hybride',
        body: 'Suivez la négociation ML-KEM-768 / sntrup761 de votre flotte, signez vos enregistrements et corrigez les permissions ~/.ssh en un clic.',
      },
      {
        title: 'Chaîne de distribution signée',
        body: 'Chaque binaire, paquet .deb/.rpm et install.sh est vérifié via Sigstore cosign et les attestations de provenance GitHub.',
      },
    ],
    footerNote: 'Licence MIT · Conçu en Rust par Abdou Yaya Sadiakhou',
  },
  es: {
    metaTitle: 'Bayesian SSH — Estación de trabajo SSH GPUI nativa, CLI y gobernanza IA',
    metaDescription:
      'Gestor SSH nativo en Rust y estación de trabajo GPU Spatial Canvas con búsqueda bayesiana, transportes cloud, agentes MCP con Landlock, postura post-cuántica y Teams cifrado E2E.',
    skipToContent: 'Saltar al contenido principal',
    eyebrow: 'v3 · 100 % Rust + GPUI nativo',
    title: 'SSH para personas, flotas y agentes de IA.',
    subtitle:
      'Un único motor SQLite local que impulsa el CLI bayesiano y la estación de trabajo GPU nativa, con transportes cloud, agentes MCP con Landlock, preparación post-cuántica y Teams cifrado de extremo a extremo.',
    ctaPrimary: 'Empezar',
    ctaSecondary: 'Conectar un agente IA',
    metrics: [
      { value: '100 % Rust', label: 'GPUI nativo — sin Electron ni WebKit' },
      { value: '28 herramientas', label: 'Servidor MCP gobernado por políticas' },
      { value: '10 fuentes', label: 'SSH, AWS, GCP, Azure, K8s, Proxmox…' },
      { value: 'ML-KEM-768', label: 'Postura post-cuántica y auditorías' },
    ],
    pillarsTitle: 'Cuatro pilares, un flujo centrado en el teclado',
    pillarsSubtitle:
      'Activa solo los módulos que necesitas desde Configuración → Workspace & Deck, o trabaja directamente en tu terminal.',
    pillars: [
      {
        title: 'Estación de trabajo GPUI nativa',
        badge: 'bayesian-ssh-gpui',
        description:
          'Topología Spatial Canvas, terminales divididas con diagnóstico OSC 133, bloqueo de producción en Smart Broadcast, SFTP y Dock flotante personalizable.',
        href: 'workstation/spatial-canvas/',
      },
      {
        title: 'CLI bayesiano y rutas cloud',
        badge: 'bssh',
        description:
          'Escribe parte del nombre y conecta. Clasificación contextual para SSH directo, bastiones, Kerberos, AWS SSM, GCP IAP, Cloudflare, Azure y bssh-mux.',
        href: 'cli/connections-and-search/',
      },
      {
        title: 'bssh AI con políticas y control',
        badge: 'MCP + Landlock',
        description:
          'Conecta Claude Code, Codex, Cursor o Antigravity sin exponer tus claves. Lecturas aisladas, cambios aprobados con diff exacto y toma de control en vivo.',
        href: 'ai/overview/',
      },
      {
        title: 'Teams cifrado y Pair Ops E2E',
        badge: 'Zero-Knowledge E2E',
        description:
          'Comparte bóvedas de hosts con verificación fuera de banda, registros de auditoría firmados y terminales colaborativas Pair Ops con AES-256-GCM.',
        href: 'teams/overview/',
      },
    ],
    aiHeading: 'Gobernanza de IA con relevo de terminal en vivo',
    aiBody:
      'Los agentes nunca acceden a tus claves SSH. Las lecturas corren bajo Landlock, las modificaciones requieren aprobación explícita y puedes tomar el control en un clic.',
    aiCta: 'Explorar bssh AI',
    securityHeading: 'Seguridad aplicada por arquitectura',
    securityItems: [
      {
        title: 'Claves locales y bóveda de contraseñas',
        body: 'Las claves SSH permanecen en tu agente local. Las contraseñas viven en una bóveda cifrada por entorno, nunca en argv ni SQLite.',
      },
      {
        title: 'Preparación post-cuántica híbrida',
        body: 'Supervisa la negociación ML-KEM-768 / sntrup761 en tu flota, firma grabaciones y corrige permisos ~/.ssh en un clic.',
      },
      {
        title: 'Cadena de suministro firmada',
        body: 'Cada binario, paquete .deb/.rpm e install.sh está respaldado por firmas Sigstore cosign y atestaciones de procedencia.',
      },
    ],
    footerNote: 'Licencia MIT · Desarrollado en Rust por Abdou Yaya Sadiakhou',
  },
  'zh-cn': {
    metaTitle: 'Bayesian SSH — 原生 GPUI SSH 工作站、CLI 与 AI 策略治理',
    metaDescription:
      '纯 Rust 打造的 SSH 会话管理器与 GPU 加速空间工作站，集成贝叶斯模糊搜索、多云传输、Landlock 沙箱 AI 代理治理、后量子混合加密与端到端加密团队协作。',
    skipToContent: '跳至主要内容',
    eyebrow: 'v3 · 纯 Rust + 原生 GPUI',
    title: '面向开发者、服务器集群与 AI 代理的 SSH。',
    subtitle:
      '单一本地 SQLite 引擎同时驱动贝叶斯模糊 CLI 与 GPU 加速空间工作站——内置云端传输、Landlock 沙箱 MCP 代理治理、混合后量子就绪检测与端到端加密团队协作。',
    ctaPrimary: '快速开始',
    ctaSecondary: '接入 AI 代理',
    metrics: [
      { value: '100% Rust', label: '原生 GPUI — 无 Electron 或 WebKit' },
      { value: '28 个工具', label: '策略驱动的 MCP AI 代理网关' },
      { value: '10 种来源', label: 'SSH、AWS、GCP、Azure、K8s、Proxmox' },
      { value: 'ML-KEM-768', label: '后量子混合密钥就绪与安全审计' },
    ],
    pillarsTitle: '四大核心能力，全键盘高效协同',
    pillarsSubtitle:
      '可在“设置 → Workspace & Deck”中按需开关模块与自定义 Dock，或在终端中通过 bssh CLI 完成一切操作。',
    pillars: [
      {
        title: '原生 GPUI 空间工作站',
        badge: 'bayesian-ssh-gpui',
        description:
          'Spatial Canvas 拓扑画布、支持 OSC 133 一键诊断的多分屏终端、生产锁保护的智能广播、SFTP 与可定制悬浮 Dock。',
        href: 'workstation/spatial-canvas/',
      },
      {
        title: '贝叶斯 CLI 与多云路由',
        badge: 'bssh',
        description:
          '输入片段即连目标主机。基于频率、近期访问与上下文排序，统一支持直连、跳板机、Kerberos、AWS SSM、GCP IAP、Cloudflare、Azure 与 bssh-mux。',
        href: 'cli/connections-and-search/',
      },
      {
        title: '策略治理的 bssh AI',
        badge: 'MCP + Landlock',
        description:
          '安全接入 Claude Code、Codex、Cursor 或 Antigravity。AST 静态分析自动放行只读命令，变更操作需精确 Diff 审批，并支持一键接管实时终端。',
        href: 'ai/overview/',
      },
      {
        title: '端到端加密 Teams 与 Pair Ops',
        badge: '零知识 E2E',
        description:
          '通过带外指纹验证共享加密主机库，提供签名审计日志、无人值守团队代理以及 AES-256-GCM 加密的 Pair Ops 实时协作终端。',
        href: 'teams/overview/',
      },
    ],
    aiHeading: 'AI 代理策略治理与实时终端接管',
    aiBody:
      'AI 代理永远接触不到你的 SSH 私钥。只读检查运行在 Landlock 沙箱内，任何变更均需人工确认精确差异，随时可一键接管会话。',
    aiCta: '了解 bssh AI',
    securityHeading: '架构级安全保障，而非口头约定',
    securityItems: [
      {
        title: '本地密钥与加密密码库',
        body: 'SSH 私钥始终留在本地代理中；纯密码主机使用按环境隔离的加密凭据库，绝不写入命令行参数、SQLite 或团队同步数据。',
      },
      {
        title: '混合后量子密码就绪',
        body: '实时监测集群 ML-KEM-768 / sntrup761 协商状态，为录像提供混合签名验证，并支持一键修复 ~/.ssh 权限。',
      },
      {
        title: '全链路签名发布',
        body: '所有二进制、.deb/.rpm 安装包与 install.sh 均附带 Sigstore 无密钥 cosign 签名与 GitHub 构建溯源证明。',
      },
    ],
    footerNote: 'MIT 开源协议 · 由 Abdou Yaya Sadiakhou 使用 Rust 构建',
  },
};
