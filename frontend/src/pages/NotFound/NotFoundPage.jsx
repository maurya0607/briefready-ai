import Button from '../../components/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-light-background text-light-on-background flex items-center justify-center p-gutter-lg">
      <div className="max-w-md w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl shadow-sm text-center flex flex-col items-center gap-gutter-md">
        <div className="w-12 h-12 rounded-lg bg-light-primary-tint text-light-on-primary-tint flex items-center justify-center">
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
            search_off
          </span>
        </div>
        <div>
          <p className="font-mono text-mono-sm text-light-primary">404 · PAGE NOT FOUND</p>
          <h1 className="font-headline text-headline-lg text-light-on-surface mt-1">
            We couldn&apos;t find that page
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-2">
            The link may be outdated or the route does not exist in BriefReady AI.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <Button to="/dashboard" variant="primary">
            Go to Dashboard
          </Button>
          <Button to="/login" variant="secondary">
            Go to Login
          </Button>
        </div>
      </div>
    </div>
  );
}
