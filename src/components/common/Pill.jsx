export default function Pill({ dot, children }) {
  return (
    <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-medium text-gray-800 bg-white hover:bg-gray-50 transition whitespace-nowrap">
      <span className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: dot }} />
      {children}
    </button>
  );
}
