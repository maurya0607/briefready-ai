import { Link } from 'react-router-dom';

export function MobileHeader({ onOpenMenu }) {
  return (
    <header className="no-print lg:hidden flex items-center justify-between px-4 py-3 bg-white/95 backdrop-blur-sm border-b border-light-outline-variant sticky top-0 z-40 w-full">
      <Link to="/dashboard" className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            description
          </span>
        </div>
        <span className="font-headline text-headline-sm text-light-on-surface">
          BriefReady
        </span>
      </Link>
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open navigation menu"
        className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
      >
        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
          menu
        </span>
      </button>
    </header>
  );
}

export default function Header({ title, subtitle, breadcrumb, actions }) {
  return (
    <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md pb-5 border-b border-light-outline-variant/60">
      <div>
        {breadcrumb && <div className="mb-1">{breadcrumb}</div>}
        <h1 className="font-headline text-display-md text-light-on-surface text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-body-lg text-light-on-surface-variant mt-1 text-pretty">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">{actions}</div>}
    </header>
  );
}
