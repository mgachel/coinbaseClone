import Stat from "../common/Stat";
import Tag from "../common/Tag";
import { PRICE_HISTORY, NETWORK_ADDRESSES, TAGS } from "../../data/assetDetailData";

export default function AdditionalDetails() {
  return (
    <section className="border-b border-gray-200">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-[180px] flex-shrink-0 pt-6 pb-2 lg:pb-6">
          <h2 className="text-xl font-bold">Additional details</h2>
        </div>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 md:divide-x divide-gray-200">

          {/* Market details */}
          <div className="p-5">
            <h3 className="text-[13px] font-bold mb-3">Market details</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-4">
              <Stat label="BTC vs Markets" value="↗ 3.68%"  neg={false} />
              <Stat label="BTC vs ETH"     value="↘ 19.32%" neg />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-2">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {TAGS.map(t => <Tag key={t}>{t}</Tag>)}
              </div>
            </div>
          </div>

          {/* Network & Addresses */}
          <div className="p-5">
            <h3 className="text-[13px] font-bold mb-3">Network &amp; Addresses</h3>
            <table className="w-full text-xs">
              <thead>
                <tr>
                  <th className="text-left font-semibold text-gray-500 pb-2 pr-3">Network</th>
                  <th className="text-left font-semibold text-gray-500 pb-2">Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {NETWORK_ADDRESSES.map(({ net, addr }) => (
                  <tr key={net}>
                    <td className="py-1.5 pr-3 text-gray-700 font-medium whitespace-nowrap">{net}</td>
                    <td className="py-1.5 font-mono text-gray-500 truncate max-w-[120px]">
                      {addr.slice(0, 16)}…
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="mt-3 px-4 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition">
              See all
            </button>
          </div>

          {/* Price history */}
          <div className="p-5">
            <h3 className="text-[13px] font-bold mb-3">Price history</h3>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left font-semibold text-gray-600 pb-2">Time</th>
                  <th className="text-right font-semibold text-gray-600 pb-2">Price</th>
                  <th className="text-right font-semibold text-gray-600 pb-2">Change</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_HISTORY.map(r => (
                  <tr key={r.period} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-2 text-gray-500">{r.period}</td>
                    <td className="py-2 text-right font-semibold text-gray-800 tabular-nums">{r.price}</td>
                    <td className={`py-2 text-right font-semibold tabular-nums ${r.neg ? "text-red-600" : "text-green-600"}`}>
                      {r.neg ? "↘" : "↗"}{r.change}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
