export default function MetricCard({
  title,
  value,
  subtitle,
  icon,
  iconColorClass = 'text-light-primary',
}) {
  return (
    <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm h-full flex flex-col justify-between">
      <header className="flex items-center justify-between gap-gutter-sm mb-3">
        <h2 className="font-body text-label-md text-light-on-surface-variant">{title}</h2>
        <span className={`material-symbols-outlined text-[20px] ${iconColorClass}`} aria-hidden="true">
          {icon}
        </span>
      </header>
      <div>
        <p className="font-headline text-display-md text-light-on-surface tabular-nums">{value}</p>
        <p className="font-body text-body-sm text-light-on-surface-variant mt-1">{subtitle}</p>
      </div>
    </article>
  );
}
