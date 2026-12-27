export function PairOpsMock() {
  const peers = [
    { name: 'abdou (Host)', device: 'fp:8a31…c90e', role: 'Owner', color: 'text-[#9ED4CB] bg-[#67A89E]/15' },
    { name: 'sara@ops', device: 'fp:4d19…b21a', role: 'CoPilot · 12m', color: 'text-[#FDE047] bg-[#EAB308]/15' },
    { name: 'kenji@sre', device: 'fp:7c04…f18d', role: 'Read-Only', color: 'text-[#CBD5E1] bg-white/10' },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 p-4 lg:grid-cols-12">
      <div className="rounded-xl border border-white/10 bg-[#0D1017] p-4 lg:col-span-7">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#96A0B3] uppercase">
            Pair Ops E2E Room
          </span>
          <span className="rounded-full border border-[#67A89E]/40 bg-[#67A89E]/15 px-2 py-0.5 font-mono text-[10px] text-[#9ED4CB]">
            AES-256-GCM · Blind Relay
          </span>
        </div>
        <div className="mt-3 rounded-lg border border-white/10 bg-[#11151C] px-3 py-2 font-mono text-xs text-[#ECEFF4]">
          bssh-pair://team-core/room-7f2a9c
        </div>
        <div className="mt-3 space-y-2">
          {peers.map((peer) => (
            <div
              key={peer.name}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-[#11151C] px-3 py-2 text-xs"
            >
              <div>
                <div className="font-medium text-[#ECEFF4]">{peer.name}</div>
                <div className="font-mono text-[10px] text-[#96A0B3]">{peer.device}</div>
              </div>
              <span className={`rounded-md px-2 py-0.5 font-mono text-[10px] ${peer.color}`}>
                {peer.role}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#11151C] p-4 lg:col-span-5">
        <div>
          <span className="font-mono text-[11px] text-[#96A0B3] uppercase">
            Zero-Knowledge Controls
          </span>
          <ul className="mt-3 space-y-2 text-xs text-[#B8C2D4]">
            <li>• Peers join read-only by default</li>
            <li>• CoPilot write grants auto-expire</li>
            <li>• Relay forwards opaque ciphertext only</li>
            <li>• Teams vault synced with hybrid PQC keys</li>
          </ul>
        </div>
        <div className="mt-4 rounded-lg border border-[#F87171]/40 bg-[#F87171]/15 px-3 py-2 text-center font-mono text-xs font-semibold text-[#FCA5A5]">
          Revoke All CoPilot Input
        </div>
      </div>
    </div>
  );
}
