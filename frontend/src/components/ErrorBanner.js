function ErrorBanner({ message, onRetry, disabled }) {
  if (!message) return null;

  return (
    <div
      className="mb-6 flex flex-col gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3.5 text-sm text-red-900 sm:flex-row sm:items-center sm:justify-between"
      role="alert"
    >
      <span className="font-medium">{message}</span>
      <button
        type="button"
        onClick={onRetry}
        disabled={disabled}
        className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-lg border border-red-300 bg-white px-4 py-1.5 text-sm font-semibold text-red-800 hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Retry
      </button>
    </div>
  );
}

export default ErrorBanner;
