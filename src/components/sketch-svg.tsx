import type { ReactNode } from 'react';

export type SketchTone = 'neutral' | 'sage' | 'ok' | 'warn' | 'danger';

const TONE_STROKE: Record<SketchTone, string> = {
  neutral: 'var(--color-fd-muted-foreground)',
  sage: 'var(--color-bssh-sage)',
  ok: 'var(--color-bssh-ok)',
  warn: 'var(--color-bssh-warn)',
  danger: 'var(--color-bssh-danger)',
};

const TONE_TEXT: Record<SketchTone, string> = {
  neutral: 'var(--color-fd-foreground)',
  sage: 'var(--color-bssh-sage)',
  ok: 'var(--color-bssh-ok)',
  warn: 'var(--color-bssh-warn)',
  danger: 'var(--color-bssh-danger)',
};

/** Deterministic pseudo-random wobble in [-amp, +amp] so SSR and client match identically. */
function jitter(seed: number, amp = 1.2): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return ((x - Math.floor(x)) * 2 - 1) * amp;
}

/** Builds a hand-drawn rounded rectangle path with subtle Excalidraw-like bow. */
function roughRectPath(x: number, y: number, w: number, h: number, r: number, seed: number): string {
  const cr = Math.min(r, w / 4, h / 4);
  const j = (k: number, a = 1.1) => jitter(seed + k * 7.3, a);
  const mxTop = x + w * 0.5 + j(1, 0.9);
  const myTop = y + j(2, 1.1);
  const mxRight = x + w + j(3, 1.1);
  const myRight = y + h * 0.5 + j(4, 0.9);
  const mxBot = x + w * 0.5 + j(5, 0.9);
  const myBot = y + h + j(6, 1.1);
  const mxLeft = x + j(7, 1.1);
  const myLeft = y + h * 0.5 + j(8, 0.9);

  return [
    `M ${(x + cr + j(9, 0.6)).toFixed(1)} ${(y + j(10, 0.6)).toFixed(1)}`,
    `Q ${mxTop.toFixed(1)} ${myTop.toFixed(1)} ${(x + w - cr + j(11, 0.6)).toFixed(1)} ${(y + j(12, 0.6)).toFixed(1)}`,
    `Q ${(x + w + j(13, 0.5)).toFixed(1)} ${(y + j(14, 0.5)).toFixed(1)} ${(x + w + j(15, 0.6)).toFixed(1)} ${(y + cr + j(16, 0.6)).toFixed(1)}`,
    `Q ${mxRight.toFixed(1)} ${myRight.toFixed(1)} ${(x + w + j(17, 0.6)).toFixed(1)} ${(y + h - cr + j(18, 0.6)).toFixed(1)}`,
    `Q ${(x + w + j(19, 0.5)).toFixed(1)} ${(y + h + j(20, 0.5)).toFixed(1)} ${(x + w - cr + j(21, 0.6)).toFixed(1)} ${(y + h + j(22, 0.6)).toFixed(1)}`,
    `Q ${mxBot.toFixed(1)} ${myBot.toFixed(1)} ${(x + cr + j(23, 0.6)).toFixed(1)} ${(y + h + j(24, 0.6)).toFixed(1)}`,
    `Q ${(x + j(25, 0.5)).toFixed(1)} ${(y + h + j(26, 0.5)).toFixed(1)} ${(x + j(27, 0.6)).toFixed(1)} ${(y + h - cr + j(28, 0.6)).toFixed(1)}`,
    `Q ${mxLeft.toFixed(1)} ${myLeft.toFixed(1)} ${(x + j(29, 0.6)).toFixed(1)} ${(y + cr + j(30, 0.6)).toFixed(1)}`,
    `Q ${(x + j(31, 0.5)).toFixed(1)} ${(y + j(32, 0.5)).toFixed(1)} ${(x + cr + j(33, 0.6)).toFixed(1)} ${(y + j(34, 0.6)).toFixed(1)}`,
    'Z',
  ].join(' ');
}

function roughDiamondPath(cx: number, cy: number, rx: number, ry: number, seed: number): string {
  const j = (k: number, a = 1.0) => jitter(seed + k * 5.7, a);
  const top = [cx + j(1, 0.7), cy - ry + j(2, 0.7)];
  const right = [cx + rx + j(3, 0.7), cy + j(4, 0.7)];
  const bot = [cx + j(5, 0.7), cy + ry + j(6, 0.7)];
  const left = [cx - rx + j(7, 0.7), cy + j(8, 0.7)];

  return [
    `M ${top[0].toFixed(1)} ${top[1].toFixed(1)}`,
    `Q ${((top[0] + right[0]) / 2 + j(9)).toFixed(1)} ${((top[1] + right[1]) / 2 + j(10)).toFixed(1)} ${right[0].toFixed(1)} ${right[1].toFixed(1)}`,
    `Q ${((right[0] + bot[0]) / 2 + j(11)).toFixed(1)} ${((right[1] + bot[1]) / 2 + j(12)).toFixed(1)} ${bot[0].toFixed(1)} ${bot[1].toFixed(1)}`,
    `Q ${((bot[0] + left[0]) / 2 + j(13)).toFixed(1)} ${((bot[1] + left[1]) / 2 + j(14)).toFixed(1)} ${left[0].toFixed(1)} ${left[1].toFixed(1)}`,
    `Q ${((left[0] + top[0]) / 2 + j(15)).toFixed(1)} ${((left[1] + top[1]) / 2 + j(16)).toFixed(1)} ${top[0].toFixed(1)} ${top[1].toFixed(1)}`,
    'Z',
  ].join(' ');
}

