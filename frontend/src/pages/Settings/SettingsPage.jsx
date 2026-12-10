import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import Header from '../../components/Header';
import Button from '../../components/Button';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, backendStatus, refreshBackendStatus, signOut } = useAuth();
  const { resetDemo } = useWorkspace();

  const [checking, setChecking] = useState(false);
  const [notice, setNotice] = useState('');

  const handleCheckBackend = async () => {
    setChecking(true);
    const result = await refreshBackendStatus();
    setChecking(false);
    setNotice(
      result.connected
        ? `Connected to backend health endpoint (${result.baseUrl}/health).`
        : `Backend not reachable at ${result.baseUrl}/health. Frontend continues in Demo Mode.`
    );
  };

  const handleResetDemo = () => {
    resetDemo();
    setNotice('Demo workspace projects and activity restored to initial sample data.');
  };

  const handleSignOut = () => {
    signOut();
    navigate('/login');
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-gutter-lg">
      <Header
        title="Settings"
        subtitle="Manage your workspace profile, backend API status, and demo data."
      />

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-light-primary-tint text-light-on-primary-tint border border-light-primary/20 font-body text-body-sm"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice('')}
            aria-label="Dismiss message"
            className="text-light-on-primary-tint hover:opacity-75 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}

      {/* Profile Card */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Workspace Profile
        </h2>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-light-primary-tint text-light-on-primary-tint flex items-center justify-center font-body text-title-md shrink-0">
              {user?.initials || 'AR'}
            </div>
            <div>
              <p className="font-body text-title-md text-light-on-surface">
                {user?.name || 'Alex Rivera'}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {user?.email || 'alex@studionorth.co'} · Demo Session
              </p>
            </div>
          </div>
          <Button variant="secondary" onClick={handleSignOut}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              logout
            </span>
            <span>Sign out</span>
          </Button>
        </div>
      </section>

      {/* Backend Integration Status Card */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Backend API Connection
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              Configured API Base URL:{' '}
              <code className="font-mono text-mono-sm text-light-on-surface">
                {backendStatus.baseUrl || 'http://localhost:5000/api'}
              </code>
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-body text-label-md shrink-0 ${
              backendStatus.connected
                ? 'bg-success-container text-on-success-container'
                : 'bg-warning-container text-on-warning-container'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                backendStatus.connected ? 'bg-success' : 'bg-warning'
              }`}
              aria-hidden="true"
            />
            <span>{backendStatus.connected ? 'API Online' : 'Demo Mode (API Offline)'}</span>
          </span>
        </div>

        <div className="p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface-variant space-y-1.5">
          <p className="font-medium text-light-on-surface">Pending backend endpoints:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <code className="font-mono text-mono-sm">POST /api/auth/login</code> &amp;{' '}
              <code className="font-mono text-mono-sm">/api/auth/register</code> — Real user authentication
            </li>
            <li>
              <code className="font-mono text-mono-sm">POST /api/analyze</code> — AI requirement analysis &amp; PDF/DOCX parsing
            </li>
            <li>
              <code className="font-mono text-mono-sm">GET / POST / PUT /api/briefs</code> — Database persistence for briefs
            </li>
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" onClick={handleCheckBackend} disabled={checking}>
            <span
              className={`material-symbols-outlined text-[18px] ${
                checking ? 'animate-spin' : ''
              }`}
              aria-hidden="true"
            >
              {checking ? 'progress_activity' : 'refresh'}
            </span>
            <span>{checking ? 'Checking...' : 'Check Backend Health'}</span>
          </Button>
          <Button variant="ghost" onClick={handleResetDemo}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              restart_alt
            </span>
            <span>Reset Demo Workspace</span>
          </Button>
        </div>
      </section>
    </div>
  );
}
