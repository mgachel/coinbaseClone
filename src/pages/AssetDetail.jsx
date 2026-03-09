import { useState, useMemo } from "react";
import { generateChartData } from "../data/assetDetailData";

import AssetNav from "../components/crypto/AssetNav";
import AssetSidebar from "../components/crypto/AssetSidebar";
import PriceChart from "../components/crypto/PriceChart";
import TradingInsights from "../components/crypto/TradingInsights";
import MarketStats from "../components/crypto/MarketStats";
import Performance from "../components/crypto/Performance";
import AdditionalDetails from "../components/crypto/AdditionalDetails";
import CoinbaseInsights from "../components/crypto/CoinbaseInsights";
import RelatedAssets from "../components/crypto/RelatedAssets";

export default function AssetDetail() {
  const [period, setPeriod]       = useState("1D");
  const [activeTab, setActiveTab] = useState("About");

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const chartData = useMemo(() => generateChartData(), [period]);

  const price     = 714044.20;
  const change    = -10552.72;
  const changePct = -1.46;

  return (
    <div className="bg-white font-sans text-gray-900 min-h-screen">

      {/* Sticky navigation bar */}
      <AssetNav price={price} activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main layout */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row">

          {/* Left sidebar */}
          <AssetSidebar />

          {/* Right content */}
          <div className="flex-1 min-w-0 py-6 lg:pl-6">

            {/* Price chart */}
            <PriceChart
              chartData={chartData}
              period={period}
              setPeriod={setPeriod}
              price={price}
              change={change}
              changePct={changePct}
            />

            {/* Trading / Market / Performance row */}
            <section className="grid grid-cols-1 md:grid-cols-3 border-b border-gray-200">
              <TradingInsights />
              <MarketStats />
              <Performance />
            </section>

            {/* Additional details */}
            <AdditionalDetails />

            {/* Coinbase insights */}
            <CoinbaseInsights />

            {/* Related assets */}
            <RelatedAssets />

            {/* Legal disclaimer */}
            <div className="py-6">
              <p className="text-xs text-gray-400 leading-relaxed max-w-3xl">
                Information is provided for informational purposes only and is not investment advice.
                This is not a recommendation to buy or sell a particular digital asset or to employ a
                particular investment strategy. Coinbase makes no representation on the accuracy,
                suitability, or validity of any information provided or for a particular asset.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}