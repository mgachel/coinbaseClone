// ── Asset Detail Page Data ──────────────────────────────────────────────────

export function generateChartData(points = 120, base = 714044, vol = 0.012) {
  let p = base * 0.92;
  const arr = Array.from({ length: points }, (_, i) => {
    p = p * (1 + (Math.random() - 0.47) * vol);
    return { i, price: Math.round(p) };
  });
  arr[arr.length - 1].price = base;
  return arr;
}

export const TIME_LABELS = {
  "1H": ["12:10 AM","12:25 AM","12:40 AM","12:55 AM","1:10 AM","1:25 AM","1:40 AM"],
  "1D": ["1:50 AM","4:55 AM","8:00 AM","11:10 AM","2:15 PM","5:25 PM","8:30 PM","11:35 PM"],
  "1W": ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
  "1M": ["Feb 7","Feb 14","Feb 21","Feb 28","Mar 7","Mar 9"],
  "1Y": ["Mar '24","Jun '24","Sep '24","Dec '24","Mar '25","Mar '26"],
  "ALL": ["2019","2020","2021","2022","2023","2025"],
};

export const NAV_TABS = ["About","Info","Insights","FAQ","News","Social","Charts"];

export const PRICE_HISTORY = [
  { period: "Today",   price: "GHS 716,825.26",   change: "-1.24%",  neg: true  },
  { period: "1 Day",   price: "GHS 724,596.92",   change: "-1.24%",  neg: true  },
  { period: "1 Week",  price: "GHS 702,018.31",   change: "+0.85%",  neg: false },
  { period: "1 Month", price: "GHS 782,626.39",   change: "-6.85%",  neg: true  },
  { period: "1 Year",  price: "GHS 1,218,586.83", change: "-15.37%", neg: true  },
];

export const POPULAR_CRYPTOS = [
  { name: "BankrCoin",             color: "#8b5cf6" },
  { name: "BFS",                   color: "#10b981" },
  { name: "Bitcoin Cash",          color: "#f59e0b" },
  { name: "Cosmos",                color: "#6366f1" },
  { name: "Filecoin",              color: "#3b82f6" },
  { name: "Litecoin",              color: "#9ca3af" },
  { name: "Starknet Token",        color: "#ec4899" },
  { name: "Stellar Lumens",        color: "#6b7280" },
  { name: "U.S. Oil Reserve (USOR)", color: "#374151" },
  { name: "World Liberty Financial", color: "#374151" },
  { name: "Zcash",                 color: "#f59e0b" },
  { name: "Zora",                  color: "#3b82f6" },
];

export const HOW_TO_BUY = [
  "HASH","Stable Coin","XMONEY","Bittensor","BNB",
  "Golden Dome Reserve","Hedera","J.P. Morgan Deposit Token","Litecoin",
  "Oasis Network","Beam","Quant",
];

export const CONVERSIONS = [
  ["Toncoin","pkr"],["Wanchain","usd"],["Bitcoin","pkr"],["Tether","twd"],
  ["TRON","try"],["Stellar Lumens","kes"],["IRR","pkr"],
  ["Satoshi Nakamoto","usd"],["USDC","usd"],["USDC","eur"],["XRP","usd"],["Tether","cny"],
];

export const PREDICTION_MARKETS = [
  "Arnold Palmer Invitational Winner?",
  "Schwaerzler vs Napolitano",
  "T20 World Cup Final: India vs New Zealand",
  "Men's College Basketball Champion",
  "What will Ryan Gosling say during his SNL opening monologue?",
  "2028 Democratic nominee for President?",
  "Puerto Rico Open Winner?",
  "Fed decision in Mar 2026?",
  "Boston at Cleveland",
  "Pro Basketball Champion?",
];

export const NETWORK_ADDRESSES = [
  { net: "Arbitrum", addr: "0xcbB7C0000aB88B473b1f5aFd9e" },
  { net: "Solana",   addr: "cbbtcf3aa214zXHbIAZQwf4122FBY" },
  { net: "Ethereum", addr: "0xcbB7C0000aB88B473b1f5aFd9e" },
  { net: "Base",     addr: "0xcbB7C0000aB88B473b1f5aFd9e" },
];

export const TAGS = ["mineable","pow","sha-256","store-of-value","+6"];

export const PRICE_PREDICTIONS = [
  "Bitcoin Price Prediction",
  "Ethereum Price Prediction",
  "XRP Price Prediction",
  "Solana Price Prediction",
  "Dogecoin Price Prediction",
];
