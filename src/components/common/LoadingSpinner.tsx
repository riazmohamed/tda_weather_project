/**
 * Animated loading spinner for async operations
 */
export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12" role="status">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-white/20 rounded-full" />
        <div
          className="absolute inset-0 border-4 border-white border-t-transparent
                     rounded-full animate-spin"
        />
      </div>
      <p className="mt-4 text-white/70 text-sm">Loading weather data...</p>
      <span className="sr-only">Loading</span>
    </div>
  );
}
