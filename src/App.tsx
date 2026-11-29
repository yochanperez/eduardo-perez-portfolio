import { useState, useEffect } from 'react';
import { CV_FILE_PATH, PORTFOLIO_DATA } from './data/portfolioData';
import type { Lang, QaStatus, SkillTabId, Theme } from './types/portfolio';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { CredentialsSection } from './components/sections/CredentialsSection';
import { EducationSection } from './components/sections/EducationSection';
import { ContactSection } from './components/sections/ContactSection';
import { TerminalModal } from './components/terminal/TerminalModal';

export default function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [theme, setTheme] = useState<Theme>('dark');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeSkillTab, setActiveSkillTab] = useState<SkillTabId>('all');
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [selectedNodes, setSelectedNodes] = useState<Record<string, string>>({
    pixelstore: 'ps-backend',
    yozenspa: 'yz-infra',
    devarcade: 'da-hub',
    sentinel: 'us-api',
    contractauditor: 'ca-core',
    portauditor: 'pa-scanner',
    jarvis: 'jv-brain'
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [qaStatus, setQaStatus] = useState<QaStatus>('idle');
  const [completedTests, setCompletedTests] = useState<string[]>([]);
  const [activeTestIndex, setActiveTestIndex] = useState<number>(-1);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const t = PORTFOLIO_DATA[lang];
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (qaStatus !== 'running') return;
    const total = t.experience.testCases.length;

    if (activeTestIndex >= total) {
      setQaStatus('completed');
      setActiveTestIndex(-1);
      return;
    }

    const timer = setTimeout(() => {
      const currentCase = t.experience.testCases[activeTestIndex];
      if (currentCase) {
        setCompletedTests((prev) => [...prev, currentCase.id]);
      }
      setActiveTestIndex((prev) => prev + 1);
    }, 520);

    return () => clearTimeout(timer);
  }, [qaStatus, activeTestIndex, t.experience.testCases]);

  const handleRunQaSuite = () => {
    setCompletedTests([]);
    setActiveTestIndex(0);
    setQaStatus('running');
  };

  const handleResetQaSuite = () => {
    setQaStatus('idle');
    setCompletedTests([]);
    setActiveTestIndex(-1);
  };

  const copyToClipboard = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const scrollToSection = (id: string) => {
    setTerminalOpen(false);
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const triggerCvDownload = () => {
    const link = document.createElement('a');
    link.href = CV_FILE_PATH;
    link.download = 'CV_Eduardo_Perez_2026.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans antialiased selection:bg-emerald-500/30 ${
        isDark
          ? 'bg-zinc-950 text-zinc-100 selection:text-emerald-200'
          : 'bg-slate-50 text-zinc-900 selection:text-emerald-900'
      }`}
    >
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          opacity: isDark ? 0.28 : 0.45,
          backgroundImage: isDark
            ? 'radial-gradient(circle at 18% 12%, rgba(16, 185, 129, 0.16), transparent 36%), radial-gradient(circle at 85% 28%, rgba(6, 182, 212, 0.14), transparent 36%), linear-gradient(to right, rgba(63, 63, 70, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(63, 63, 70, 0.22) 1px, transparent 1px)'
            : 'radial-gradient(circle at 18% 12%, rgba(16, 185, 129, 0.10), transparent 38%), radial-gradient(circle at 85% 28%, rgba(6, 182, 212, 0.10), transparent 38%), linear-gradient(to right, rgba(203, 213, 225, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(203, 213, 225, 0.45) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 48px 48px, 48px 48px'
        }}
      />

      <Navbar
        t={t}
        lang={lang}
        setLang={setLang}
        isDark={isDark}
        setTheme={setTheme}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection
          t={t}
          isDark={isDark}
          copiedKey={copiedKey}
          onCopy={copyToClipboard}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <ProjectsSection
          t={t}
          isDark={isDark}
          selectedNodes={selectedNodes}
          setSelectedNodes={setSelectedNodes}
          onSelectTag={(tag) => {
            setSelectedTech(tag);
            scrollToSection('skills');
          }}
        />

        <ExperienceSection
          t={t}
          isDark={isDark}
          qaStatus={qaStatus}
          completedTests={completedTests}
          activeTestIndex={activeTestIndex}
          onRunSuite={handleRunQaSuite}
          onResetSuite={handleResetQaSuite}
        />

        <SkillsSection
          t={t}
          isDark={isDark}
          activeSkillTab={activeSkillTab}
          setActiveSkillTab={setActiveSkillTab}
          selectedTech={selectedTech}
          setSelectedTech={setSelectedTech}
        />

        <CredentialsSection t={t} isDark={isDark} copiedKey={copiedKey} onCopy={copyToClipboard} />

        <EducationSection t={t} lang={lang} isDark={isDark} />

        <ContactSection t={t} lang={lang} isDark={isDark} copiedKey={copiedKey} onCopy={copyToClipboard} />
      </main>

      <Footer t={t} isDark={isDark} onOpenTerminal={() => setTerminalOpen(true)} />

      <TerminalModal
        t={t}
        lang={lang}
        isDark={isDark}
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onScrollToSection={scrollToSection}
        onRunQaSuite={handleRunQaSuite}
        onSetLang={setLang}
        onSetTheme={setTheme}
        onDownloadCv={triggerCvDownload}
      />
    </div>
  );
}
