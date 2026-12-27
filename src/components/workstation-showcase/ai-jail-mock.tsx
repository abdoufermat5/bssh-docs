export function AiJailMock() {
  return (
    <div className="grid grid-cols-1 gap-3 p-4 lg:grid-cols-12">
      <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#0D1017] p-4 lg:col-span-7">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#96A0B3] uppercase">
            MCP Session · Claude Code
          </span>
          <span className="rounded-full border border-[#67A89E]/40 bg-[#67A89E]/15 px-2 py-0.5 font-mono text-[10px] text-[#9ED4CB]">
            Landlock V6 Active
          </span>
        </div>

        <div className="rounded-lg border border-white/10 bg-[#11151C] p-3 font-mono text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[#ECEFF4]">journalctl -u nginx -n 50</span>
            <span className="rounded bg-[#5AD48A]/15 px-1.5 py-0.5 text-[10px] text-[#86EFAC]">
              ALLOW · read-only
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[#96A0B3]">
            AST analyzer verified zero mutations · 0.4ms
          </p>
        </div>

        <div className="rounded-lg border border-[#EAB308]/35 bg-[#171612] p-3 font-mono text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[#ECEFF4]">systemctl reload nginx</span>
            <span className="rounded bg-[#EAB308]/20 px-1.5 py-0.5 text-[10px] text-[#FDE047]">
              PENDING APPROVAL
            </span>
          </div>
          <p className="mt-1 text-[11px] text-[#D4C79B]">
            Target: web-prod-01 · Profile: operate · Scope: service reload
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-md bg-[#E8ECF1] px-2.5 py-1 text-[11px] font-semibold text-[#090B0F]">
              Approve Once
            </span>
            <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-[#ECEFF4]">
              Take Over Terminal
            </span>
            <span className="rounded-md border border-[#F87171]/35 bg-[#F87171]/10 px-2.5 py-1 text-[11px] text-[#FCA5A5]">
              Deny
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#11151C] p-4 lg:col-span-5">
        <div>
          <span className="font-mono text-[11px] text-[#96A0B3] uppercase">
            Exact Change Proposal
          </span>
          <pre className="mt-2.5 overflow-x-auto rounded-lg border border-white/10 bg-[#0A0C10] p-3 font-mono text-[11px] leading-relaxed">
            <span className="text-[#96A0B3]">/etc/nginx/sites-enabled/api.conf{'\n'}</span>
            <span className="text-[#FCA5A5]">- listen 443 ssl http3;{'\n'}</span>
            <span className="text-[#86EFAC]">+ listen 443 ssl;{'\n'}</span>
            <span className="text-[#86EFAC]">+ http2 on;</span>
          </pre>
        </div>
        <div className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[11px] text-[#96A0B3]">
          Signed audit hash · <span className="text-[#ECEFF4]">ed25519:9f4c…e81a</span>
        </div>
      </div>
    </div>
  );
}
