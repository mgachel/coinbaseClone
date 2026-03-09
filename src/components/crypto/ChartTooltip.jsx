export default function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-lg px-3 py-1.5 shadow-lg text-xs font-semibold text-gray-800">
      GHS {payload[0].value.toLocaleString()}
    </div>
  );
}
