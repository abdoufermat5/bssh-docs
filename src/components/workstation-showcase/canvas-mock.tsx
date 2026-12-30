import type { Locale } from '@/lib/i18n';

const CANVAS_ARIA_LABEL: Record<Locale, string> = {
  en: 'Spatial Canvas topology linking Local Workstation through Bastion EU to web-prod-01, api-pod-7f9c, and db-primary',
  fr: 'Topologie Spatial Canvas reliant la station locale via Bastion EU à web-prod-01, api-pod-7f9c et db-primary',
  es: 'Topología Spatial Canvas conectando la estación local a través de Bastion EU con web-prod-01, api-pod-7f9c y db-primary',
  'zh-cn': 'Spatial Canvas 拓扑图：从本地工作站经由 Bastion EU 连接到 web-prod-01、api-pod-7f9c 和 db-primary',
};

export function CanvasMock({ locale = 'en' }: { locale?: Locale }) {
  return (
    <div className="grid grid-cols-1 divide-y divide-white/[0.06] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
      {/* Spatial Topology Graph */}
      <div className="p-5 lg:col-span-8">
        <div className="mb-4 flex items-center justify-between font-mono text-[10.5px]">
          <span className="tracking-[0.08em] text-[#7f8a9b] uppercase">
            Topology · prod-eu
          </span>
          <span className="text-[#9ED4CB]">4 active routes · ML-KEM-768</span>
        </div>

        <svg
          viewBox="0 0 640 228"
          className="h-auto w-full"
          role="img"
          aria-label={CANVAS_ARIA_LABEL[locale] ?? CANVAS_ARIA_LABEL.en}
        >
          {/* Base connection edges */}
          <path d="M126 114 L224 114" stroke="rgba(103,168,158,0.45)" strokeWidth="1.5" fill="none" />
          <path
            d="M360 114 C408 114, 412 44, 476 44"
            stroke="rgba(103,168,158,0.45)"
            strokeWidth="1.4"
            fill="none"
          />
          <path
            d="M360 114 L476 114"
            stroke="rgba(126,151,181,0.45)"
            strokeWidth="1.35"
            fill="none"
          />
          <path
            d="M360 114 C408 114, 412 184, 476 184"
            stroke="rgba(191,160,106,0.45)"
            strokeWidth="1.4"
            fill="none"
          />
          {/* Animated data-flow pulses */}
          <path d="M126 114 L224 114" stroke="#8ad2c6" strokeWidth="1.6" fill="none" className="bssh-flow-line" />
          <path
            d="M360 114 C408 114, 412 44, 476 44"
            stroke="#8ad2c6"
            strokeWidth="1.5"
            fill="none"
            className="bssh-flow-line"
          />
          <path
            d="M360 114 L476 114"
            stroke="#a9c2e0"
            strokeWidth="1.45"
            fill="none"
            className="bssh-flow-line-slow"
          />
          <path
            d="M360 114 C408 114, 412 184, 476 184"
            stroke="#e8cf9d"
            strokeWidth="1.5"
            fill="none"
            className="bssh-flow-line-slow"
          />

          {/* Edge labels positioned cleanly in clear whitespace */}
          <text
            x="175"
            y="102"
            fill="#8f9aa9"
            fontSize="9.5"
            textAnchor="middle"
            fontFamily="var(--font-mono)"
          >
            Jump · PQ
          </text>
          <text
            x="436"
            y="34"
            fill="#9ED4CB"
            fontSize="9"
            textAnchor="middle"
            fontFamily="var(--font-mono)"
          >
            SSH
          </text>
          <text
            x="436"
            y="104"
            fill="#9FB6D1"
            fontSize="9"
            textAnchor="middle"
            fontFamily="var(--font-mono)"
          >
            K8S
          </text>
          <text
            x="436"
            y="200"
            fill="#D9C192"
            fontSize="9"
            textAnchor="middle"
            fontFamily="var(--font-mono)"
          >
            -L 5432
          </text>

          {/* Local node */}
          <g transform="translate(10, 86)">
            <rect width="116" height="56" rx="8" fill="#10141b" stroke="rgba(234,238,244,0.12)" />
            <text
              x="14"
              y="22"
              fill="#67A89E"
              fontSize="9"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              LOCAL
            </text>
            <text x="14" y="40" fill="#EAEEF4" fontSize="12" fontWeight="500">
              workstation
            </text>
          </g>

          {/* Bastion node */}
          <g transform="translate(224, 86)">
            <rect
              width="136"
              height="56"
              rx="8"
              fill="#121821"
              stroke="rgba(103,168,158,0.55)"
              strokeWidth="1.2"
            />
            <text
              x="14"
              y="22"
              fill="#67A89E"
              fontSize="9"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              JUMP · PQ
            </text>
            <text x="14" y="40" fill="#EAEEF4" fontSize="12" fontWeight="500">
              bastion-eu-1
            </text>
          </g>

          {/* Target 1 */}
          <g transform="translate(476, 16)">
            <rect width="152" height="54" rx="8" fill="#10141b" stroke="rgba(234,238,244,0.11)" />
            <text
              x="14"
              y="21"
              fill="#5AD48A"
              fontSize="9"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              SSH · LIVE
            </text>
            <text x="14" y="39" fill="#EAEEF4" fontSize="12" fontWeight="500">
              web-prod-01
            </text>
          </g>

          {/* Target 2 */}
          <g transform="translate(476, 87)">
            <rect width="152" height="54" rx="8" fill="#10141b" stroke="rgba(234,238,244,0.11)" />
            <text
              x="14"
              y="21"
              fill="#9FB6D1"
              fontSize="9"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              K8S · EXEC
            </text>
            <text x="14" y="39" fill="#EAEEF4" fontSize="12" fontWeight="500">
              api-pod-7f9c
            </text>
          </g>

          {/* Target 3 */}
          <g transform="translate(476, 158)">
            <rect width="152" height="54" rx="8" fill="#10141b" stroke="rgba(234,238,244,0.11)" />
            <text
              x="14"
              y="21"
              fill="#D9C192"
              fontSize="9"
              fontWeight="600"
              fontFamily="var(--font-mono)"
            >
              SSM · ZERO-IP
            </text>
            <text x="14" y="39" fill="#EAEEF4" fontSize="12" fontWeight="500">
              db-primary
            </text>
          </g>
        </svg>
      </div>

      {/* Extended Bayesian Radar */}
      <div className="flex flex-col justify-between bg-white/[0.02] p-5 lg:col-span-4">
        <div>
          <div className="flex items-center justify-between font-mono text-[10.5px]">
            <span className="tracking-[0.08em] text-[#7f8a9b] uppercase">Bayesian Radar</span>
            <span className="font-medium text-[#67A89E]">94%</span>
          </div>
          <p className="mt-3 text-[0.95rem] font-semibold text-[#eaeef4]">web-prod-01</p>
          <p className="mt-1 font-mono text-[11px] text-[#7f8a9b]">
            deploy@10.24.0.14 via bastion-eu-1
          </p>
          <dl className="mt-4 space-y-2 border-t border-white/[0.07] pt-4 font-mono text-[11px]">
            <div className="flex justify-between gap-2">
              <dt className="text-[#67A89E]">tunnel</dt>
              <dd className="text-[#c5cfdd]">5432 → localhost</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#67A89E]">cwd</dt>
              <dd className="text-[#c5cfdd]">/srv/api/current</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#67A89E]">why</dt>
              <dd className="text-[#c5cfdd]">UTC 16–20 · repo</dd>
            </div>
          </dl>
        </div>
        <div className="mt-5 flex items-center justify-between rounded-lg bg-[#eaeef4] px-3.5 py-2 text-xs font-medium text-[#0a0c10]">
          <span>Launch predicted stack</span>
          <span className="font-mono text-[10px]">↵</span>
        </div>
      </div>
    </div>
  );
}
