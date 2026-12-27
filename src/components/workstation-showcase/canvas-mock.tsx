export function CanvasMock() {
  return (
    <div className="grid grid-cols-1 gap-3 p-4 lg:grid-cols-12">
      {/* Spatial Topology Graph */}
      <div className="rounded-xl border border-white/10 bg-[#0D1017] p-4 lg:col-span-8">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-wider text-[#96A0B3] uppercase">
            Spatial Topology · prod-eu
          </span>
          <span className="rounded-md border border-[#67A89E]/30 bg-[#67A89E]/10 px-2 py-0.5 font-mono text-[10px] text-[#9ED4CB]">
            4 active routes · ML-KEM-768
          </span>
        </div>

        <svg
          viewBox="0 0 600 220"
          className="h-auto w-full"
          role="img"
          aria-label="Spatial Canvas topology linking Local Workstation through Bastion EU to web-prod-01, prod-eks, and db-primary"
        >
          {/* Connection edges */}
          <path d="M126 110 C180 110, 190 110, 232 110" stroke="#67A89E" strokeWidth="1.75" fill="none" />
          <path d="M366 110 C405 110, 412 46, 444 46" stroke="#67A89E" strokeWidth="1.5" fill="none" />
          <path d="M366 110 C405 110, 412 110, 444 110" stroke="#7E97B5" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
          <path d="M366 110 C405 110, 412 174, 444 174" stroke="#BFA06A" strokeWidth="1.5" fill="none" />

          {/* Edge labels */}
          <text x="178" y="99" fill="#96A0B3" fontSize="9.5" textAnchor="middle" fontFamily="monospace">
            Jump · PQ
          </text>
          <text x="405" y="65" fill="#9ED4CB" fontSize="9" textAnchor="middle" fontFamily="monospace">
            SSH
          </text>
          <text x="405" y="102" fill="#9FB6D1" fontSize="9" textAnchor="middle" fontFamily="monospace">
            K8S
          </text>
          <text x="405" y="162" fill="#D9C192" fontSize="9" textAnchor="middle" fontFamily="monospace">
            -L 5432
          </text>

          {/* Local node */}
          <g transform="translate(14, 82)">
            <rect width="112" height="56" rx="10" fill="#131822" stroke="#2B3548" />
            <text x="12" y="21" fill="#67A89E" fontSize="9" fontWeight="600" fontFamily="monospace">
              LOCAL
            </text>
            <text x="12" y="38" fill="#ECEFF4" fontSize="11.5" fontWeight="600">
              workstation
            </text>
          </g>

          {/* Bastion node */}
          <g transform="translate(232, 82)">
            <rect width="134" height="56" rx="10" fill="#151C26" stroke="#67A89E" strokeWidth="1.2" />
            <text x="12" y="21" fill="#67A89E" fontSize="9" fontWeight="600" fontFamily="monospace">
              JUMP · PQ
            </text>
            <text x="12" y="38" fill="#ECEFF4" fontSize="11.5" fontWeight="600">
              bastion-eu-1
            </text>
          </g>

          {/* Target 1 */}
          <g transform="translate(444, 18)">
            <rect width="142" height="54" rx="10" fill="#131822" stroke="#2D3B4D" />
            <text x="12" y="20" fill="#5AD48A" fontSize="9" fontWeight="600" fontFamily="monospace">
              SSH · LIVE
            </text>
            <text x="12" y="37" fill="#ECEFF4" fontSize="11.5" fontWeight="600">
              web-prod-01
            </text>
          </g>

          {/* Target 2 */}
          <g transform="translate(444, 83)">
            <rect width="142" height="54" rx="10" fill="#131822" stroke="#2D3B4D" />
            <text x="12" y="20" fill="#9FB6D1" fontSize="9" fontWeight="600" fontFamily="monospace">
              K8S · EXEC
            </text>
            <text x="12" y="37" fill="#ECEFF4" fontSize="11.5" fontWeight="600">
              api-pod-7f9c
            </text>
          </g>

          {/* Target 3 */}
          <g transform="translate(444, 148)">
            <rect width="142" height="54" rx="10" fill="#131822" stroke="#2D3B4D" />
            <text x="12" y="20" fill="#D9C192" fontSize="9" fontWeight="600" fontFamily="monospace">
              SSM · ZERO-IP
            </text>
            <text x="12" y="37" fill="#ECEFF4" fontSize="11.5" fontWeight="600">
              db-primary
            </text>
          </g>
        </svg>
      </div>

      {/* Extended Bayesian Radar */}
      <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#11151C] p-4 lg:col-span-4">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-wider text-[#96A0B3] uppercase">
              Bayesian Radar
            </span>
            <span className="font-mono text-[11px] font-semibold text-[#67A89E]">94%</span>
          </div>
          <p className="mt-2.5 text-sm font-semibold text-[#ECEFF4]">web-prod-01</p>
          <p className="mt-1 font-mono text-[11px] text-[#96A0B3]">
            deploy@10.24.0.14 via bastion-eu-1
          </p>
          <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 font-mono text-[11px] text-[#B8C2D4]">
            <div>
              <span className="text-[#67A89E]">tunnel</span> 5432 → 127.0.0.1:5432
            </div>
            <div>
              <span className="text-[#67A89E]">cwd</span> /srv/api/current
            </div>
            <div>
              <span className="text-[#67A89E]">why</span> UTC 16–20 · repo match
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-lg bg-[#E8ECF1] px-3 py-2 text-xs font-semibold text-[#0B0D11]">
          <span>Launch Predicted Stack</span>
          <span className="font-mono text-[10px]">↵</span>
        </div>
      </div>
    </div>
  );
}
