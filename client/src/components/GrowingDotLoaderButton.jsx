export function GrowingDotLoaderButton({ loading }) {
  return (
    <div>
      <button
        disabled={loading}
        className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold
    ${
      loading
        ? "bg-gray-300 text-gray-700 cursor-not-allowed"
        : "bg-emerald-600 text-white hover:bg-emerald-700"
    }`}
      >
        {loading ? (
          <div className="flex items-center gap-1">
            <span>Loading</span>
            <span className="flex gap-1 ml-1">
              <span className="w-2 h-2 bg-gray-700 rounded-full animate-ping"></span>
              <span className="w-2 h-2 bg-gray-700 rounded-full animate-ping [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 bg-gray-700 rounded-full animate-ping [animation-delay:0.4s]"></span>
            </span>
          </div>
        ) : (
          "Save"
        )}
      </button>
    </div>
  );
}
