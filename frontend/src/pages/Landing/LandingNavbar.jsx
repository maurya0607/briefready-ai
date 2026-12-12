import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const NAV_LINKS = [
  { id: 'features', label: 'Features' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'about', label: 'About' },
  { id: 'pricing', label: 'Pricing' },
];

export default function LandingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleScrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-3 right-3 z-50 rounded-b-2xl bg-white/75 backdrop-blur-md border border-t-0 border-[#D4E6E1]/80 shadow-[0_8px_32px_rgba(0,92,85,0.08)]">
      <div className="flex items-center justify-between px-5 sm:px-8 lg:px-10 py-3.5">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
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

        {/* Center: Section Navigation */}
        <nav aria-label="Landing page sections" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleScrollTo(item.id)}
              className="font-body text-[14px] font-medium text-[#53636A] hover:text-[#005C55] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] rounded px-1.5 py-1 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Auth & Primary CTA */}
        <div className="hidden md:flex items-center gap-3">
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
            to="/login"
            className="px-4 py-2 rounded-lg font-body text-[14px] font-medium text-[#17252B] hover:text-[#005C55] hover:bg-[#E8F3F0]/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55]"
          >
            Sign In
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#005C55] hover:bg-[#004B46] text-white font-body text-[14px] font-medium shadow-xs transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] focus-visible:ring-offset-2"
          >
            <span>Get Started</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D7E4E0] text-[#17252B] hover:bg-[#E8F3F0]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2ECE9] bg-white px-5 py-4 flex flex-col gap-3">
          <nav aria-label="Mobile section links" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleScrollTo(item.id)}
                className="text-left px-3 py-2.5 rounded-lg font-body text-[15px] font-medium text-[#17252B] hover:bg-[#E8F3F0]/70 hover:text-[#005C55] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#E2ECE9] flex flex-col sm:flex-row gap-2.5">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-4 py-2.5 rounded-lg border border-[#D7E4E0] font-body text-[14px] font-medium text-[#17252B] hover:bg-[#FAF9F6]"
            >
              Sign In
            </Link>
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[#005C55] hover:bg-[#004B46] text-white font-body text-[14px] font-medium"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
