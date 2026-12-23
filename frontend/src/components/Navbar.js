import { useEffect, useState } from 'react';
import NavButtons from './NavButtons';

function Navbar({ activeFilter, onFilterChange, counts, user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleSelect = (id) => {
    onFilterChange(id);
    setIsOpen(false);
  };

  const handleLogoutClick = () => {
    setIsOpen(false);
    if (onLogout) onLogout();
  };

  const isAuthenticated = Boolean(user);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white shadow-sm" aria-hidden="true">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold uppercase tracking-wider text-indigo-700">SkillPilot Day 11</p>
            <p className="truncate text-base font-bold leading-tight text-slate-900 sm:text-lg">Todo Manager</p>
          </div>
        </div>

        {isAuthenticated ? (
          <>
            <div className="hidden md:flex md:items-center md:gap-3">
              <nav aria-label="Task filters" className="flex items-center gap-1.5">
                <NavButtons activeFilter={activeFilter} counts={counts} onSelect={handleSelect} />
              </nav>
              <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
                <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {user.username}
                </span>
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2"
                >
                  Log out
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-800" aria-live="polite">
                {counts.all} {counts.all === 1 ? 'task' : 'tasks'}
              </span>
              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                aria-expanded={isOpen}
                aria-controls="mobile-nav-menu"
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  {isOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
                </svg>
              </button>
            </div>
          </>
        ) : (
          <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800">
            JWT Protected
          </span>
        )}
      </div>

      {isAuthenticated && isOpen && (
        <nav id="mobile-nav-menu" aria-label="Mobile task filters" className="flex flex-col gap-1.5 border-t border-slate-200 bg-white px-4 py-3 sm:px-6 md:hidden">
          <NavButtons activeFilter={activeFilter} counts={counts} onSelect={handleSelect} mobile />
          <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-3">
            <span className="text-xs font-semibold text-slate-700">
              Signed in as <span className="text-emerald-800">{user.username}</span>
            </span>
            <button
              type="button"
              onClick={handleLogoutClick}
              className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700"
            >
              Log out
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
