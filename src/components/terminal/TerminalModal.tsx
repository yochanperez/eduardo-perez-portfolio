import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { CV_FILE_PATH } from '../../data/portfolioData';
import type { Lang, PortfolioLocale, TerminalEntry, Theme } from '../../types/portfolio';

interface TerminalModalProps {
  t: PortfolioLocale;
  lang: Lang;
  isDark: boolean;
  isOpen: boolean;
  onClose: () => void;
  onScrollToSection: (id: string) => void;
  onRunQaSuite: () => void;
  onSetLang: (lang: Lang) => void;
  onSetTheme: (theme: Theme) => void;
  onDownloadCv: () => void;
}

export function TerminalModal({
  t,
  lang,
  isDark,
  isOpen,
  onClose,
  onScrollToSection,
  onRunQaSuite,
  onSetLang,
  onSetTheme,
  onDownloadCv
}: TerminalModalProps) {
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<TerminalEntry[]>([]);
  const terminalInputRef = useRef<HTMLInputElement | null>(null);
  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => terminalInputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalHistory]);

  if (!isOpen) return null;

  const openExternalUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const executeTerminalCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setTerminalHistory([]);
      setTerminalInput('');
      return;
    }

    let outputLines: string[] = [];

    if (lower === 'help') {
      outputLines = [
        lang === 'es' ? 'Comandos disponibles:' : 'Available commands:',
        '  about        → ' + (lang === 'es' ? 'Resumen de perfil profesional' : 'Professional profile summary'),
        '  projects     → ' + (lang === 'es' ? 'Ir a PixelStore y Yözen Spa' : 'Jump to PixelStore & Yözen Spa'),
        '  qa           → ' + (lang === 'es' ? 'Ir a experiencia OpenLAB y ejecutar suite QA' : 'Jump to OpenLAB & run QA suite'),
        '  stack        → ' + (lang === 'es' ? 'Ir a matriz de habilidades técnicas' : 'Jump to technical stack matrix'),
        '  credentials  → ' + (lang === 'es' ? 'Ver ponencia 2026 y certificación Cisco' : 'View 2026 talk & Cisco certification'),
        '  contact      → ' + (lang === 'es' ? 'Mostrar correo, teléfono, GitHub, LinkedIn y ORCID' : 'Show email, phone, GitHub, LinkedIn & ORCID'),
        '  cv           → ' + (lang === 'es' ? 'Descargar CV en PDF' : 'Download CV PDF'),
        '  pixelstore   → ' + (lang === 'es' ? 'Abrir PixelStore en nueva pestaña' : 'Open PixelStore in a new tab'),
        '  yozenspa     → ' + (lang === 'es' ? 'Abrir Yözen Spa en nueva pestaña' : 'Open Yözen Spa in a new tab'),
        '  github       → ' + (lang === 'es' ? 'Abrir GitHub en nueva pestaña' : 'Open GitHub in a new tab'),
        '  linkedin     → ' + (lang === 'es' ? 'Abrir LinkedIn en nueva pestaña' : 'Open LinkedIn in a new tab'),
        '  lang es | en → ' + (lang === 'es' ? 'Cambiar idioma de la interfaz' : 'Switch interface language'),
        '  theme        → ' + (lang === 'es' ? 'Alternar modo oscuro / claro' : 'Toggle dark / light theme'),
        '  clear        → ' + (lang === 'es' ? 'Limpiar consola' : 'Clear console')
      ];
    } else if (lower === 'about') {
      outputLines = [
        'Eduardo Yoshihiko Pérez Iwanaga — Quito, Ecuador',
        t.hero.role,
        'Universidad UTE (2024 - Presente) | English B1 (EF Education First) | Spanish (Native)'
      ];
      onScrollToSection('about');
    } else if (lower === 'projects') {
      outputLines = [
        '1. PixelStore (https://pixeltech.uaeftt-ute.site) — NestJS, React, PostgreSQL, MongoDB, OAuth 2.0, PayPal, Google Gemini, CI/CD',
        '2. Yözen Spa (https://yozens.shop) — Ubuntu VPS, Nginx, SSL, Cloudflare, Local SEO, Virtual Assistant'
      ];
      onScrollToSection('projects');
    } else if (lower === 'qa') {
      outputLines = [
        'OpenLAB (Sep. 2025 – Feb. 2026) — Proyecto EPMSA',
        'Iniciando simulación de pruebas unitarias Odoo y Cypress E2E...'
      ];
      onScrollToSection('experience');
      onRunQaSuite();
    } else if (lower === 'stack') {
      outputLines = [
        'Backend: TypeScript, NestJS, Python, FastAPI, Django, APIs RESTful, OAuth 2.0',
        'Frontend: React, HTML5, CSS3, Vite',
        'Databases: PostgreSQL, MongoDB',
        'QA & DevOps: Cypress, Unit/Functional Tests, Linux (Ubuntu/Mint), Nginx, PM2, Docker, GitHub Actions, Git/GitLab'
      ];
      onScrollToSection('skills');
    } else if (lower === 'credentials') {
      outputLines = [
        '• Ponente III Simposio Internacional de Ciencia Abierta 2026 (CERT-2026-0403)',
        '• Cisco Networking Academy — Introduction to Cybersecurity (Credly: 5ccb9efd-e9a6-44f6-a29d-ac8512c6d67c)'
      ];
      onScrollToSection('credentials');
    } else if (lower === 'contact') {
      outputLines = [
        'Email:    yochanperez@gmail.com',
        'Phone:    +593 98 780 5762',
        'GitHub:   https://github.com/yochanperez',
        'LinkedIn: https://linkedin.com/in/eduardo-iwanaga',
        'ORCID:    0009-0004-3658-2724'
      ];
      onScrollToSection('contact');
    } else if (lower === 'cv') {
      onDownloadCv();
      outputLines = [lang === 'es' ? `Descargando ${CV_FILE_PATH}...` : `Downloading ${CV_FILE_PATH}...`];
    } else if (lower === 'pixelstore') {
      const url = 'https://pixeltech.uaeftt-ute.site';
      openExternalUrl(url);
      outputLines = [lang === 'es' ? `Abriendo PixelStore (${url}) en una nueva pestaña...` : `Opening PixelStore (${url}) in a new tab...`];
    } else if (lower === 'contracts') {
      const url = 'https://github.com/yochanperez/api-contract-auditor';
      openExternalUrl(url);
      outputLines = [lang === 'es' ? `Abriendo API Contract Auditor (${url})...` : `Opening API Contract Auditor (${url})...`];
    } else if (lower === 'ports') {
      const url = 'https://github.com/yochanperez/port-security-auditor';
      openExternalUrl(url);
      outputLines = [lang === 'es' ? `Abriendo Port Security Auditor (${url})...` : `Opening Port Security Auditor (${url})...`];
    } else if (lower === 'jarvis') {
      const url = 'https://github.com/yochanperez/dev-jarvis-agent';
      openExternalUrl(url);
      outputLines = [lang === 'es' ? `Abriendo Dev J.A.R.V.I.S. Agent (${url})...` : `Opening Dev J.A.R.V.I.S. Agent (${url})...`];
    } else if (lower === 'copilot') {
      const url = 'https://github.com/yochanperez/linux-jarvis-copilot';
      openExternalUrl(url);
      outputLines = [lang === 'es' ? `Abriendo Linux J.A.R.V.I.S. Copilot (${url})...` : `Opening Linux J.A.R.V.I.S. Copilot (${url})...`];
    } else if (lower === 'sentinel') {
      const url = 'https://github.com/yochanperez/uptime-sentinel';
      openExternalUrl(url);
      outputLines = [lang === 'es' ? `Abriendo repositorio Uptime Sentinel (${url})...` : `Opening Uptime Sentinel repository (${url})...`];
    } else if (lower === 'devarcade') {
      const url = 'https://dev-arcade-eight.vercel.app';
      openExternalUrl(url);
      outputLines = [lang === 'es' ? `Abriendo Dev Arcade (${url}) en una nueva pestaña...` : `Opening Dev Arcade (${url}) in a new tab...`];
    } else if (lower === 'yozenspa') {
      const url = 'https://yozens.shop';
      openExternalUrl(url);
      outputLines = [lang === 'es' ? `Abriendo Yözen Spa (${url}) en una nueva pestaña...` : `Opening Yözen Spa (${url}) in a new tab...`];
    } else if (lower === 'github') {
      const url = 'https://github.com/yochanperez';
      openExternalUrl(url);
      outputLines = [lang === 'es' ? `Abriendo GitHub (${url}) en una nueva pestaña...` : `Opening GitHub (${url}) in a new tab...`];
    } else if (lower === 'linkedin') {
      const url = 'https://linkedin.com/in/eduardo-iwanaga';
      openExternalUrl(url);
      outputLines = [lang === 'es' ? `Abriendo LinkedIn (${url}) en una nueva pestaña...` : `Opening LinkedIn (${url}) in a new tab...`];
    } else if (lower === 'lang es') {
      onSetLang('es');
      outputLines = ['Idioma actualizado a Español (ES).'];
    } else if (lower === 'lang en') {
      onSetLang('en');
      outputLines = ['Language switched to English (EN).'];
    } else if (lower === 'theme') {
      const nextTheme: Theme = isDark ? 'light' : 'dark';
      onSetTheme(nextTheme);
      outputLines = [
        lang === 'es'
          ? `Tema cambiado a modo ${nextTheme === 'dark' ? 'oscuro' : 'claro'}.`
          : `Theme switched to ${nextTheme} mode.`
      ];
    } else {
      outputLines = [
        lang === 'es'
          ? `Comando no reconocido: "${cmd}". Escribe "help" para ver opciones.`
          : `Command not found: "${cmd}". Type "help" for available commands.`
      ];
    }

    setTerminalHistory((prev) => [...prev, { cmd, output: outputLines }]);
    setTerminalInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-zinc-700 bg-zinc-950 text-zinc-100 shadow-2xl overflow-hidden font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500" />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="ml-2 text-xs text-zinc-400">{t.terminal.title}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-zinc-400 hover:text-white cursor-pointer"
            aria-label="Close terminal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 h-72 overflow-y-auto space-y-3 text-xs leading-relaxed">
          <div className="text-emerald-400">{t.terminal.welcome}</div>
          <div className="text-zinc-500">{t.terminal.hint}</div>

          {terminalHistory.map((entry, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-cyan-400">
                <span className="text-emerald-500">$</span> {entry.cmd}
              </div>
              {entry.output.map((line, lIdx) => (
                <div key={lIdx} className="text-zinc-300 pl-3 whitespace-pre-wrap">
                  {line}
                </div>
              ))}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        <div className="px-4 py-2 border-t border-zinc-800/80 bg-zinc-900/60 flex flex-wrap gap-1.5">
          {['help', 'projects', 'qa', 'stack', 'cv', 'pixelstore', 'yozenspa', 'devarcade', 'sentinel', 'jarvis', 'contracts', 'ports', 'github', 'linkedin', 'theme'].map(
            (quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => executeTerminalCommand(quick)}
                className="px-2 py-1 rounded bg-zinc-800 hover:bg-emerald-500/20 hover:text-emerald-300 text-[11px] text-zinc-300 transition-colors cursor-pointer"
              >
                {quick}
              </button>
            )
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            executeTerminalCommand(terminalInput);
          }}
          className="px-4 py-3 border-t border-zinc-800 bg-zinc-900 flex items-center gap-2"
        >
          <span className="text-emerald-400 text-sm">$</span>
          <input
            ref={terminalInputRef}
            type="text"
            value={terminalInput}
            onChange={(e) => setTerminalInput(e.target.value)}
            placeholder={t.terminal.placeholder}
            className="w-full bg-transparent text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
