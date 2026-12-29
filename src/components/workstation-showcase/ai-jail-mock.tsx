export function AiJailMock() {
  return (
    <div className="grid grid-cols-1 divide-y divide-white/[0.06] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
      <div className="space-y-4 p-5 lg:col-span-7">
        <div className="flex items-center justify-between font-mono text-[10.5px]">
          <span className="tracking-[0.08em] text-[#7f8a9b] uppercase">
            MCP Session · Claude Code
          </span>
          <span className="text-[#9ED4CB]">Landlock V6</span>
        </div>

        <div className="space-y-1 border-b border-white/[0.06] pb-3.5 font-mono text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#eaeef4]">journalctl -u nginx -n 50</span>
            <span className="text-[10.5px] text-[#78d89b]">allow</span>
          </div>
          <p className="text-[11px] text-[#7f8a9b]">AST verified read-only · 0.4ms</p>
        </div>

        <div className="space-y-1.5 font-mono text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#eaeef4]">systemctl reload nginx</span>
            <span className="text-[10.5px] text-[#e5b84b]">approval required</span>
          </div>
          <p className="text-[11px] text-[#7f8a9b]">
            web-prod-01 · profile: operate · scope: service reload
          </p>
          <div className="mt-3 flex flex-wrap gap-2 pt-1.5 font-sans">
            <span className="rounded-md bg-[#eaeef4] px-3 py-1.5 text-[11px] font-medium text-[#0a0c10]">
              Approve once
            </span>
            <span className="rounded-md border border-white/12 px-3 py-1.5 text-[11px] text-[#eaeef4]">
              Take over terminal
            </span>
            <span className="px-2 py-1.5 text-[11px] text-[#f07d7d]">Deny</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between bg-white/[0.02] p-5 lg:col-span-5">
        <div>
          <span className="font-mono text-[10.5px] tracking-[0.08em] text-[#7f8a9b] uppercase">
            Exact diff
          </span>
          <pre className="mt-3 overflow-x-auto font-mono text-[11.5px] leading-[1.75]">
            <span className="text-[#7f8a9b]">/etc/nginx/sites-enabled/api.conf{'\n'}</span>
            <span className="text-[#f07d7d]">- listen 443 ssl http3;{'\n'}</span>
            <span className="text-[#78d89b]">+ listen 443 ssl;{'\n'}</span>
            <span className="text-[#78d89b]">+ http2 on;</span>
          </pre>
        </div>
        <div className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[10.5px] text-[#7f8a9b]">
          Audit · <span className="text-[#cfd7e3]">ed25519:9f4c…e81a</span>
        </div>
      </div>
    </div>
  );
}
