export default function CircleProgress({ pct }) {
  const r = 30;
  const circ = 2 * Math.PI * r;
  return (
    <div className="relative w-[72px] h-[72px]">
      <svg width="72" height="72" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="36" cy="36" r={r} strokeWidth="5" stroke="#e5e7eb" fill="none" />
        <circle
          cx="36" cy="36" r={r} strokeWidth="5" stroke="#2563eb" fill="none"
          strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-gray-700">
        {pct}%
      </span>
    </div>
  );
}
