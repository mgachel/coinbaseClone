import Stat from "../common/Stat";

export default function Performance() {
  return (
    <div className="p-5">
      <h2 className="text-[15px] font-bold mb-4">Performance</h2>
      <div className="grid grid-cols-2 gap-x-5 gap-y-4">
        <Stat label="Popularity"       value="#1" />
        <Stat label="Dominance"        value="60.13%" />
        <Stat label="Volume (24H)"     value="GHS 362.65B" change="46.63%" neg={false} />
        <Stat label="Volume (7D)"      value="GHS 2.38T" />
        <Stat label="Volume (30D)"     value="GHS 8.69T" />
        <Stat label="All time high"    value="GHS 1.36M" />
        <Stat label="Price Change (1Y)" value="—" change="15.37%" neg />
      </div>
    </div>
  );
}
