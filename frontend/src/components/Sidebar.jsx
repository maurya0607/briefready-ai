import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: 'dashboard' },
  { to: '/new-analysis', label: 'New Analysis', icon: 'add_circle' },
  { to: '/saved-briefs', label: 'Saved Briefs', icon: 'folder_open' },
  { to: '/templates', label: 'Templates', icon: 'view_quilt' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
];

export default function Sidebar({ isOpen, onClose }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const displayName = user?.name || 'Alex Rivera';
  const displayEmail = user?.email || 'alex@studionorth.co';
  const initials = user?.initials || 'AR';

  const handleLogout = () => {
    signOut();
    onClose?.();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="no-print fixed inset-0 bg-light-inverse-surface/40 z-40 lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Fixed Left Sidebar */}
      <aside
        aria-label="Sidebar"
        className={`no-print fixed lg:sticky lg:top-0 inset-y-0 left-0 z-50 w-64 shrink-0 bg-light-surface-container-lowest border-r border-light-outline-variant min-h-screen lg:h-screen flex flex-col justify-between transform transition-transform duration-surface-enter ease-surface-enter ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-gutter-lg flex flex-col gap-gutter-xl">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <Link
              to="/dashboard"
              onClick={onClose}
              className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
            >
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
              onClick={onClose}
              aria-label="Close navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant hover:bg-light-surface-container-low"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="Main navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded font-body text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? 'bg-light-primary-tint text-light-on-primary-tint'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isActive ? 'material-symbols-filled' : ''
                      }`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* User Profile Footer */}
        <div className="p-gutter-md border-t border-light-outline-variant flex flex-col gap-2">
          <div className="flex items-center gap-3 px-2 py-1.5 rounded hover:bg-light-surface-container-low transition-colors duration-state-change">
            <div
              className="w-9 h-9 rounded-full bg-light-primary-tint text-light-on-primary-tint flex items-center justify-center font-body text-label-md shrink-0"
              aria-hidden="true"
            >
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-body text-label-lg text-light-on-surface truncate">
                {displayName}
              </p>
              <p className="font-body text-body-sm text-light-outline truncate">
                {displayEmail}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              aria-label="Sign out"
              className="inline-flex items-center justify-center w-8 h-8 rounded text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                logout
              </span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
