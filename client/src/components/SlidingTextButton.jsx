export function SlidingTextButton({ loading }) {
  return (
    <button
      disabled={loading}
      className={`relative overflow-hidden px-6 py-2 rounded-lg font-semibold border-2 
        transition-all duration-300 flex items-center justify-center
        ${
          loading
            ? "bg-gray-300 text-gray-700 cursor-not-allowed border-gray-400"
            : "bg-blue-600 text-white hover:bg-white hover:text-blue-600 hover:border-blue-600"
        }`}
    >
      {/* Text */}
      <span
        className={`transition-all duration-300 ${
          loading ? "opacity-0 -translate-y-2.5" : "opacity-100 translate-y-0"
        }`}
      >
        BUTTON
      </span>

      {/* Loading text */}
      {loading && (
        <span className="absolute flex items-center gap-1">
          <span>Loading</span>
          <span className="flex gap-1">
            <span className="w-1.5 h-1.5 bg-gray-700 rounded-full animate-pulse"></span>
            <span className="w-1.5 h-1.5 bg-gray-700 rounded-full animate-pulse [animation-delay:0.2s]"></span>
            <span className="w-1.5 h-1.5 bg-gray-700 rounded-full animate-pulse [animation-delay:0.4s]"></span>
          </span>
        </span>
      )}

      {/* Animated sliding bar */}
      {loading && (
        <span className="absolute bottom-0 left-0 h-[3px] w-full bg-blue-500 animate-slide"></span>
      )}
    </button>
  );
}

export default SlidingTextButton;
