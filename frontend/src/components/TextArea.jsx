export default function TextArea({
  id,
  label,
  value,
  onChange,
  error,
  showCounter = true,
  rows = 11,
  className = '',
  ...props
}) {
  const count = (value || '').length;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        {label && (
          <label htmlFor={id} className="font-body text-label-lg text-light-on-surface">
            {label}
          </label>
        )}
        {showCounter && (
          <span className="font-mono text-mono-sm text-light-outline tabular-nums">
            {count} {count === 1 ? 'character' : 'characters'}
          </span>
        )}
      </div>
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className={`w-full rounded border bg-light-surface-container-lowest p-4 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 transition-colors duration-state-change resize-y leading-relaxed ${
          error
            ? 'border-light-error focus:border-light-error focus:ring-light-error/20'
            : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary/20'
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="font-body text-body-sm text-light-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