export function SketchCanvas({
  id,
  title,
  subtitle,
  width = 880,
  height = 330,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  width?: number;
  height?: number;
  children: ReactNode;
}) {
  return (
    <figure className="not-prose my-7 overflow-hidden rounded-xl border border-[var(--color-bssh-hairline)] bg-[var(--color-bssh-surface)] shadow-xs">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-bssh-hairline)] px-4 py-2.5">
        <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[var(--color-bssh-sage)]">
          {title}
        </span>
        <span className="text-[12px] text-fd-muted-foreground">{subtitle}</span>
      </div>
      <div className="overflow-x-auto px-3 py-3 sm:px-4 sm:py-4">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`${title} — ${subtitle}`}
          className="mx-auto block h-auto w-full min-w-[640px] max-w-[880px] select-none"
        >
          <defs>
            <pattern id={`${id}-dots`} width="18" height="18" patternUnits="userSpaceOnUse">
              <circle
                cx="1.5"
                cy="1.5"
                r="0.9"
                fill="var(--color-fd-muted-foreground)"
                fillOpacity="0.18"
              />
            </pattern>
            {(['neutral', 'sage', 'ok', 'warn', 'danger'] as SketchTone[]).map((tone) => (
              <pattern
                key={tone}
                id={`${id}-hatch-${tone}`}
                width="9"
                height="9"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(32)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="9"
                  stroke={TONE_STROKE[tone]}
                  strokeWidth="1.2"
                  strokeOpacity={tone === 'neutral' ? '0.07' : '0.13'}
                />
              </pattern>
            ))}
          </defs>
          <rect
            x="2"
            y="2"
            width={width - 4}
            height={height - 4}
            rx="10"
            fill={`url(#${id}-dots)`}
          />
          {children}
        </svg>
      </div>
    </figure>
  );
}

export function SketchZone({
  x,
  y,
  w,
  h,
  label,
  tone = 'neutral',
  seed = 10,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  tone?: SketchTone;
  seed?: number;
}) {
  const stroke = TONE_STROKE[tone];
  return (
    <g>
      <path
        d={roughRectPath(x, y, w, h, 12, seed)}
        fill={stroke}
        fillOpacity="0.035"
        stroke={stroke}
        strokeOpacity="0.38"
        strokeWidth="1.35"
        strokeDasharray="6 5"
        strokeLinecap="round"
      />
      <text
        x={x + 12}
        y={y + 18}
        fill={TONE_TEXT[tone]}
        fillOpacity="0.85"
        fontSize="10.5"
        fontWeight="600"
        fontFamily="var(--font-mono)"
        letterSpacing="0.04em"
      >
        {label.toUpperCase()}
      </text>
    </g>
  );
}

