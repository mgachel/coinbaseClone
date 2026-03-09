import { NAV_TABS } from "../../data/assetDetailData";

export default function AssetNav({ price, activeTab, setActiveTab }) {
  return (
    <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="flex items-center h-[56px] gap-2">

          {/* Icon + name */}
          <div className="flex items-center gap-2 flex-shrink-0 min-w-0">
            <img
              src="https://dynamic-assets.coinbase.com/e785e0181f1a23a30d9476038d9be91e9f6c63959b538eabbc51a1abc8898940383291eede695c3b8dfaa1829a9b57f5a2d0a16b0523580346c6b8fab67af14b/asset_icons/b57ac673f06a4b0338a596817eb0a50ce16e2059f327dc117744449a47915cb2.png"
              alt="BTC" className="w-8 h-8 rounded-full flex-shrink-0"
              onError={e => { e.target.style.display = "none"; }}
            />
            <span className="text-[13px] sm:text-[15px] font-bold whitespace-nowrap">Bitcoin Price</span>
            <span className="text-[15px] font-bold text-gray-400 hidden md:inline whitespace-nowrap">
              GHS {price.toLocaleString("en-GH", { minimumFractionDigits: 2 })}
            </span>
          </div>

          {/* Star + Share + Currency */}
          <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
            <button className="w-8 h-8 hidden sm:flex items-center justify-center rounded-full hover:bg-gray-100">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </button>
            <button className="w-8 h-8 hidden sm:flex items-center justify-center rounded-full hover:bg-gray-100">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
              </svg>
            </button>
            <button className="flex items-center gap-0.5 px-2 sm:px-3 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-[12px] sm:text-[13px] font-semibold">
              GHS
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
          </div>

          <div className="flex-1 min-w-0" />

          {/* Page tabs — scrollable on mobile */}
          <div className="flex items-center gap-0.5 overflow-x-auto scrollbar-hide flex-shrink min-w-0" style={{ scrollbarWidth: "none" }}>
            {NAV_TABS.map(t => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`px-2.5 sm:px-3.5 py-1.5 rounded-full text-[12px] sm:text-[13px] font-semibold whitespace-nowrap transition ${
                  activeTab === t ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}>
                {t}
              </button>
            ))}
            <button className="ml-1 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 flex-shrink-0">
              <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
