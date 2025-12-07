import { FiAlertCircle, FiRefreshCw } from 'react-icons/fi';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

/**
 * Error display with optional retry button
 */
export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      className="bg-red-500/20 border border-red-500/30 rounded-xl p-6 text-center"
      role="alert"
    >
      <FiAlertCircle className="w-12 h-12 mx-auto text-red-400 mb-4" />
      <h3 className="text-lg font-semibold text-white mb-2">Something went wrong</h3>
      <p className="text-white/70 mb-4">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/20
                     hover:bg-white/30 rounded-lg text-white font-medium
                     transition-colors"
        >
          <FiRefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
