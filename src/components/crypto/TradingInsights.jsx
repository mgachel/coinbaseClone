import CircleProgress from "../common/CircleProgress";
import { StatLabel } from "../common/Stat";

export default function TradingInsights() {
  return (
    <div className="p-5 md:border-r border-gray-200 border-b md:border-b-0">
      <h2 className="text-[15px] font-bold mb-4">Trading Insights</h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-4">
        <div className="flex flex-col gap-1">
          <StatLabel>Buyer Ratio</StatLabel>
          <CircleProgress pct={76} />
        </div>
        <div className="flex flex-col gap-1">
          <StatLabel>Buyers</StatLabel>
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold">37K</span>
            <span className="text-xs font-semibold text-green-600">↗ 0.32%</span>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <StatLabel>Sellers</StatLabel>
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold">14K</span>
            <span className="text-xs font-semibold text-red-600">↘ 2.41%</span>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <StatLabel>Traders</StatLabel>
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold">48K</span>
            <span className="text-xs font-semibold text-red-600">↘ 0.46%</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 col-span-2">
          <StatLabel>Searched</StatLabel>
          <span className="text-sm font-semibold">8.8K</span>
        </div>
      </div>
    </div>
  );
}
