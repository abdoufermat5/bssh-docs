import type { Locale } from '@/lib/i18n';

export type WorkflowVariant = 'scheduler' | 'ai-mcp' | 'ai-assistant' | 'routing' | 'teams';

export interface SchedulerCopy {
  title: string;
  subtitle: string;
  triggersZone: string;
  inAppTitle: string;
  inAppSub: string;
  osTimerTitle: string;
  osTimerSub: string;
  manualTitle: string;
  manualSub: string;
  engineTag: string;
  engineTitle: string;
  engineSub: string;
  guardTitle: string;
  guardSub: string;
  allowLabel: string;
  blockLabel: string;
  execTag: string;
  execTitle: string;
  execSub: string;
  blockedTitle: string;
  blockedSub: string;
  logsTitle: string;
  logsSub: string;
  notifyTitle: string;
  notifySub: string;
}

export interface AiMcpCopy {
  title: string;
  subtitle: string;
  agentTag: string;
  agentTitle: string;
  agentSub: string;
  jailZone: string;
  astTitle: string;
  astSub: string;
  decisionTitle: string;
  decisionSub: string;
  readonlyLabel: string;
  mutateLabel: string;
  approveTitle: string;
  approveSub: string;
  execTag: string;
  execTitle: string;
  execSub: string;
  handoffTitle: string;
  handoffSub: string;
}

export interface AiAssistantCopy {
  title: string;
  subtitle: string;
  termTag: string;
  termTitle: string;
  termSub: string;
  redactTag: string;
  redactTitle: string;
  redactSub: string;
  llmTag: string;
  llmTitle: string;
  llmSub: string;
  gateTitle: string;
  gateSub: string;
  autoLabel: string;
  askLabel: string;
  currentTitle: string;
  currentSub: string;
  dedicatedTitle: string;
  dedicatedSub: string;
}

export interface RoutingCopy {
  title: string;
  subtitle: string;
  clientTag: string;
  clientTitle: string;
  clientSub: string;
  transportsZone: string;
  sshTitle: string;
  sshSub: string;
  cloudTitle: string;
  cloudSub: string;
  infraTitle: string;
  infraSub: string;
  targetTag: string;
  targetTitle: string;
  targetSub: string;
  muxTitle: string;
  muxSub: string;
}

export interface TeamsCopy {
  title: string;
  subtitle: string;
  deviceTag: string;
  deviceTitle: string;
  deviceSub: string;
  relayTag: string;
  relayTitle: string;
  relaySub: string;
  peerTag: string;
  peerTitle: string;
  peerSub: string;
  pairZone: string;
  pairFlowLabel: string;
  readOnlyTitle: string;
  readOnlySub: string;
  copilotTitle: string;
  copilotSub: string;
  revokeTitle: string;
  revokeSub: string;
}

export interface AllWorkflowCopy {
  scheduler: SchedulerCopy;
  'ai-mcp': AiMcpCopy;
  'ai-assistant': AiAssistantCopy;
  routing: RoutingCopy;
  teams: TeamsCopy;
}