export function SketchBox({
  canvasId,
  x,
  y,
  w,
  h,
  title,
  sub,
  tag,
  tone = 'neutral',
  hatch = false,
  dashed = false,
  seed = 1,
}: {
  canvasId: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  tag?: string;
  tone?: SketchTone;
  hatch?: boolean;
  dashed?: boolean;
  seed?: number;
}) {
  const stroke = TONE_STROKE[tone];
  const primary = roughRectPath(x, y, w, h, 10, seed);
  const ghost = roughRectPath(x + 0.6, y + 0.5, w - 0.8, h - 0.6, 10, seed + 91);
  const cx = x + w / 2;
  const titleY = sub ? (tag ? y + h * 0.53 : y + h * 0.43) : tag ? y + h * 0.62 : y + h * 0.54;
  const subY = tag ? y + h * 0.78 : y + h * 0.72;

  return (
    <g>
      <path d={primary} fill="var(--color-fd-card)" />
      {hatch && <path d={primary} fill={`url(#${canvasId}-hatch-${tone})`} />}
      {!hatch && tone !== 'neutral' && <path d={primary} fill={stroke} fillOpacity="0.065" />}
      <path
        d={primary}
        fill="none"
        stroke={stroke}
        strokeOpacity={tone === 'neutral' ? '0.62' : '0.88'}
        strokeWidth="1.6"
        strokeDasharray={dashed ? '6 4' : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {!dashed && (
        <path
          d={ghost}
          fill="none"
          stroke={stroke}
          strokeOpacity={tone === 'neutral' ? '0.24' : '0.35'}
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {tag && (
        <text
          x={cx}
          y={y + 18}
          textAnchor="middle"
          fill={TONE_TEXT[tone]}
          fontSize="9.5"
          fontWeight="600"
          fontFamily="var(--font-mono)"
          letterSpacing="0.04em"
        >
          {tag}
        </text>
      )}
      <text
        x={cx}
        y={titleY}
        textAnchor="middle"
        fill="var(--color-fd-foreground)"
        fontSize="12.5"
        fontWeight="600"
        fontFamily="var(--font-sans)"
      >
        {title}
      </text>
      {sub && (
        <text
          x={cx}
          y={subY}
          textAnchor="middle"
          fill="var(--color-fd-muted-foreground)"
          fontSize="10.5"
          fontFamily="var(--font-mono)"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

export function SketchDiamond({
  canvasId,
  cx,
  cy,
  rx,
  ry,
  title,
  sub,
  tone = 'warn',
  seed = 40,
}: {
  canvasId: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  title: string;
  sub?: string;
  tone?: SketchTone;
  seed?: number;
}) {
  const stroke = TONE_STROKE[tone];
  const primary = roughDiamondPath(cx, cy, rx, ry, seed);
  const ghost = roughDiamondPath(cx + 0.5, cy + 0.5, rx - 0.8, ry - 0.8, seed + 57);
  return (
    <g>
      <path d={primary} fill="var(--color-fd-card)" />
      <path d={primary} fill={`url(#${canvasId}-hatch-${tone})`} />
      <path
        d={primary}
        fill="none"
        stroke={stroke}
        strokeOpacity="0.9"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={ghost}
        fill="none"
        stroke={stroke}
        strokeOpacity="0.34"
        strokeWidth="1.0"
        strokeLinecap="round"
      />
      <text
        x={cx}
        y={sub ? cy - 2 : cy + 4}
        textAnchor="middle"
        fill="var(--color-fd-foreground)"
        fontSize="11.5"
        fontWeight="600"
        fontFamily="var(--font-sans)"
      >
        {title}
      </text>
      {sub && (
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          fill="var(--color-fd-muted-foreground)"
          fontSize="9.5"
          fontFamily="var(--font-mono)"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

export function SketchArrow({
  x1,
  y1,
  x2,
  y2,
  bend = 0,
  label,
  labelDx = 0,
  labelDy = -8,
  tone = 'neutral',
  dashed = false,
  seed = 70,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  bend?: number;
  label?: string;
  labelDx?: number;
  labelDy?: number;
  tone?: SketchTone;
  dashed?: boolean;
  seed?: number;
}) {
  const stroke = TONE_STROKE[tone];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = (x1 + x2) / 2 + nx * bend + jitter(seed + 1, 1.0);
  const cy = (y1 + y2) / 2 + ny * bend + jitter(seed + 2, 1.0);

  // Tangent at the end of quadratic bezier (cx, cy) -> (x2, y2)
  const angle = Math.atan2(y2 - cy, x2 - cx);
  const headLen = 8.5;
  const spread = 0.46;
  const hx1 = x2 - headLen * Math.cos(angle - spread);
  const hy1 = y2 - headLen * Math.sin(angle - spread);
  const hx2 = x2 - headLen * Math.cos(angle + spread);
  const hy2 = y2 - headLen * Math.sin(angle + spread);

  const labelX = 0.25 * x1 + 0.5 * cx + 0.25 * x2 + labelDx;
  const labelY = 0.25 * y1 + 0.5 * cy + 0.25 * y2 + labelDy;

  const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  const dGhost = `M ${(x1 + 0.4).toFixed(1)} ${(y1 + 0.4).toFixed(1)} Q ${(cx + jitter(seed + 5, 1.1)).toFixed(1)} ${(cy + jitter(seed + 6, 1.1)).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;

  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeOpacity={tone === 'neutral' ? '0.68' : '0.88'}
        strokeWidth="1.6"
        strokeDasharray={dashed ? '5 4' : undefined}
        strokeLinecap="round"
      />
      {!dashed && (
        <path
          d={dGhost}
          fill="none"
          stroke={stroke}
          strokeOpacity="0.24"
          strokeWidth="1.0"
          strokeLinecap="round"
        />
      )}
      <path
        d={`M ${hx1.toFixed(1)} ${hy1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${hx2.toFixed(1)} ${hy2.toFixed(1)}`}
        fill="none"
        stroke={stroke}
        strokeOpacity={tone === 'neutral' ? '0.78' : '0.95'}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {label && (
        <g>
          <rect
            x={labelX - Math.max(26, label.length * 3.6 + 8)}
            y={labelY - 10}
            width={Math.max(52, label.length * 7.2 + 16)}
            height={17}
            rx={5}
            fill="var(--color-fd-background)"
            fillOpacity="0.92"
            stroke={stroke}
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <text
            x={labelX}
            y={labelY + 2}
            textAnchor="middle"
            fill={tone === 'neutral' ? 'var(--color-fd-muted-foreground)' : TONE_TEXT[tone]}
            fontSize="9.8"
            fontWeight="600"
            fontFamily="var(--font-mono)"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
}
