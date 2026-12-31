import type { Locale } from '@/lib/i18n';

interface FlowNode {
  num: string;
  title: string;
  meta: string;
  detail: string;
}

const FLOW_COPY: Record<Locale, Record<'ai' | 'teams', FlowNode[]>> = {
  en: {
    teams: [
      {
        num: '01',
        title: 'Your Device',
        meta: 'Local keys',
        detail: 'X25519 + ML-KEM-768 hybrid wrapping & Ed25519 signing.',
      },
      {
        num: '02',
        title: 'Zero-Knowledge Relay',
        meta: 'Ciphertext only',
        detail: 'Stores encrypted vaults, signed audit entries & blind Pair Ops frames.',
      },
      {
        num: '03',
        title: 'Verified Teammates',
        meta: 'Out-of-band TOFU',
        detail: 'Pin admin fingerprint once, unwrap vault & join AES-256-GCM Pair Ops.',
      },
    ],
    ai: [
      {
        num: '01',
        title: 'MCP Agent',
        meta: '28 tools',
        detail: 'Claude Code, Codex, Cursor, VS Code, omp, Antigravity — zero key access.',
      },
      {
        num: '02',
        title: 'Policy & Landlock Jail',
        meta: 'AST + RBAC',
        detail: 'Shell AST analyzer allows read-only checks; mutations wait for approval.',
      },
      {
        num: '03',
        title: 'Live Handoff & Audit',
        meta: 'Signed log',
        detail: 'Watch live output, take over the PTY in one click, retain signed transcripts.',
      },
    ],
  },
  fr: {
    teams: [
      {
        num: '01',
        title: 'Votre appareil',
        meta: 'Clés locales',
        detail: 'Encapsulation hybride X25519 + ML-KEM-768 et signature Ed25519.',
      },
      {
        num: '02',
        title: 'Relais Zero-Knowledge',
        meta: 'Chiffré uniquement',
        detail: 'Stocke les coffres chiffrés, journaux d’audit signés et trames Pair Ops opaques.',
      },
      {
        num: '03',
        title: 'Coéquipiers vérifiés',
        meta: 'TOFU hors bande',
        detail: 'Épinglez l’empreinte admin une fois, déchiffrez le coffre et rejoignez Pair Ops AES-256-GCM.',
      },
    ],
    ai: [
      {
        num: '01',
        title: 'Agent MCP',
        meta: '28 outils',
        detail: 'Claude Code, Codex, Cursor, VS Code, omp, Antigravity — aucun accès aux clés.',
      },
      {
        num: '02',
        title: 'Politiques & prison Landlock',
        meta: 'AST + RBAC',
        detail: 'L’analyseur AST autorise les lectures ; chaque mutation attend votre approbation.',
      },
      {
        num: '03',
        title: 'Reprise en direct & audit',
        meta: 'Journal signé',
        detail: 'Suivez la sortie en temps réel, reprenez le PTY en un clic et conservez des transcriptions signées.',
      },
    ],
  },
  es: {
    teams: [
      {
        num: '01',
        title: 'Tu dispositivo',
        meta: 'Claves locales',
        detail: 'Envoltorio híbrido X25519 + ML-KEM-768 y firma Ed25519.',
      },
      {
        num: '02',
        title: 'Relé Zero-Knowledge',
        meta: 'Solo texto cifrado',
        detail: 'Almacena bóvedas cifradas, registros de auditoría firmados y tramas Pair Ops opacas.',
      },
      {
        num: '03',
        title: 'Compañeros verificados',
        meta: 'TOFU fuera de banda',
        detail: 'Fija la huella del administrador una vez, abre la bóveda y únete a Pair Ops AES-256-GCM.',
      },
    ],
    ai: [
      {
        num: '01',
        title: 'Agente MCP',
        meta: '28 herramientas',
        detail: 'Claude Code, Codex, Cursor, VS Code, omp, Antigravity — sin acceso a claves.',
      },
      {
        num: '02',
        title: 'Políticas y jaula Landlock',
        meta: 'AST + RBAC',
        detail: 'El analizador AST permite lecturas; las mutaciones esperan aprobación explícita.',
      },
      {
        num: '03',
        title: 'Relevo en vivo y auditoría',
        meta: 'Registro firmado',
        detail: 'Observa la salida en directo, toma el PTY en un clic y conserva transcripciones firmadas.',
      },
    ],
  },
  'zh-cn': {
    teams: [
      {
        num: '01',
        title: '本地设备',
        meta: '本地密钥',
        detail: 'X25519 + ML-KEM-768 混合密钥封装与 Ed25519 签名。',
      },
      {
        num: '02',
        title: '零知识中继',
        meta: '仅存密文',
        detail: '仅存储加密主机库、签名审计条目与盲转发的 Pair Ops 密文帧。',
      },
      {
        num: '03',
        title: '已验证队友',
        meta: '带外 TOFU 验证',
        detail: '一次固定管理员指纹，解封主机库并加入 AES-256-GCM Pair Ops 协作会话。',
      },
    ],
    ai: [
      {
        num: '01',
        title: 'MCP 代理',
        meta: '28 个工具',
        detail: '支持 Claude Code、Codex、Cursor、VS Code、omp 与 Antigravity，零私钥接触。',
      },
      {
        num: '02',
        title: '策略引擎与 Landlock 沙箱',
        meta: 'AST + RBAC',
        detail: 'Shell AST 分析自动放行只读检查；所有变更均等待人工审批。',
      },
      {
        num: '03',
        title: '实时接管与签名审计',
        meta: '签名日志',
        detail: '实时查看输出、一键接管 PTY，并完整留存签名审计记录。',
      },
    ],
  },
};

export function ArchitectureFlow({
  variant,
  locale = 'en',
  headingLevel = 'h3',
}: {
  variant: 'ai' | 'teams';
  locale?: Locale;
  headingLevel?: 'h2' | 'h3';
}) {
  const copy = FLOW_COPY[locale] ?? FLOW_COPY.en;
  const nodes = copy[variant];
  const Heading = headingLevel;

  return (
    <div className="not-prose my-8 grid grid-cols-1 gap-8 border-t border-[var(--color-bssh-hairline)] pt-7 md:grid-cols-3">
      {nodes.map((node) => (
        <div key={node.num} className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2 font-mono text-[11px]">
            <span className="text-[var(--color-bssh-sage)]">{node.num}</span>
            <span className="text-fd-muted-foreground">{node.meta}</span>
          </div>
          <Heading className="mt-1 text-[0.95rem] font-semibold tracking-tight text-fd-foreground">
            {node.title}
          </Heading>
          <p className="text-[0.84rem] leading-relaxed text-fd-muted-foreground">{node.detail}</p>
        </div>
      ))}
    </div>
  );
}
