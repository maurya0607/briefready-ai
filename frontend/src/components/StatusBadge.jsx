const STATUS_STYLES = {
  status: {
    pill: 'bg-light-primary-tint text-light-on-primary-tint',
    dot: 'bg-light-primary',
  },
  warning: {
    pill: 'bg-warning-container text-on-warning-container',
    dot: 'bg-warning',
  },
  success: {
    pill: 'bg-success-container text-on-success-container',
    dot: 'bg-success',
  },
  error: {
    pill: 'bg-light-error-container text-light-on-error-container',
    dot: 'bg-light-error',
  },
};

export default function StatusBadge({ label, variant = 'status' }) {
  const styles = STATUS_STYLES[variant] || STATUS_STYLES.status;
  return (
    <span
      role="status"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-body text-label-md whitespace-nowrap ${styles.pill}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
