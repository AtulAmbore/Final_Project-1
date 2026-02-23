export function RotatingBorderLoaderButton({ loading }) {
  return (
    <div>
      <button
        disabled={loading}
        className={`relative flex items-center justify-center px-5 py-2 rounded-lg font-semibold overflow-hidden
    ${
      loading
        ? "text-gray-700 bg-gray-300 cursor-not-allowed"
        : "bg-purple-600 text-white hover:bg-purple-700"
    }`}
      >
        {loading && (
          <span className="absolute inset-0 border-2 border-t-transparent border-purple-400 rounded-lg animate-bounce"></span>
        )}
        <span className="relative z-10">
          {loading ? "Please wait..." : "Upload"}
        </span>
      </button>
    </div>
  );
}
