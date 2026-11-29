import { CodeXml, Server, LayoutDashboard, Database, ShieldCheck } from 'lucide-react';
import { TECH_USAGE_MAP } from '../../data/portfolioData';
import type { PortfolioLocale, SkillCategoryId, SkillTabId } from '../../types/portfolio';

interface SkillsSectionProps {
  t: PortfolioLocale;
  isDark: boolean;
  activeSkillTab: SkillTabId;
  setActiveSkillTab: (tab: SkillTabId) => void;
  selectedTech: string | null;
  setSelectedTech: (tech: string | null) => void;
}

export function SkillsSection({
  t,
  isDark,
  activeSkillTab,
  setActiveSkillTab,
  selectedTech,
  setSelectedTech
}: SkillsSectionProps) {
  const surfaceCard = isDark
    ? 'border-zinc-800 bg-zinc-900/60 text-zinc-100'
    : 'border-zinc-200 bg-white/90 text-zinc-900 shadow-sm';
  const subSurface = isDark ? 'border-zinc-800 bg-zinc-950/90' : 'border-zinc-200 bg-zinc-50';
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';

  const filteredCategories =
    activeSkillTab === 'all'
      ? t.skills.categories
      : t.skills.categories.filter((cat) => cat.id === activeSkillTab);

  const getCategoryIcon = (id: SkillCategoryId) => {
    switch (id) {
      case 'backend':
        return <Server className="w-5 h-5 text-emerald-500" />;
      case 'frontend':
        return <LayoutDashboard className="w-5 h-5 text-cyan-500" />;
      case 'databases':
        return <Database className="w-5 h-5 text-emerald-500" />;
      case 'devops':
        return <ShieldCheck className="w-5 h-5 text-cyan-500" />;
    }
  };

  return (
    <section
      id="skills"
      className={`py-20 border-b ${isDark ? 'border-zinc-800/70' : 'border-zinc-200'}`}
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-emerald-500 font-mono text-xs uppercase tracking-wider mb-2">
            <CodeXml className="w-4 h-4" />
            <span>03 // Interactive Tech Stack Matrix</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">{t.skills.title}</h2>
          <p className={`mt-2 max-w-2xl ${mutedText}`}>{t.skills.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {t.skills.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSkillTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                activeSkillTab === tab.id
                  ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/50 font-semibold'
                  : isDark
                  ? 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700 hover:text-zinc-200'
                  : 'bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {selectedTech && (
        <div
          className={`mb-6 p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
            isDark
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
              : 'border-emerald-400 bg-emerald-50 text-emerald-900'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span className="font-mono font-bold px-2.5 py-1 rounded bg-emerald-500 text-zinc-950">
              {selectedTech}
            </span>
            <span className="font-semibold">{t.skills.selectedTechPrefix}</span>
            <span className="font-mono">
              {(TECH_USAGE_MAP[selectedTech] || [t.skills.generalStackLabel]).join(' · ')}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedTech(null)}
            className="text-xs font-mono underline hover:opacity-80 cursor-pointer"
          >
            {t.skills.clearSelection}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCategories.map((category) => (
          <div key={category.id} className={`rounded-2xl border p-6 ${surfaceCard}`}>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${subSurface}`}>
                {getCategoryIcon(category.id)}
              </div>
              <div>
                <h3 className="text-lg font-bold">{category.title}</h3>
                <p className={`text-xs ${mutedText}`}>{category.description}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {category.items.map((skill) => {
                const isSelected = selectedTech === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => setSelectedTech(isSelected ? null : skill)}
                    className={`px-3 py-1.5 rounded-lg border font-mono text-xs transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500 text-zinc-950 border-emerald-400 font-bold shadow-md shadow-emerald-500/20'
                        : isDark
                        ? 'bg-zinc-950 border-zinc-800 text-zinc-200 hover:border-emerald-500/50'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-800 hover:border-emerald-500'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
