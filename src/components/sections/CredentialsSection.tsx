import { Award, Sparkles, Check, Copy } from 'lucide-react';
import type { PortfolioLocale } from '../../types/portfolio';

interface CredentialsSectionProps {
  t: PortfolioLocale;
  isDark: boolean;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}

export function CredentialsSection({ t, isDark, copiedKey, onCopy }: CredentialsSectionProps) {
  const surfaceCard = isDark
    ? 'border-zinc-800 bg-zinc-900/60 text-zinc-100'
    : 'border-zinc-200 bg-white/90 text-zinc-900 shadow-sm';
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';
  const bodyText = isDark ? 'text-zinc-300' : 'text-zinc-700';

  return (
    <section
      id="credentials"
      className={`py-20 border-b ${isDark ? 'border-zinc-800/70' : 'border-zinc-200'}`}
    >
      <div className="mb-10">
        <div className="flex items-center gap-2 text-cyan-500 font-mono text-xs uppercase tracking-wider mb-2">
          <Award className="w-4 h-4" />
          <span>04 // Verified Credentials & Publications</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold">{t.credentials.title}</h2>
        <p className={`mt-2 max-w-2xl ${mutedText}`}>{t.credentials.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {t.credentials.items.map((item, idx) => {
          const copyKey = `cred-${idx}`;
          return (
            <div key={idx} className={`rounded-2xl border p-6 flex flex-col justify-between ${surfaceCard}`}>
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs text-emerald-500">
                    <Sparkles className="w-3.5 h-3.5" />
                    {item.type}
                  </span>
                  <span className={`font-mono text-xs ${mutedText}`}>{item.date}</span>
                </div>

                <h3 className="text-lg font-bold leading-snug">{item.title}</h3>
                <p className={`mt-2.5 text-sm leading-relaxed ${bodyText}`}>{item.detail}</p>
              </div>

              <div
                className={`mt-5 pt-4 border-t flex items-center justify-between gap-2 font-mono text-xs ${
                  isDark ? 'border-zinc-800' : 'border-zinc-200'
                }`}
              >
                <div className="truncate">
                  <span className={mutedText}>{item.credentialLabel}: </span>
                  <span className="text-cyan-500 font-semibold">{item.credentialValue}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onCopy(copyKey, item.credentialValue)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border shrink-0 transition-colors cursor-pointer ${
                    isDark
                      ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-cyan-500/50'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-cyan-500'
                  }`}
                >
                  {copiedKey === copyKey ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-500">{t.credentials.copiedId}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.credentials.copyId}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
