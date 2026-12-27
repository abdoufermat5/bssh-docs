export function TerminalMock() {
  return (
    <div className="grid grid-cols-1 gap-3 p-4 lg:grid-cols-2">
      {/* Pane 1 */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0A0C10]">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#11151C] px-3 py-2 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#5AD48A]" />
            <span className="font-semibold text-[#ECEFF4]">web-prod-01</span>
            <span className="rounded bg-[#67A89E]/20 px-1.5 py-0.5 text-[10px] text-[#9ED4CB]">
              PQ
            </span>
          </div>
          <span className="rounded border border-[#F87171]/30 bg-[#F87171]/10 px-1.5 py-0.5 text-[10px] text-[#FCA5A5]">
            PROD LOCKED
          </span>
        </div>
        <div className="space-y-2 p-3.5 font-mono text-xs leading-relaxed text-[#D7DDE8]">
          <div>
            <span className="text-[#67A89E]">deploy@web-prod-01</span>{' '}
            <span className="text-[#96A0B3]">/srv/api</span> $ systemctl reload nginx
          </div>
          <div className="rounded-md border border-[#F87171]/30 bg-[#F87171]/10 px-2.5 py-2 text-[11px] text-[#FCA5A5]">
            <div>nginx: [emerg] invalid parameter &quot;http3&quot; in /etc/nginx/sites-enabled/api.conf:14</div>
            <div className="mt-1.5 flex items-center justify-between border-t border-[#F87171]/20 pt-1.5">
              <span>OSC 133 · exit 1</span>
              <span className="rounded bg-[#ECEFF4] px-2 py-0.5 text-[10px] font-semibold text-[#090B0F]">
                1-Click Diagnose
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pane 2 */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0A0C10]">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#11151C] px-3 py-2 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#5AD48A]" />
            <span className="font-semibold text-[#ECEFF4]">web-prod-02</span>
            <span className="rounded bg-[#67A89E]/20 px-1.5 py-0.5 text-[10px] text-[#9ED4CB]">
              PQ
            </span>
          </div>
          <span className="rounded bg-[#5AD48A]/15 px-1.5 py-0.5 text-[10px] text-[#86EFAC]">
            REC · 02:14
          </span>
        </div>
        <div className="space-y-2 p-3.5 font-mono text-xs leading-relaxed text-[#D7DDE8]">
          <div>
            <span className="text-[#67A89E]">deploy@web-prod-02</span>{' '}
            <span className="text-[#96A0B3]">/srv/api</span> $ journalctl -u api -n 3 --no-pager
          </div>
          <div className="text-[11px] text-[#96A0B3]">
            <div>17:22:01 api[4412]: TLS handshake ok (x25519mlkem768)</div>
            <div>17:22:02 api[4412]: GET /healthz 200 1.2ms</div>
            <div>17:22:04 api[4412]: bssh-mux session attached (2 panes)</div>
          </div>
          <div className="rounded-md border border-[#EAB308]/30 bg-[#EAB308]/10 px-2.5 py-1.5 text-[11px] text-[#FDE047]">
            Smart Broadcast: divergence detected vs web-prod-01 (diff ready)
          </div>
        </div>
      </div>
    </div>
  );
}
