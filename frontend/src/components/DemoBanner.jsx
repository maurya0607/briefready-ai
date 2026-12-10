export default function DemoBanner({ message }) {
  return (
    <div
      role="note"
      className="no-print flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant font-body text-body-sm"
    >
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-light-primary shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-medium text-light-on-surface">Demo Mode:</strong>{' '}
          {message ||
            'Sample data and local simulation are active while backend AI & persistence endpoints are pending.'}
        </span>
      </div>
    </div>
  );
}
