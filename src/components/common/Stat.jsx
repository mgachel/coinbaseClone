export function StatLabel({ children }) {
  return (
    <span className="text-[11px] font-semibold text-gray-500 underline decoration-dotted underline-offset-2 cursor-help uppercase tracking-wide">
      {children}
    </span>
  );
}

export default function Stat({ label, value, change, neg }) {
  return (
    <div className="flex flex-col gap-1">
      <StatLabel>{label}</StatLabel>
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-sm font-semibold text-gray-900">{value}</span>
        {change && (
          <span className={`text-xs font-semibold ${neg ? "text-red-600" : "text-green-600"}`}>
            {neg ? "↘" : "↗"} {change}
          </span>
        )}
      </div>
    </div>
  );
}
