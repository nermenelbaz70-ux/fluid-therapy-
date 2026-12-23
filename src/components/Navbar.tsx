import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { UI_TEXT } from '../data/ivFluidsData';
import { Language, PageView } from '../types/clinical';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  onStartCases: () => void;
  lang: Language;
}

export function Navbar({ currentPage, onNavigate, onStartCases, lang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageView; label: string }[] = [
    { id: 'library', label: UI_TEXT.nav.cases[lang] },
    { id: 'reference', label: UI_TEXT.nav.reference[lang] },
    { id: 'visualizer', label: UI_TEXT.nav.visualizer[lang] },
    { id: 'calculator', label: UI_TEXT.nav.calculator[lang] },
    { id: 'quiz', label: UI_TEXT.nav.quiz[lang] },
  ];

  const handleNavClick = (id: PageView) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-14 sm:h-16">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 hover:text-teal-700 dark:hover:text-teal-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-md px-1 py-1"
        >
          {UI_TEXT.brandTitle[lang]}
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {navItems.map((item) => {
            const isActive =
              currentPage === item.id || (item.id === 'library' && currentPage === 'case');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-sm ${
                  isActive
                    ? 'text-teal-800 dark:text-teal-300 font-semibold'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-teal-700 dark:bg-teal-400 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (and mobile menu toggle on small viewports) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onStartCases();
              setMobileOpen(false);
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
          >
            {UI_TEXT.nav.startCases[lang]}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900 min-h-[40px] min-w-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`block w-full text-start rounded-lg px-3 py-2.5 text-sm font-medium ${
              currentPage === 'home'
                ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
            }`}
          >
            {UI_TEXT.nav.home[lang]}
          </button>
          {navItems.map((item) => {
            const isActive =
              currentPage === item.id || (item.id === 'library' && currentPage === 'case');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-start rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive
                    ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                onStartCases();
                setMobileOpen(false);
              }}
              className="w-full rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              {UI_TEXT.nav.startCases[lang]}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
