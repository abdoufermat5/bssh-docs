export function TerminalMock() {
  return (
    <div className="grid grid-cols-1 divide-y divide-white/[0.06] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
      {/* Pane 1 */}
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between border-b border-white/[0.07] pb-2.5 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#5AD48A]" />
            <span className="font-medium text-[#eaeef4]">web-prod-01</span>
            <span className="text-[#67A89E]">PQ</span>
          </div>
          <span className="text-[10px] tracking-wider text-[#f07d7d] uppercase">Prod locked</span>
        </div>
        <div className="space-y-3 font-mono text-[12px] leading-relaxed text-[#cfd7e3]">
          <div>
            <span className="text-[#67A89E]">$</span> systemctl reload nginx
          </div>
          <div className="rounded-lg border border-[#f07d7d]/25 bg-[#f07d7d]/[0.06] px-3.5 py-2.5 text-[11px] text-[#f5b4b4]">
            <div>nginx: [emerg] invalid parameter &quot;http3&quot; in api.conf:14</div>
            <div className="mt-2 flex items-center justify-between border-t border-[#f07d7d]/15 pt-2">
              <span className="text-[#c79595]">OSC 133 · exit 1</span>
              <span className="font-medium text-[#eaeef4]">Diagnose →</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pane 2 */}
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between border-b border-white/[0.07] pb-2.5 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#5AD48A]" />
            <span className="font-medium text-[#eaeef4]">web-prod-02</span>
            <span className="text-[#67A89E]">PQ</span>
          </div>
          <span className="text-[10px] tracking-wider text-[#78d89b] uppercase">Rec · 02:14</span>
        </div>
        <div className="space-y-3 font-mono text-[12px] leading-relaxed text-[#cfd7e3]">
          <div>
            <span className="text-[#67A89E]">$</span> journalctl -u api -n 3 --no-pager
          </div>
          <div className="space-y-1 text-[11px] text-[#8f9aa9]">
            <div>17:22:01 api[4412]: TLS ok (x25519mlkem768)</div>
            <div>17:22:02 api[4412]: GET /healthz 200 1.2ms</div>
            <div>17:22:04 api[4412]: bssh-mux attached (2 panes)</div>
          </div>
          <p className="border-t border-white/[0.06] pt-2.5 text-[11px] text-[#e5b84b]">
            Broadcast divergence detected vs web-prod-01
          </p>
        </div>
      </div>
    </div>
  );
}
