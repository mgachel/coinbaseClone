import Stat from "../common/Stat";

export default function MarketStats() {
  return (
    <div className="p-5 md:border-r border-gray-200 border-b md:border-b-0">
      <h2 className="text-[15px] font-bold mb-4">Market Stats</h2>
      <div className="grid grid-cols-2 gap-x-5 gap-y-4">
        <Stat label="Market Cap"        value="GHS 14.37T" change="1.49%" neg />
        <Stat label="FDV"               value="GHS 15.09T" />
        <Stat label="Circ. Supply"      value="20M BTC" />
        <Stat label="Max Supply"        value="21M BTC" />
        <Stat label="Total Supply"      value="20M BTC" />
        <Stat label="Diluted Valuation" value="GHS 14.37T" />
      </div>
    </div>
  );
}
