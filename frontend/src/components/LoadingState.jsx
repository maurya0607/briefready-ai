export default function LoadingState({
  title = 'Loading...',
  description = 'Please wait a moment.',
}) {
  return (
    <div
      role="status"
      className="flex items-center gap-3 p-4 rounded-lg bg-light-primary-tint text-light-on-primary-tint border border-light-primary/20"
    >
      <span className="material-symbols-outlined text-[20px] animate-spin shrink-0" aria-hidden="true">
        progress_activity
      </span>
      <div>
        <p className="font-body text-label-lg">{title}</p>
        {description && <p className="font-body text-body-sm opacity-90">{description}</p>}
      </div>
    </div>
  );
}