export const WORKFLOW_COPY: Record<Locale, AllWorkflowCopy> = {
  en: {
    scheduler: {
      title: 'Scheduler Workflow',
      subtitle: 'Triggers → SQLite leases → Guardrails → Targets → Logs & Alerts',
      triggersZone: 'Triggers',
      inAppTitle: 'In-App Runner',
      inAppSub: 'While GPUI is open',
      osTimerTitle: 'OS Timer / Daemon',
      osTimerSub: 'systemd · launchd',
      manualTitle: 'Manual / MCP',
      manualSub: 'Run Now · Dry Run',
      engineTag: 'SQLITE ENGINE',
      engineTitle: 'Scheduler Core',
      engineSub: 'Cron · Preset · Once',
      guardTitle: 'Guardrails',
      guardSub: 'Prod & Destr?',
      allowLabel: 'allow',
      blockLabel: 'blocked',
      execTag: 'PARALLEL RUN',
      execTitle: 'Target Execution',
      execSub: 'SSH · PQC · Backup',
      blockedTitle: 'Audit (Blocked)',
      blockedSub: 'Zero mutations',
      logsTitle: 'Logs & AI Diagnosis',
      logsSub: 'stdout · stderr · fix',
      notifyTitle: 'Alerts & Webhooks',
      notifySub: 'OS · Slack · ntfy',
    },
    'ai-mcp': {
      title: 'MCP Governance & Handoff',
      subtitle: 'Zero SSH key exposure · Landlock V6 · Exact-diff approval',
      agentTag: '28 MCP TOOLS',
      agentTitle: 'AI Agent Client',
      agentSub: 'Claude · Codex · Cursor',
      jailZone: 'Landlock V6 Sandbox',
      astTitle: 'Shell AST Analyzer',
      astSub: 'Parse & classify',
      decisionTitle: 'Read-Only?',
      decisionSub: 'Policy gate',
      readonlyLabel: 'yes (auto)',
      mutateLabel: 'mutation',
      approveTitle: 'AI Jail Approval',
      approveSub: 'Exact diff · Allow/Deny',
      execTag: 'LOCAL AUTH',
      execTitle: 'SSH Execution',
      execSub: 'Agent · Vault · Krb5',
      handoffTitle: 'Live Handoff & Audit',
      handoffSub: 'Take Over PTY · Signed',
    },
    'ai-assistant': {
      title: 'In-Session AI Assistant',
      subtitle: 'OSC 133 context → Secret redaction → BYOK stream → Dual-session gate',
      termTag: 'TERMINAL FOCUS',
      termTitle: 'Live GPU PTY',
      termSub: 'OSC 133 · Tail',
      redactTag: 'MANDATORY',
      redactTitle: 'Secret Redactor',
      redactSub: 'Regex · Keys · Vault',
      llmTag: 'GENAI 0.7 BYOK',
      llmTitle: 'Cloud / Local LLM',
      llmSub: 'SSE stream · Tools',
      gateTitle: 'Safety Gate',
      gateSub: 'AST + Policy',
      autoLabel: 'ReadOnly ≤6',
      askLabel: 'Approval Card',
      currentTitle: 'Current Session',
      currentSub: 'Pauses on typing',
      dedicatedTitle: 'Dedicated Agent Tab',
      dedicatedSub: 'Parallel PTY',
    },
    routing: {
      title: 'Multi-Hop & Cloud Routing',
      subtitle: 'Zero-public-IP transports unified under one Bayesian search',
      clientTag: 'BAYESIAN RANK',
      clientTitle: 'bssh / GPUI',
      clientSub: 'Keys · Vault · Krb5',
      transportsZone: 'Unified Transport Layer',
      sshTitle: 'Direct & Bastions',
      sshSub: 'ML-KEM-768 · Jump',
      cloudTitle: 'Cloud Relays',
      cloudSub: 'ssm · iap · az · cf',
      infraTitle: 'Infra Consoles',
      infraSub: 'pve · vsphere · k8s',
      targetTag: 'PRIVATE FLEET',
      targetTitle: 'Target Hosts',
      targetSub: 'SSH · Exec · SFTP',
      muxTitle: 'bssh-mux Daemon',
      muxSub: 'Survives sleep/VPN',
    },
    teams: {
      title: 'Zero-Knowledge Teams & Pair Ops',
      subtitle: 'End-to-end encrypted host sync and blind collaborative terminals',
      deviceTag: 'LOCAL KEYS',
      deviceTitle: 'Your Device',
      deviceSub: 'ML-KEM-768 + Ed25519',
      relayTag: 'CIPHERTEXT ONLY',
      relayTitle: 'Zero-Knowledge Relay',
      relaySub: 'Cannot decrypt data',
      peerTag: 'TOFU VERIFIED',
      peerTitle: 'Teammates',
      peerSub: 'Pinned fingerprint',
      pairZone: 'Pair Ops E2E Room (AES-256-GCM)',
      pairFlowLabel: 'Blind frames',
      readOnlyTitle: 'Read-Only Default',
      readOnlySub: 'View live PTY',
      copilotTitle: 'Timed CoPilot',
      copilotSub: 'Explicit grant',
      revokeTitle: 'Instant Revoke',
      revokeSub: '1-click lock',
    },
  },
  fr: {
    scheduler: {
      title: 'Flux Scheduler',
      subtitle: 'Déclencheurs → Baux SQLite → Garde-fous → Cibles → Logs & Alertes',
      triggersZone: 'Déclencheurs',
      inAppTitle: 'Runner intégré',
      inAppSub: 'Quand GPUI est ouvert',
      osTimerTitle: 'Timer OS / Démon',
      osTimerSub: 'systemd · launchd',
      manualTitle: 'Manuel / MCP',
      manualSub: 'Run Now · Dry Run',
      engineTag: 'MOTEUR SQLITE',
      engineTitle: 'Cœur Scheduler',
      engineSub: 'Cron · Preset · Once',
      guardTitle: 'Garde-fous',
      guardSub: 'Prod / Destr ?',
      allowLabel: 'autorisé',
      blockLabel: 'bloqué',
      execTag: 'EXÉCUTION PARALLÈLE',
      execTitle: 'Cibles Fleet',
      execSub: 'SSH · PQC · Backup',
      blockedTitle: 'Audit (Bloqué)',
      blockedSub: 'Zéro mutation',
      logsTitle: 'Logs & Diagnostic IA',
      logsSub: 'stdout · stderr · fix',
      notifyTitle: 'Alertes & Webhooks',
      notifySub: 'OS · Slack · ntfy',
    },
    'ai-mcp': {
      title: 'Gouvernance MCP & Reprise',
      subtitle: 'Zéro clé SSH exposée · Landlock V6 · Approbation sur diff exact',
      agentTag: '28 OUTILS MCP',
      agentTitle: 'Agent IA Externe',
      agentSub: 'Claude · Codex · Cursor',
      jailZone: 'Bac à sable Landlock V6',
      astTitle: 'Analyseur AST Shell',
      astSub: 'Parse & classe',
      decisionTitle: 'Lecture seule ?',
      decisionSub: 'Politique',
      readonlyLabel: 'oui (auto)',
      mutateLabel: 'mutation',
      approveTitle: 'Approbation AI Jail',
      approveSub: 'Diff exact · Oui/Non',
      execTag: 'AUTH LOCALE',
      execTitle: 'Exécution SSH',
      execSub: 'Agent · Vault · Krb5',
      handoffTitle: 'Reprise & Audit signé',
      handoffSub: 'Take Over · Ed25519',
    },
    'ai-assistant': {
      title: 'Assistant IA en session',
      subtitle: 'Contexte OSC 133 → Masquage secrets → Stream BYOK → Double session',
      termTag: 'TERMINAL FOCUS',
      termTitle: 'PTY GPU Actif',
      termSub: 'OSC 133 · Sortie',
      redactTag: 'OBLIGATOIRE',
      redactTitle: 'Masquage Secrets',
      redactSub: 'Regex · Clés · Vault',
      llmTag: 'GENAI 0.7 BYOK',
      llmTitle: 'LLM Cloud / Local',
      llmSub: 'Stream SSE · Outils',
      gateTitle: 'Garde-fou',
      gateSub: 'AST + Règles',
      autoLabel: 'Lecture ≤6',
      askLabel: 'Carte validation',
      currentTitle: 'Session courante',
      currentSub: 'Pause si frappe',
      dedicatedTitle: 'Onglet Agent dédié',
      dedicatedSub: 'PTY parallèle',
    },
    routing: {
      title: 'Routage Multi-Sauts & Cloud',
      subtitle: 'Transports sans IP publique unifiés sous la recherche bayésienne',
      clientTag: 'SCORE BAYÉSIEN',
      clientTitle: 'bssh / GPUI',
      clientSub: 'Clés · Vault · Krb5',
      transportsZone: 'Couche de transport unifiée',
      sshTitle: 'Direct & Bastions',
      sshSub: 'ML-KEM-768 · Jump',
      cloudTitle: 'Relais Cloud',
      cloudSub: 'ssm · iap · az · cf',
      infraTitle: 'Consoles Infra',
      infraSub: 'pve · vsphere · k8s',
      targetTag: 'FLOTTE PRIVÉE',
      targetTitle: 'Hôtes cibles',
      targetSub: 'SSH · Exec · SFTP',
      muxTitle: 'Démon bssh-mux',
      muxSub: 'Survit veille/VPN',
    },
    teams: {
      title: 'Teams Zero-Knowledge & Pair Ops',
      subtitle: 'Synchronisation chiffrée de bout en bout et terminaux collaboratifs opaques',
      deviceTag: 'CLÉS LOCALES',
      deviceTitle: 'Votre appareil',
      deviceSub: 'ML-KEM-768 + Ed25519',
      relayTag: 'CHIFFRÉ UNIQUEMENT',
      relayTitle: 'Relais Zero-Knowledge',
      relaySub: 'Ne peut rien déchiffrer',
      peerTag: 'VÉRIFIÉ TOFU',
      peerTitle: 'Coéquipiers',
      peerSub: 'Empreinte épinglée',
      pairZone: 'Salon Pair Ops E2E (AES-256-GCM)',
      pairFlowLabel: 'Trames opaques',
      readOnlyTitle: 'Lecture par défaut',
      readOnlySub: 'Vue PTY temps réel',
      copilotTitle: 'CoPilot temporaire',
      copilotSub: 'Accord explicite',
      revokeTitle: 'Révocation 1 clic',
      revokeSub: 'Verrou immédiat',
    },
  },
  es: {
    scheduler: {
      title: 'Flujo del Scheduler',
      subtitle: 'Disparadores → SQLite → Guardarraíles → Objetivos → Logs y Alertas',
      triggersZone: 'Disparadores',
      inAppTitle: 'Runner integrado',
      inAppSub: 'Con GPUI abierto',
      osTimerTitle: 'Timer SO / Demonio',
      osTimerSub: 'systemd · launchd',
      manualTitle: 'Manual / MCP',
      manualSub: 'Run Now · Dry Run',
      engineTag: 'MOTOR SQLITE',
      engineTitle: 'Núcleo Scheduler',
      engineSub: 'Cron · Preset · Once',
      guardTitle: 'Guardarraíl',
      guardSub: '¿Prod / Destr?',
      allowLabel: 'permitido',
      blockLabel: 'bloqueado',
      execTag: 'EJECUCIÓN PARALELA',
      execTitle: 'Ejecución Fleet',
      execSub: 'SSH · PQC · Backup',
      blockedTitle: 'Auditoría (Bloq.)',
      blockedSub: 'Cero mutaciones',
      logsTitle: 'Logs y Diagnóstico IA',
      logsSub: 'stdout · stderr · fix',
      notifyTitle: 'Alertas y Webhooks',
      notifySub: 'SO · Slack · ntfy',
    },
    'ai-mcp': {
      title: 'Gobernanza MCP y Traspaso',
      subtitle: 'Cero exposición de claves · Landlock V6 · Aprobación por diff exacto',
      agentTag: '28 HERRAMIENTAS',
      agentTitle: 'Agente IA Externo',
      agentSub: 'Claude · Codex · Cursor',
      jailZone: 'Sandbox Landlock V6',
      astTitle: 'Analizador AST Shell',
      astSub: 'Analiza y clasifica',
      decisionTitle: '¿Solo lectura?',
      decisionSub: 'Política',
      readonlyLabel: 'sí (auto)',
      mutateLabel: 'mutación',
      approveTitle: 'Aprobación AI Jail',
      approveSub: 'Diff exacto · Sí/No',
      execTag: 'AUTH LOCAL',
      execTitle: 'Ejecución SSH',
      execSub: 'Agent · Vault · Krb5',
      handoffTitle: 'Traspaso y Auditoría',
      handoffSub: 'Take Over · Firmado',
    },
    'ai-assistant': {
      title: 'Asistente IA en sesión',
      subtitle: 'Contexto OSC 133 → Censura secretos → Stream BYOK → Doble sesión',
      termTag: 'TERMINAL FOCUS',
      termTitle: 'PTY GPU Activo',
      termSub: 'OSC 133 · Salida',
      redactTag: 'OBLIGATORIO',
      redactTitle: 'Censura Secretos',
      redactSub: 'Regex · Claves · Vault',
      llmTag: 'GENAI 0.7 BYOK',
      llmTitle: 'LLM Cloud / Local',
      llmSub: 'Stream SSE · Tools',
      gateTitle: 'Puerta Segura',
      gateSub: 'AST + Reglas',
      autoLabel: 'Lectura ≤6',
      askLabel: 'Tarjeta aprob.',
      currentTitle: 'Sesión actual',
      currentSub: 'Pausa al escribir',
      dedicatedTitle: 'Pestaña Agente',
      dedicatedSub: 'PTY paralelo',
    },
    routing: {
      title: 'Enrutamiento Multi-Salto y Cloud',
      subtitle: 'Transportes sin IP pública unificados bajo búsqueda bayesiana',
      clientTag: 'RANK BAYESIANO',
      clientTitle: 'bssh / GPUI',
      clientSub: 'Claves · Vault · Krb5',
      transportsZone: 'Capa de transporte unificada',
      sshTitle: 'Directo y Bastiones',
      sshSub: 'ML-KEM-768 · Jump',
      cloudTitle: 'Relés Cloud',
      cloudSub: 'ssm · iap · az · cf',
      infraTitle: 'Consolas Infra',
      infraSub: 'pve · vsphere · k8s',
      targetTag: 'FLOTA PRIVADA',
      targetTitle: 'Hosts objetivo',
      targetSub: 'SSH · Exec · SFTP',
      muxTitle: 'Demonio bssh-mux',
      muxSub: 'Resiste suspensión',
    },
    teams: {
      title: 'Teams Zero-Knowledge y Pair Ops',
      subtitle: 'Sincronización cifrada extremo a extremo y terminales colaborativas ciegas',
      deviceTag: 'CLAVES LOCALES',
      deviceTitle: 'Tu dispositivo',
      deviceSub: 'ML-KEM-768 + Ed25519',
      relayTag: 'SOLO CIFRADO',
      relayTitle: 'Relé Zero-Knowledge',
      relaySub: 'No puede descifrar',
      peerTag: 'TOFU VERIFICADO',
      peerTitle: 'Compañeros',
      peerSub: 'Huella fijada',
      pairZone: 'Sala Pair Ops E2E (AES-256-GCM)',
      pairFlowLabel: 'Tramas ciegas',
      readOnlyTitle: 'Solo lectura inicial',
      readOnlySub: 'Ver PTY en vivo',
      copilotTitle: 'CoPilot temporal',
      copilotSub: 'Permiso explícito',
      revokeTitle: 'Revocación 1 clic',
      revokeSub: 'Bloqueo inmediato',
    },
  },
  'zh-cn': {
    scheduler: {
      title: 'Scheduler 调度工作流',
      subtitle: '触发器 → SQLite 调度核心 → 安全闸门 → 并行执行 → 日志与告警',
      triggersZone: '触发来源',
      inAppTitle: '内置运行器',
      inAppSub: 'GPUI 运行期间',
      osTimerTitle: '系统定时器 / 守护',
      osTimerSub: 'systemd · launchd',
      manualTitle: '手动 / MCP',
      manualSub: 'Run Now · Dry Run',
      engineTag: 'SQLITE 引擎',
      engineTitle: 'Scheduler 核心',
      engineSub: 'Cron · 预设 · 单次',
      guardTitle: '安全闸门',
      guardSub: '生产/高危?',
      allowLabel: '放行',
      blockLabel: '拦截',
      execTag: '并行执行',
      execTitle: '目标集群执行',
      execSub: 'SSH · PQC · 备份',
      blockedTitle: '审计拦截记录',
      blockedSub: '零变更',
      logsTitle: '日志与 AI 诊断',
      logsSub: 'stdout · stderr · 修复',
      notifyTitle: '通知与 Webhook',
      notifySub: '桌面 · Slack · ntfy',
    },
    'ai-mcp': {
      title: 'MCP 治理与实时接管流程',
      subtitle: '零私钥暴露 · Landlock V6 本地沙箱 · 精确 Diff 审批',
      agentTag: '28 个 MCP 工具',
      agentTitle: '外部 AI 代理',
      agentSub: 'Claude · Codex · Cursor',
      jailZone: 'Landlock V6 沙箱',
      astTitle: 'Shell AST 解析器',
      astSub: '语法解析与分级',
      decisionTitle: '是否只读?',
      decisionSub: '策略闸门',
      readonlyLabel: '是 (自动)',
      mutateLabel: '变更操作',
      approveTitle: 'AI Jail 审批',
      approveSub: '精确 Diff · 批/拒',
      execTag: '本地鉴权',
      execTitle: 'SSH 远程执行',
      execSub: 'Agent · 密码库 · Krb5',
      handoffTitle: '实时接管与签名审计',
      handoffSub: '接管 PTY · Ed25519',
    },
    'ai-assistant': {
      title: '会话内 AI 助手数据流',
      subtitle: 'OSC 133 上下文 → 强制脱敏 → BYOK 流式输出 → 双会话安全执行',
      termTag: 'TERMINAL FOCUS',
      termTitle: '实时 GPU 终端',
      termSub: 'OSC 133 · 输出尾',
      redactTag: '强制脱敏',
      redactTitle: '凭据脱敏层',
      redactSub: '正则 · 密钥 · 密码库',
      llmTag: 'GENAI 0.7 BYOK',
      llmTitle: '云端 / 本地模型',
      llmSub: 'SSE 流式 · 工具调用',
      gateTitle: '安全闸门',
      gateSub: 'AST + 策略',
      autoLabel: '只读 ≤6 步',
      askLabel: '审批卡片',
      currentTitle: '当前终端会话',
      currentSub: '人工输入自动暂停',
      dedicatedTitle: '独立代理标签页',
      dedicatedSub: '并行 PTY',
    },
    routing: {
      title: '多跳与云端零公网路由',
      subtitle: '统一在贝叶斯搜索之下的多云与基础设施直连通道',
      clientTag: '贝叶斯排序',
      clientTitle: 'bssh / GPUI',
      clientSub: '密钥 · 密码库 · Krb5',
      transportsZone: '统一传输与跳板层',
      sshTitle: '直连与跳板机',
      sshSub: 'ML-KEM-768 · Jump',
      cloudTitle: '云端零公网中继',
      cloudSub: 'ssm · iap · az · cf',
      infraTitle: '虚拟化与容器控制台',
      infraSub: 'pve · vsphere · k8s',
      targetTag: '内网集群',
      targetTitle: '目标主机群',
      targetSub: 'SSH · Exec · SFTP',
      muxTitle: 'bssh-mux 守护进程',
      muxSub: '断网休眠自动恢复',
    },
    teams: {
      title: '零知识团队同步与 Pair Ops',
      subtitle: '端到端加密主机库同步与盲转发协同终端',
      deviceTag: '本地密钥',
      deviceTitle: '您的设备',
      deviceSub: 'ML-KEM-768 + Ed25519',
      relayTag: '仅存密文',
      relayTitle: '零知识中继服务器',
      relaySub: '服务端无法解密',
      peerTag: 'TOFU 指纹校验',
      peerTitle: '已验证队友',
      peerSub: '带外固定指纹',
      pairZone: 'Pair Ops 端到端协作房间 (AES-256-GCM)',
      pairFlowLabel: '加密盲帧',
      readOnlyTitle: '默认只读观看',
      readOnlySub: '实时同步画面',
      copilotTitle: '限时协同输入',
      copilotSub: '显式授权',
      revokeTitle: '一键即时撤销',
      revokeSub: '立即恢复只读',
    },
  },
};
