import { GraduationCap, Globe } from 'lucide-react';
import type { Lang, PortfolioLocale } from '../../types/portfolio';

interface EducationSectionProps {
  t: PortfolioLocale;
  lang: Lang;
  isDark: boolean;
}

export function EducationSection({ t, lang, isDark }: EducationSectionProps) {
  const surfaceCard = isDark
    ? 'border-zinc-800 bg-zinc-900/60 text-zinc-100'
    : 'border-zinc-200 bg-white/90 text-zinc-900 shadow-sm';
  const subSurface = isDark ? 'border-zinc-800 bg-zinc-950/90' : 'border-zinc-200 bg-zinc-50';
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';

  return (
    <section
      id="education"
      className={`py-20 border-b ${isDark ? 'border-zinc-800/70' : 'border-zinc-200'}`}
    >
      <div className="mb-10">
        <div className="flex items-center gap-2 text-emerald-500 font-mono text-xs uppercase tracking-wider mb-2">
          <GraduationCap className="w-4 h-4" />
          <span>05 // Academic & Languages</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold">{t.education.title}</h2>
        <p className={`mt-2 ${mutedText}`}>{t.education.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {t.education.academic.map((edu, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${surfaceCard}`}
            >
              <div>
                <h3 className="text-base sm:text-lg font-bold">{edu.degree}</h3>
                <p className="text-sm text-emerald-500 font-semibold mt-1">{edu.institution}</p>
                <p className={`text-xs mt-0.5 ${mutedText}`}>{edu.location}</p>
              </div>
              <span
                className={`font-mono text-xs px-3 py-1.5 rounded-lg border self-start sm:self-center shrink-0 ${subSurface}`}
              >
                {edu.period}
              </span>
            </div>
          ))}
        </div>

        <div className={`rounded-2xl border p-6 ${surfaceCard}`}>
          <div className="flex items-center gap-2 text-cyan-500 font-mono text-xs uppercase tracking-wider mb-4">
            <Globe className="w-4 h-4" />
            <span>{lang === 'es' ? 'Idiomas' : 'Languages'}</span>
          </div>

          <div className="space-y-3">
            {t.education.languages.map((l, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border ${subSurface}`}>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{l.language}</span>
                  <span className="font-mono text-xs text-emerald-500 font-semibold">{l.level}</span>
                </div>
                <p className={`text-xs mt-1 ${mutedText}`}>{l.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
