import { MapPin, Phone, Mail, Layers, FileDown, Terminal, Check, Copy, BookOpen } from 'lucide-react';
import { AVATAR_FILE_PATH, CV_FILE_PATH } from '../../data/portfolioData';
import type { PortfolioLocale } from '../../types/portfolio';
import { Github, Linkedin } from '../icons/SocialIcons';

interface HeroSectionProps {
  t: PortfolioLocale;
  isDark: boolean;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
  onOpenTerminal: () => void;
}

export function HeroSection({ t, isDark, copiedKey, onCopy, onOpenTerminal }: HeroSectionProps) {
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';
  const bodyText = isDark ? 'text-zinc-300' : 'text-zinc-700';

  return (
    <section
      id="about"
      className={`pt-14 pb-20 sm:pt-20 sm:pb-24 border-b ${isDark ? 'border-zinc-800/70' : 'border-zinc-200'}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 text-xs font-mono mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {t.hero.badge}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12]">
            {t.hero.name}
          </h1>

          <p className="mt-4 text-lg sm:text-2xl font-semibold bg-gradient-to-r from-emerald-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
            {t.hero.role}
          </p>

          <div className={`mt-4 flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm font-mono ${mutedText}`}>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-500" />
              {t.hero.location}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-cyan-500" />
              +593 98 780 5762
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-emerald-500" />
              yochanperez@gmail.com
            </span>
          </div>

          <p className={`mt-6 text-base sm:text-lg leading-relaxed max-w-3xl ${bodyText}`}>
            {t.hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition-all shadow-lg shadow-emerald-500/15"
            >
              <Layers className="w-4 h-4" />
              {t.hero.ctaProjects}
            </a>

            <a
              href={CV_FILE_PATH}
              download="CV_Eduardo_Perez_2026.pdf"
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border font-semibold text-sm transition-all ${
                isDark
                  ? 'border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300'
                  : 'border-cyan-600/40 bg-cyan-50 hover:bg-cyan-100 text-cyan-800 shadow-sm'
              }`}
            >
              <FileDown className="w-4 h-4" />
              <span>{t.hero.ctaCv}</span>
            </a>

            <button
              type="button"
              onClick={onOpenTerminal}
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border font-mono text-sm transition-all cursor-pointer ${
                isDark
                  ? 'border-zinc-700 bg-zinc-900 hover:border-emerald-500/50 text-emerald-300'
                  : 'border-zinc-300 bg-white hover:border-emerald-500 text-emerald-700 shadow-sm'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>{t.hero.ctaTerminal}</span>
            </button>

            <button
              type="button"
              onClick={() => onCopy('hero-email', 'yochanperez@gmail.com')}
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-all cursor-pointer ${
                isDark
                  ? 'border-zinc-800 bg-zinc-900/80 hover:border-zinc-600 text-zinc-200'
                  : 'border-zinc-200 bg-white hover:border-zinc-400 text-zinc-800 shadow-sm'
              }`}
            >
              {copiedKey === 'hero-email' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-500">{t.hero.ctaCopied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-zinc-400" />
                  <span>{t.hero.ctaCopy}</span>
                </>
              )}
            </button>

            <a
              href="https://github.com/yochanperez"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border text-sm transition-all ${
                isDark
                  ? 'border-zinc-800 bg-zinc-900/60 hover:border-emerald-500/40 text-zinc-300 hover:text-white'
                  : 'border-zinc-200 bg-white hover:border-emerald-500 text-zinc-700 hover:text-zinc-950'
              }`}
            >
              <Github className="w-4 h-4 text-emerald-500" />
              <span>GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/eduardo-iwanaga"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border text-sm transition-all ${
                isDark
                  ? 'border-zinc-800 bg-zinc-900/60 hover:border-cyan-500/40 text-zinc-300 hover:text-white'
                  : 'border-zinc-200 bg-white hover:border-cyan-500 text-zinc-700 hover:text-zinc-950'
              }`}
            >
              <Linkedin className="w-4 h-4 text-cyan-500" />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://orcid.org/0009-0004-3658-2724"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-mono transition-all ${
                isDark
                  ? 'border-zinc-800 bg-zinc-900/60 hover:border-emerald-500/40 text-zinc-300 hover:text-white'
                  : 'border-zinc-200 bg-white hover:border-emerald-500 text-zinc-700 hover:text-zinc-950'
              }`}
              title="ORCID: 0009-0004-3658-2724"
            >
              <BookOpen className="w-4 h-4 text-emerald-500" />
              <span>ORCID</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-4 flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-emerald-500/20 via-cyan-500/15 to-transparent blur-xl pointer-events-none" />
            <div
              className={`relative p-[3px] rounded-full bg-gradient-to-tr from-emerald-500/85 via-cyan-400/75 to-teal-500/85 shadow-lg ${
                isDark ? 'shadow-black/50' : 'shadow-zinc-300/60'
              }`}
            >
              <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden">
                <img
                  src={AVATAR_FILE_PATH}
                  alt={t.hero.name}
                  className="w-full h-full object-cover object-[58%_25%] scale-125 origin-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
