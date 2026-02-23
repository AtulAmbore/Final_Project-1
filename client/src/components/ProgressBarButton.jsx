export function ProgressBarButton({ loading }) {
  /*
    style.css
    @keyframes progress {
  0% { left: -100%; width: 100%; }
  50% { left: 0%; width: 100%; }
  100% { left: 100%; width: 100%; }
}

    */
  return (
    <div>
      <button
        disabled={loading}
        className="relative overflow-hidden bg-green-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
      >
        {loading && (
          <span className="absolute inset-0 bg-red-400 opacity-70 animate-[progress_1.2s_ease-in-out_infinite]" />
        )}
        <span className="relative z-10">
          {loading ? "Processing..." : "Confirm"}
        </span>
      </button>
    </div>
  );
}
