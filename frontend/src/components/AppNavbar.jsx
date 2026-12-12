import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const APP_LINKS = [
  { to: '/dashboard', label: 'Overview', icon: 'dashboard' },
  { to: '/new-analysis', label: 'New Analysis', icon: 'add_circle' },
  { to: '/saved-briefs', label: 'Saved Briefs', icon: 'folder_open' },
  { to: '/templates', label: 'Templates', icon: 'view_quilt' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
];

export default function AppNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const displayName = user?.name || 'Alex Rivera';
  const initials = user?.initials || 'AR';

  const handleLogout = () => {
    setMobileOpen(false);
    signOut?.();
    navigate('/');
  };

  return (
    <header className="no-print fixed top-0 left-3 right-3 z-50 rounded-b-2xl bg-white/75 backdrop-blur-md border border-t-0 border-[#D4E6E1]/80 shadow-[0_8px_32px_rgba(0,92,85,0.08)]">
      <div className="flex items-center justify-between px-5 sm:px-8 lg:px-10 py-3.5">
        {/* Left: Brand Logo */}
        <Link
          to="/dashboard"
          onClick={() => {
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] rounded-lg"
        >
          <div className="w-9 h-9 rounded-lg bg-[#005C55] text-white flex items-center justify-center shadow-xs">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              description
            </span>
          </div>
          <span className="font-headline text-[18px] font-bold tracking-tight text-[#17252B]">
            BriefReady AI
          </span>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {APP_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#005C55] font-semibold'
                    : 'text-[#4B5A60] hover:text-[#17252B]'
                }`
              }
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {link.icon}
              </span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Right: User + Actions + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2ECE9] text-[#4B5A60] hover:text-[#17252B] hover:bg-[#F4F8F7] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          <Link
            to="/new-analysis"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#005C55] text-white text-[13.5px] font-semibold hover:bg-[#004A44] transition-colors shadow-xs"
          >
            <span>New Brief</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              add
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-2.5 pl-2 border-l border-[#E2ECE9]">
            <div
              className="w-8 h-8 rounded-full bg-[#E9F3F1] text-[#005C55] font-semibold text-[12px] flex items-center justify-center"
              title={displayName}
            >
              {initials}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg text-[13.5px] font-medium text-[#4B5A60] hover:text-[#17252B] hover:bg-[#F4F8F7] transition-colors"
            >
              Sign Out
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2ECE9] text-[#17252B] hover:bg-[#F4F8F7] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2ECE9] bg-white px-5 py-4 space-y-2 shadow-md">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {APP_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E9F3F1] text-[#005C55] font-semibold'
                      : 'text-[#4B5A60] hover:bg-[#F4F8F7] hover:text-[#17252B]'
                  }`
                }
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {link.icon}
                </span>
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="pt-2 border-t border-[#E2ECE9] flex flex-col gap-2">
            <Link
              to="/new-analysis"
              onClick={() => setMobileOpen(false)}
              className="sm:hidden inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#005C55] text-white text-[14px] font-semibold hover:bg-[#004A44] transition-colors"
            >
              <span>New Brief</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                add
              </span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full text-left px-3 py-2.5 rounded-lg text-[14px] font-medium text-[#B3261E] hover:bg-[#FDECEC] transition-colors"
            >
              Sign Out ({displayName})
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
