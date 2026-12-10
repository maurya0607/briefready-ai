export default function FormInput({
  id,
  label,
  icon,
  error,
  rightElement,
  className = '',
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={id} className="font-body text-label-lg text-light-on-surface">
            {label}
          </label>
          {rightElement}
        </div>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span
            className="material-symbols-outlined text-[18px] text-light-outline absolute left-3.5 pointer-events-none"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
        <input
          id={id}
          aria-invalid={Boolean(error)}
          className={`w-full rounded border bg-light-surface-container-lowest py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 transition-colors duration-state-change ${
            icon ? 'pl-10 pr-3.5' : 'px-3.5'
          } ${
            error
              ? 'border-light-error focus:border-light-error focus:ring-light-error/20'
              : 'border-light-outline-variant focus:border-light-primary focus:ring-light-primary/20'
          } ${className}`}
          {...props}
        />
      </div>
      {error && (
        <p className="font-body text-body-sm text-light-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
