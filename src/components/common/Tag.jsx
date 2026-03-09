export default function Tag({ children }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full border border-gray-200 text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer transition whitespace-nowrap">
      {children}
    </span>
  );
}
