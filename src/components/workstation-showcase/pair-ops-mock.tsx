export function PairOpsMock() {
  const peers = [
    { name: 'abdou', device: 'fp:8a31…c90e', role: 'Owner', tone: 'text-[#9ED4CB]' },
    { name: 'sara@ops', device: 'fp:4d19…b21a', role: 'CoPilot · 12m', tone: 'text-[#e5b84b]' },
    { name: 'kenji@sre', device: 'fp:7c04…f18d', role: 'Read-only', tone: 'text-[#8f9aa9]' },
  ];

  return (
    <div className="grid grid-cols-1 divide-y divide-white/[0.06] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
      <div className="p-5 lg:col-span-7">
        <div className="flex items-center justify-between font-mono text-[10.5px]">
          <span className="tracking-[0.08em] text-[#7f8a9b] uppercase">Pair Ops Room</span>
          <span className="text-[#9ED4CB]">AES-256-GCM</span>
        </div>
        <p className="mt-3 font-mono text-xs text-[#eaeef4]">
          bssh-pair://team-core/room-7f2a9c
        </p>
        <div className="mt-4 divide-y divide-white/[0.06] border-t border-white/[0.06]">
          {peers.map((peer) => (
            <div key={peer.name} className="flex items-center justify-between py-2.5 text-xs">
              <div>
                <div className="font-medium text-[#eaeef4]">{peer.name}</div>
                <div className="font-mono text-[10.5px] text-[#7f8a9b]">{peer.device}</div>
              </div>
              <span className={`font-mono text-[11px] ${peer.tone}`}>{peer.role}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between bg-white/[0.02] p-5 lg:col-span-5">
        <div>
          <span className="font-mono text-[10.5px] tracking-[0.08em] text-[#7f8a9b] uppercase">
            Zero-knowledge controls
          </span>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#a8b3c2]">
            <li>Peers join read-only by default</li>
            <li>CoPilot write grants auto-expire</li>
            <li>Relay forwards opaque ciphertext only</li>
            <li>Teams vault synced with hybrid PQC keys</li>
          </ul>
        </div>
        <div className="mt-5 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#f07d7d]">
          Revoke all CoPilot input →
        </div>
      </div>
    </div>
  );
}
