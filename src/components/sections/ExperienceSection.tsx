import { Briefcase, ChevronRight, ShieldCheck, Play, RotateCcw, CheckCircle2 } from 'lucide-react';
import type { PortfolioLocale, QaStatus } from '../../types/portfolio';

interface ExperienceSectionProps {
  t: PortfolioLocale;
  isDark: boolean;
  qaStatus: QaStatus;
  completedTests: string[];
  activeTestIndex: number;
  onRunSuite: () => void;
  onResetSuite: () => void;
}

export function ExperienceSection({
  t,
  isDark,
  qaStatus,
  completedTests,
  activeTestIndex,
  onRunSuite,
  onResetSuite
}: ExperienceSectionProps) {
  const surfaceCard = isDark
    ? 'border-zinc-800 bg-zinc-900/60 text-zinc-100'
    : 'border-zinc-200 bg-white/90 text-zinc-900 shadow-sm';
  const subSurface = isDark ? 'border-zinc-800 bg-zinc-950/90' : 'border-zinc-200 bg-zinc-50';
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';
  const bodyText = isDark ? 'text-zinc-300' : 'text-zinc-700';

  return (
    <section
      id="experience"
      className={`py-20 border-b ${isDark ? 'border-zinc-800/70' : 'border-zinc-200'}`}
    >
      <div className="mb-10">
        <div className="flex items-center gap-2 text-cyan-500 font-mono text-xs uppercase tracking-wider mb-2">
          <Briefcase className="w-4 h-4" />
          <span>02 // QA & Software Engineering</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold">{t.experience.title}</h2>
        <p className={`mt-2 max-w-3xl ${mutedText}`}>{t.experience.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-6">
          {t.experience.items.map((exp, idx) => (
            <div key={idx} className={`rounded-2xl border p-6 sm:p-7 ${surfaceCard}`}>
              <div
                className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b ${
                  isDark ? 'border-zinc-800' : 'border-zinc-200'
                }`}
              >
                <div>
                  <h3 className="text-xl font-bold">{exp.role}</h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-semibold text-emerald-500">{exp.company}</span>
                    <span className={mutedText}>•</span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-500">
                      {exp.projectContext}
                    </span>
                  </div>
                </div>
                <div className={`font-mono text-xs sm:text-right ${mutedText}`}>
                  <div className="font-semibold text-emerald-500">{exp.period}</div>
                  <div>{exp.location}</div>
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {exp.bullets.map((item, bIdx) => (
                  <li key={bIdx} className={`flex items-start gap-2.5 text-sm leading-relaxed ${bodyText}`}>
                    <ChevronRight className="w-4 h-4 text-cyan-500 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-2.5 py-1 rounded-md border font-mono text-xs ${
                      isDark
                        ? 'bg-zinc-950 border-zinc-800 text-emerald-300'
                        : 'bg-zinc-100 border-zinc-200 text-emerald-700'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={`lg:col-span-6 rounded-2xl border overflow-hidden ${surfaceCard}`}>
          <div
            className={`px-5 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
              isDark ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-zinc-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <div>
                <h3 className="text-sm font-bold">{t.experience.simulatorTitle}</h3>
                <p className={`text-[11px] ${mutedText}`}>{t.experience.simulatorSubtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onRunSuite}
                disabled={qaStatus === 'running'}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-zinc-950 font-semibold text-xs transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{qaStatus === 'running' ? t.experience.runningSuite : t.experience.runSuite}</span>
              </button>

              {qaStatus !== 'idle' && (
                <button
                  type="button"
                  onClick={onResetSuite}
                  className={`p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                    isDark
                      ? 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                      : 'border-zinc-300 bg-white text-zinc-600 hover:text-zinc-950'
                  }`}
                  title={t.experience.resetSuite}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="p-5 space-y-3">
            {t.experience.testCases.map((tc, index) => {
              const isPassed = completedTests.includes(tc.id);
              const isRunningThis = qaStatus === 'running' && activeTestIndex === index;

              return (
                <div
                  key={tc.id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    isPassed
                      ? isDark
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : 'border-emerald-400 bg-emerald-50'
                      : isRunningThis
                      ? 'border-cyan-500 bg-cyan-500/10'
                      : subSurface
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-500 font-semibold">
                        {tc.runner}
                      </span>
                      <span className={mutedText}>{tc.id}</span>
                    </div>

                    <span className="font-mono text-xs">
                      {isPassed ? (
                        <span className="inline-flex items-center gap-1 text-emerald-500 font-semibold">
                          <CheckCircle2 className="w-4 h-4" />
                          PASS
                        </span>
                      ) : isRunningThis ? (
                        <span className="text-cyan-500 animate-pulse">RUNNING...</span>
                      ) : (
                        <span className={mutedText}>READY</span>
                      )}
                    </span>
                  </div>

                  <div className="mt-2 text-xs sm:text-sm font-semibold">{tc.name}</div>
                  <p className={`mt-1 text-xs ${mutedText}`}>{tc.detail}</p>
                </div>
              );
            })}

            <div
              className={`mt-2 px-3.5 py-2.5 rounded-lg border font-mono text-xs flex items-center justify-between ${
                qaStatus === 'completed'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                  : `${subSurface} ${mutedText}`
              }`}
            >
              <span>{qaStatus === 'completed' ? t.experience.suitePassed : t.experience.suiteReady}</span>
              <span className="font-semibold">
                {completedTests.length}/{t.experience.testCases.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
