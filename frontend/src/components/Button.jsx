import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:ring-light-primary focus-visible:ring-offset-2',
  secondary:
    'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:ring-light-primary',
  ghost:
    'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low focus-visible:ring-light-primary',
  tint:
    'bg-light-primary-tint text-light-on-primary-tint hover:bg-light-surface-variant focus-visible:ring-light-primary',
};

export default function Button({
  children,
  variant = 'primary',
  to,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-gutter-sm px-4 py-2.5 rounded font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer';
  const classes = `${base} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
}
