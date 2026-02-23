export function SpinnerLoaderButton({ loading }) {
  return (
    <div>
      <button
        disabled={loading}
        className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold
    ${
      loading
        ? "bg-gray-300 text-gray-700 cursor-not-allowed"
        : "bg-blue-600 text-white hover:bg-blue-700"
    }`}
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></span>
            <span className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-bounce"></span>
            <span className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-pulse"></span>
            <div className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-sky-400 opacity-75"></div>
            Loading...
          </>
        ) : (
          "Submit"
        )}
      </button>
    </div>
  );
}
