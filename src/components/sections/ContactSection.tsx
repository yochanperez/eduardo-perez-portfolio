import { Lock, Mail, Phone, BookOpen, Check, Copy } from 'lucide-react';
import type { Lang, PortfolioLocale } from '../../types/portfolio';
import { Github, Linkedin } from '../icons/SocialIcons';

interface ContactSectionProps {
  t: PortfolioLocale;
  lang: Lang;
  isDark: boolean;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}

export function ContactSection({ t, lang, isDark, copiedKey, onCopy }: ContactSectionProps) {
  const surfaceCard = isDark
    ? 'border-zinc-800 bg-zinc-900/60 text-zinc-100'
    : 'border-zinc-200 bg-white/90 text-zinc-900 shadow-sm';
  const subSurface = isDark ? 'border-zinc-800 bg-zinc-950/90' : 'border-zinc-200 bg-zinc-50';
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';

  const channels = [
    {
      key: 'email',
      label: 'Email',
      value: 'yochanperez@gmail.com',
      href: 'mailto:yochanperez@gmail.com',
      icon: <Mail className="w-4 h-4 text-emerald-500" />
    },
    {
      key: 'phone',
      label: lang === 'es' ? 'Teléfono / WhatsApp' : 'Phone / WhatsApp',
      value: '+593 98 780 5762',
      href: 'tel:+593987805762',
      icon: <Phone className="w-4 h-4 text-cyan-500" />
    },
    {
      key: 'github',
      label: 'GitHub',
      value: 'github.com/yochanperez',
      href: 'https://github.com/yochanperez',
      icon: <Github className="w-4 h-4 text-emerald-500" />
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/eduardo-iwanaga',
      href: 'https://linkedin.com/in/eduardo-iwanaga',
      icon: <Linkedin className="w-4 h-4 text-cyan-500" />
    },
    {
      key: 'orcid',
      label: 'ORCID',
      value: '0009-0004-3658-2724',
      href: 'https://orcid.org/0009-0004-3658-2724',
      icon: <BookOpen className="w-4 h-4 text-emerald-500" />
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-cyan-500 font-mono text-xs uppercase tracking-wider mb-2">
          <Lock className="w-4 h-4" />
          <span>06 // Direct Contact & Verified Channels</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold">{t.contact.title}</h2>
        <p className={`mt-2 max-w-2xl ${mutedText}`}>{t.contact.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {channels.map((item) => (
          <div
            key={item.key}
            className={`rounded-xl border p-4 flex items-center justify-between gap-3 ${surfaceCard}`}
          >
            <a
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-3 min-w-0 group"
            >
              <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${subSurface}`}>
                {item.icon}
              </div>
              <div className="min-w-0">
                <div className={`text-[11px] font-mono ${mutedText}`}>{item.label}</div>
                <div className="text-xs sm:text-sm font-mono font-semibold truncate group-hover:text-emerald-500 transition-colors">
                  {item.value}
                </div>
              </div>
            </a>

            <button
              type="button"
              onClick={() => onCopy(item.key, item.value)}
              aria-label={`Copy ${item.label}`}
              className={`p-2 rounded-lg border shrink-0 transition-colors cursor-pointer ${
                isDark
                  ? 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-emerald-400'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-emerald-600'
              }`}
            >
              {copiedKey === item.key ? (
                <Check className="w-4 h-4 text-emerald-500" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
