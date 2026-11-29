import type { PortfolioLocale } from '../../types/portfolio';

interface FooterProps {
  t: PortfolioLocale;
  isDark: boolean;
  onOpenTerminal: () => void;
}

export function Footer({ t, isDark, onOpenTerminal }: FooterProps) {
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';

  return (
    <footer
      className={`relative z-10 border-t ${
        isDark ? 'border-zinc-800 bg-zinc-950/90' : 'border-zinc-200 bg-white/90'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        <span className={mutedText}>{t.contact.rights}</span>
        <button type="button" onClick={onOpenTerminal} className="text-emerald-500 hover:underline cursor-pointer">
          {t.hero.ctaTerminal}
        </button>
      </div>
    </footer>
  );
}
