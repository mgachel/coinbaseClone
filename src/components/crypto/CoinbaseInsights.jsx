export default function CoinbaseInsights() {
  return (
    <section className="border-b border-gray-200">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-[180px] flex-shrink-0 pt-6 pb-2 lg:pb-6">
          <h2 className="text-xl font-bold">Coinbase insights</h2>
        </div>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 md:divide-x divide-gray-200">

          {/* Happening now */}
          <div className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[15px] font-bold">Happening now</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-xs text-gray-500">AI generated 9m ago</span>
                <svg width="12" height="12" fill="none" stroke="#9ca3af" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
              </div>
            </div>
            <p className="text-[13px] font-semibold text-gray-900 mb-3">
              BTC dropped ↘2% this weekend while volume surged ↗45%, outpacing ETH and SOL.
            </p>
            <p className="text-[13px] font-bold text-gray-900 mb-1.5">Market Position</p>
            <ul className="text-[13px] text-gray-700 space-y-1.5 mb-4 list-disc list-inside leading-relaxed">
              <li>Represents 60% of total cryptocurrency market cap, ahead of ETH and SOL</li>
              <li>Monthly decline ↘8% shows relative strength during broader market weakness</li>
              <li>Trading volume growth ↗45% significantly exceeds crypto market average ↗40%</li>
            </ul>
            <p className="text-[13px] font-bold text-gray-900 mb-1.5">Past Stories</p>
            <ul className="text-[13px] text-gray-700 space-y-1.5 leading-relaxed">
              <li>• Strike secured BitLicense to offer services in New York.{" "}
                <a href="#" className="text-blue-600 hover:underline text-xs">Source ↗</a>
              </li>
              <li>• ETF inflows topped roughly 1 billion in three days.{" "}
                <a href="#" className="text-blue-600 hover:underline text-xs">Source ↗</a>
              </li>
            </ul>
          </div>

          {/* Recent trends */}
          <div className="p-5">
            <h3 className="text-[15px] font-bold mb-3">Recent trends</h3>
            <div className="space-y-3 text-[13px] text-gray-700 leading-relaxed">
              <p>
                BTC is currently trading at GHS 715,410.06. Bitcoin has seen a -1% decrease from its
                24-hour price of GHS 724,596.92, and is 1% up from its week-ago value of GHS 702,018.31.
                Bitcoin hit its all-time high of GHS 1,362,469.52 on October 6, 2025, which is a -47%
                change compared to its most recent price.
              </p>
              <p>
                Bitcoin currently has a circulating supply of 19,999,696, which is 95% of its max supply
                (21,000,000 BTC) and 100% of its total supply (19,999,696). The market cap is GHS 14.37T,
                calculated by multiplying Bitcoin's current price of GHS 715,410.06 by its total supply of
                19,999,696 BTC. Bitcoin's fully diluted valuation is GHS 15.09T.
              </p>
              <p>
                Bitcoin was searched 85,650 times in the last week. Bitcoin had 0% buyers percent change,
                -2% sellers percent change and a total of 48,460 trades in the last day.
              </p>
            </div>
            <button className="mt-4 px-5 py-2 rounded-full border border-gray-200 text-[13px] font-semibold text-gray-700 hover:bg-gray-50 transition">
              See all
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
