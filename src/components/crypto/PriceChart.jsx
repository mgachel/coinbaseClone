import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import ChartTooltip from "./ChartTooltip";
import { TIME_LABELS } from "../../data/assetDetailData";

export default function PriceChart({ chartData, period, setPeriod, price, change, changePct }) {
  const isNeg = change < 0;

  return (
    <section className="border-b border-gray-200 pb-6">
      {/* Price header + period buttons */}
      <div className="flex flex-col sm:flex-row items-start justify-between flex-wrap gap-2 mb-2">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-[24px] sm:text-[32px] md:text-[40px] font-bold leading-none tabular-nums text-gray-900">
            GHS {price.toLocaleString("en-GH", { minimumFractionDigits: 2 })}
          </span>
          <span className={`text-[13px] sm:text-[16px] font-semibold flex items-center gap-0.5 ${isNeg ? "text-red-600" : "text-green-600"}`}>
            {isNeg ? "↘" : "↗"}GHS {Math.abs(change).toLocaleString("en-GH", { minimumFractionDigits: 2 })}
            {" "}({Math.abs(changePct).toFixed(2)}%)
          </span>
        </div>
        <div className="flex gap-1">
          {Object.keys(TIME_LABELS).map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                period === p
                  ? "bg-gray-200 text-gray-900"
                  : "text-gray-500 hover:bg-gray-100"
              }`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-[210px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 8, right: 2, left: 2, bottom: 0 }}>
            <defs>
              <linearGradient id="btcGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f7931a" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#f7931a" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <XAxis dataKey="i" hide />
            <YAxis domain={["auto","auto"]} hide />
            <Tooltip content={<ChartTooltip />}
              cursor={{ stroke: "#f7931a", strokeWidth: 1, strokeDasharray: "3 3" }} />
            <Area type="monotone" dataKey="price"
              stroke="#f7931a" strokeWidth={2}
              fill="url(#btcGrad)" dot={false}
              activeDot={{ r: 4, fill: "#f7931a", stroke: "#fff", strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Time axis labels */}
      <div className="flex justify-between text-[11px] text-gray-400 mt-1 px-0.5">
        {(TIME_LABELS[period] || []).map(l => <span key={l}>{l}</span>)}
      </div>
    </section>
  );
}
