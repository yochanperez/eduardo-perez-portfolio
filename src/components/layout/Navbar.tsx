import { Command, Sun, Moon, X, Menu } from 'lucide-react';
import type { Lang, PortfolioLocale, Theme } from '../../types/portfolio';

interface NavbarProps {
  t: PortfolioLocale;
  lang: Lang;
  setLang: (lang: Lang) => void;
  isDark: boolean;
  setTheme: (theme: Theme) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  onOpenTerminal: () => void;
}

export function Navbar({
  t,
  lang,
  setLang,
  isDark,
  setTheme,
  mobileMenuOpen,
  setMobileMenuOpen,
  onOpenTerminal
}: NavbarProps) {
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';

  const navItems = [
    { href: '#projects', label: t.nav.projects },
    { href: '#experience', label: t.nav.experience },
    { href: '#skills', label: t.nav.skills },
    { href: '#credentials', label: t.nav.credentials },
    { href: '#education', label: t.nav.education },
    { href: '#contact', label: t.nav.contact }
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        isDark ? 'border-zinc-800/80 bg-zinc-950/85' : 'border-zinc-200/90 bg-white/85'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <a href="#about" className="flex items-center gap-2.5 font-semibold tracking-tight group shrink-0">
          <img
            src="/logo-eyp.png"
            alt="Logo EYPI"
            className="w-8 h-8 rounded-lg object-contain border border-emerald-500/40 bg-zinc-950/60 p-0.5"
          />
          <span className="font-mono text-sm hidden sm:inline">
            eduardo.perez<span className="text-emerald-500">()</span>
          </span>
        </a>

        <nav className={`hidden lg:flex items-center gap-5 text-xs font-medium ${mutedText}`}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-emerald-500 transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenTerminal}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-xs transition-all cursor-pointer ${
              isDark
                ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-emerald-500/50 hover:text-emerald-300'
                : 'border-zinc-200 bg-zinc-100 text-zinc-700 hover:border-emerald-500 hover:text-emerald-700'
            }`}
            title="Open Interactive Terminal (Ctrl + K)"
          >
            <Command className="w-3.5 h-3.5 text-emerald-500" />
            <span className="hidden sm:inline">CLI</span>
            <kbd
              className={`text-[10px] px-1.5 py-0.5 rounded ${
                isDark ? 'bg-zinc-950 text-zinc-400' : 'bg-white text-zinc-500 border border-zinc-200'
              }`}
            >
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label="Toggle color theme"
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              isDark
                ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-amber-300 hover:border-zinc-700'
                : 'border-zinc-200 bg-zinc-100 text-zinc-700 hover:text-zinc-950 hover:border-zinc-300'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className={`inline-flex items-center rounded-lg border p-0.5 font-mono text-xs ${
              isDark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-zinc-100'
            }`}
          >
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                lang === 'es'
                  ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/40 font-semibold'
                  : mutedText
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-cyan-500/20 text-cyan-500 border border-cyan-500/40 font-semibold'
                  : mutedText
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg border ${
              isDark ? 'border-zinc-800 bg-zinc-900 text-zinc-300' : 'border-zinc-200 bg-white text-zinc-700'
            }`}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className={`lg:hidden border-t px-4 py-4 space-y-1.5 ${
            isDark ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-white'
          }`}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                isDark
                  ? 'text-zinc-300 hover:bg-zinc-900 hover:text-emerald-400'
                  : 'text-zinc-700 hover:bg-zinc-100 hover:text-emerald-600'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
