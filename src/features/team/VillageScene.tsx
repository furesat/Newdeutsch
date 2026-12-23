/** Maria Alm silueti (kendi çizimimiz): Steinernes Meer, sivri kilise kulesi, ışıklı evler, kar. Süs. */
const FLAKES = Array.from({ length: 26 }, (_, i) => ({ x: (i * 137) % 400, y: (i * 71) % 150, r: 0.8 + ((i * 13) % 10) / 8 }));
const HOUSES = [
  [14, 176, 44, 24], [70, 182, 36, 18], [118, 178, 40, 22], [170, 181, 36, 19], [216, 175, 46, 25], [350, 180, 38, 20],
] as const;

export function VillageScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id="eder-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#10243f" />
          <stop offset="0.65" stopColor="#2f5478" />
          <stop offset="1" stopColor="#c98f6b" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#eder-sky)" />
      <path d="M0 122 30 92 52 100 78 66 104 84 132 52 160 78 186 60 214 86 246 48 276 80 300 64 332 92 362 74 400 106V220H0Z" fill="#6f8aa6" />
      <path d="m78 66 10 7-8 8-10-6Zm54-14 13 12-11 9-13-10Zm54 8 12 11-11 7-11-9Zm60-12 14 14-12 10-13-12Zm54 16 11 10-10 7-11-8Z" fill="#eef4fa" />
      <path d="M0 152c50-28 90-24 140-8s110 10 160-8 70-14 100-4v88H0Z" fill="#23405e" />
      <path d="M0 186c60-16 130-14 200-6s140 6 200-6v46H0Z" fill="#e9f0f7" />
      {HOUSES.map(([x, y, w, h]) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={h} fill="#4a3426" />
          <path d={`M${x - 5} ${y + 1} ${x + w / 2} ${y - 14} ${x + w + 5} ${y + 1}Z`} fill="#f7fafd" />
          {[0.18, 0.44, 0.7].map((k) => (
            <rect key={k} x={x + w * k} y={y + h * 0.35} width="5" height="6" rx="0.8" fill="#ffd27a" />
          ))}
        </g>
      ))}
      {/* Kilise: çok yüksek, sivri kule */}
      <g transform="translate(104 0)">
      <rect x="196" y="166" width="34" height="36" fill="#f3ead9" />
      <path d="M192 167 213 150 234 167Z" fill="#8a3b2e" />
      <rect x="180" y="132" width="16" height="70" fill="#f3ead9" />
      <path d="M178 133 188 58 198 133Z" fill="#8a3b2e" />
      <path d="M188 48v12m-4-7h8" stroke="#ffd27a" strokeWidth="1.6" />
      <circle cx="188" cy="144" r="4" fill="#ffd27a" />
      </g>
      {FLAKES.map((f) => (
        <circle key={`${f.x}-${f.y}`} cx={f.x} cy={f.y} r={f.r} fill="#fff" opacity="0.75" />
      ))}
    </svg>
  );
}
