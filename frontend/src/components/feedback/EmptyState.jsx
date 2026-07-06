export function EmptyState({ message = 'No data available', action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
      <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
        <span className="text-gray-500 text-xs">~</span>
      </div>
      <p className="text-xs text-gray-500 max-w-[180px]">{message}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-1 px-2.5 py-1 text-[10px] font-medium text-gray-400 bg-gray-800 border border-gray-700 rounded hover:text-gray-200 transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
