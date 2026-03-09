import { useState } from "react";

export default function AssetSidebar() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="lg:w-[280px] flex-shrink-0 lg:border-r border-gray-200 py-6 lg:pr-6 space-y-6">

      {/* About */}
      <div>
        <h2 className="text-xl font-bold mb-3">About Bitcoin</h2>
        <p className={`text-[13.5px] text-gray-700 leading-[1.65] ${!expanded ? "line-clamp-6" : ""}`}>
          The world's first cryptocurrency, Bitcoin is stored and exchanged securely on the
          internet through a digital ledger known as a blockchain. Bitcoins are divisible
          into smaller units known as satoshis — each satoshi is worth 0.00000001 bitcoin.
          Bitcoin was invented by the pseudonymous Satoshi Nakamoto in 2008. It operates
          without a central authority through a peer-to-peer network secured by cryptography.
        </p>
        {!expanded && (
          <button onClick={() => setExpanded(true)}
            className="text-xs text-blue-600 font-semibold mt-1 hover:underline">
            Read more
          </button>
        )}
      </div>

      {/* Links */}
      <div className="flex gap-2 flex-wrap">
        <a href="https://bitcoin.org/bitcoin.pdf" target="_blank" rel="noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-[12px] font-medium text-gray-700 hover:bg-gray-50 transition">
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          Whitepaper
        </a>
        <a href="https://bitcoin.org" target="_blank" rel="noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-[12px] font-medium text-gray-700 hover:bg-gray-50 transition">
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          Official website
        </a>
      </div>

      {/* Buy Button */}
      <button className="w-full flex items-center justify-between bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl px-5 py-3.5 text-[14px] transition">
        Buy Bitcoin
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <line x1="5" y1="12" x2="19" y2="12"/>
          <polyline points="12 5 19 12 12 19"/>
        </svg>
      </button>

      {/* Happening now */}
      <div>
        <h3 className="text-[15px] font-bold mb-2">Happening now</h3>
        <div className="flex items-center gap-1.5 mb-2">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          <span className="text-xs text-gray-500">AI generated 9m ago</span>
          <svg width="12" height="12" fill="none" stroke="#9ca3af" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <p className="text-[13px] text-gray-700 leading-relaxed">
          BTC dropped ↘2% this weekend while volume surged ↗45%, outpacing ETH and SOL.
        </p>
        <button className="mt-3 w-full py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-[13px] font-semibold text-gray-700 transition">
          See more
        </button>
      </div>

      {/* Keep exploring */}
      <div className="rounded-2xl bg-yellow-400 p-4 relative overflow-hidden min-h-[100px]">
        <div className="max-w-[65%]">
          <h3 className="text-[14px] font-bold text-gray-900 mb-1">Keep exploring</h3>
          <p className="text-xs text-gray-800 leading-relaxed mb-3">
            View assets on the same network and more with search
          </p>
          <button className="inline-flex items-center gap-1.5 bg-gray-900 text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-gray-700 transition">
            Explore
            <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 w-[52px] h-[52px] rounded-full bg-yellow-300 flex items-center justify-center shadow">
          <svg width="20" height="20" fill="none" stroke="#1f2937" strokeWidth="2.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
