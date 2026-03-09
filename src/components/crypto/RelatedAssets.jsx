import Pill from "../common/Pill";
import {
  POPULAR_CRYPTOS,
  HOW_TO_BUY,
  CONVERSIONS,
  PREDICTION_MARKETS,
  PRICE_PREDICTIONS,
} from "../../data/assetDetailData";

export default function RelatedAssets() {
  return (
    <section className="border-b border-gray-200">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-[180px] flex-shrink-0 pt-6 pb-2 lg:pb-6">
          <h2 className="text-xl font-bold">Related assets</h2>
        </div>
        <div className="flex-1 divide-y divide-gray-200">

          {/* Popular cryptocurrencies */}
          <div className="py-4">
            <h3 className="text-[13px] font-bold mb-3">Popular cryptocurrencies</h3>
            <div className="flex flex-wrap gap-2">
              {POPULAR_CRYPTOS.map(c => (
                <Pill key={c.name} dot={c.color}>{c.name}</Pill>
              ))}
            </div>
          </div>

          {/* Learn how to buy */}
          <div className="py-4">
            <h3 className="text-[13px] font-bold mb-3">Learn how to buy popular cryptocurrencies</h3>
            <div className="flex flex-wrap gap-2">
              {HOW_TO_BUY.map(n => (
                <Pill key={n} dot="#374151">How to buy {n}</Pill>
              ))}
            </div>
          </div>

          {/* Most popular conversions */}
          <div className="py-4">
            <h3 className="text-[13px] font-bold mb-3">Most popular conversions</h3>
            <div className="flex flex-wrap gap-2">
              {CONVERSIONS.map(([a, b]) => (
                <Pill key={`${a}-${b}`} dot="#3b82f6">{a} - {b}</Pill>
              ))}
            </div>
          </div>

          {/* Popular prediction markets */}
          <div className="py-4">
            <h3 className="text-[13px] font-bold mb-3">Popular prediction markets</h3>
            <div className="flex flex-wrap gap-2">
              {PREDICTION_MARKETS.map(m => (
                <Pill key={m} dot="#f97316">{m}</Pill>
              ))}
            </div>
          </div>

          {/* Popular price predictions */}
          <div className="py-4">
            <h3 className="text-[13px] font-bold mb-3">Popular price predictions</h3>
            <div className="flex flex-wrap gap-2">
              {PRICE_PREDICTIONS.map(m => (
                <Pill key={m} dot="#eab308">{m}</Pill>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
