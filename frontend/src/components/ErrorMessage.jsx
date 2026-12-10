export default function ErrorMessage({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="flex items-start justify-between gap-3 p-3.5 rounded-lg bg-light-error-container text-light-on-error-container border border-light-error/20"
    >
      <div className="flex items-start gap-2.5">
        <span className="material-symbols-outlined text-[18px] mt-0.5 shrink-0" aria-hidden="true">
          error_outline
        </span>
        <p className="font-body text-body-sm">{message}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss error"
          className="inline-flex items-center justify-center w-6 h-6 rounded hover:bg-light-error/10 shrink-0"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            close
          </span>
        </button>
      )}
    </div>
  );
}
