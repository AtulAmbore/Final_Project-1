export function DotLoaderButton({ loading }) {
  /*
    style.css
    @keyframes dot {
  0%, 20% { opacity: 0; }
  30%, 80% { opacity: 1; }
  100% { opacity: 0; }
}
.animate-dot1 { animation: dot 1.4s infinite; }
.animate-dot2 { animation: dot 1.4s infinite 0.2s; }
.animate-dot3 { animation: dot 1.4s infinite 0.4s; }

    */
  return (
    <div>
      <button
        disabled={loading}
        className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold
    ${
      loading
        ? "bg-gray-300 text-gray-700 cursor-not-allowed"
        : "bg-indigo-600 text-white hover:bg-indigo-700"
    }`}
      >
        {loading ? (
          <div className="flex items-center">
            <span>Loading</span>
            <span className="flex ml-1">
              <span className="w-2 h-2 bg-gray-700 rounded-full mx-px animate-dot1"></span>
              <span className="w-2 h-2 bg-gray-700 rounded-full mx-px animate-dot2"></span>
              <span className="w-2 h-2 bg-gray-700 rounded-full mx-px animate-dot3"></span>
            </span>
          </div>
        ) : (
          "Sign In"
        )}
      </button>
    </div>
  );
}
