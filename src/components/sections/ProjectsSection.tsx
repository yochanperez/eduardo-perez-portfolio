import type { Dispatch, SetStateAction } from 'react';
import { Cpu, ExternalLink, ChevronRight, Activity, ArrowRight } from 'lucide-react';
import type { PortfolioLocale } from '../../types/portfolio';

interface ProjectsSectionProps {
  t: PortfolioLocale;
  isDark: boolean;
  selectedNodes: Record<string, string>;
  setSelectedNodes: Dispatch<SetStateAction<Record<string, string>>>;
  onSelectTag: (tag: string) => void;
}

export function ProjectsSection({
  t,
  isDark,
  selectedNodes,
  setSelectedNodes,
  onSelectTag
}: ProjectsSectionProps) {
  const surfaceCard = isDark
    ? 'border-zinc-800 bg-zinc-900/60 text-zinc-100'
    : 'border-zinc-200 bg-white/90 text-zinc-900 shadow-sm';
  const subSurface = isDark ? 'border-zinc-800 bg-zinc-950/90' : 'border-zinc-200 bg-zinc-50';
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';
  const bodyText = isDark ? 'text-zinc-300' : 'text-zinc-700';

  return (
    <section
      id="projects"
      className={`py-20 border-b ${isDark ? 'border-zinc-800/70' : 'border-zinc-200'}`}
    >
      <div className="mb-10">
        <div className="flex items-center gap-2 text-emerald-500 font-mono text-xs uppercase tracking-wider mb-2">
          <Cpu className="w-4 h-4" />
          <span>01 // System Architecture Explorer</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold">{t.projects.title}</h2>
        <p className={`mt-2 max-w-3xl ${mutedText}`}>{t.projects.subtitle}</p>
      </div>

      <div className="space-y-10">
        {t.projects.items.map((project) => {
          const activeNodeId = selectedNodes[project.id] || project.nodes[0].id;
          const activeNode = project.nodes.find((n) => n.id === activeNodeId) || project.nodes[0];

          return (
            <article key={project.id} className={`rounded-2xl border overflow-hidden transition-all ${surfaceCard}`}>
              <div
                className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${
                  isDark ? 'border-zinc-800 bg-zinc-950/90' : 'border-zinc-200 bg-zinc-100/90'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="font-mono text-xs text-emerald-500 font-medium">{project.category}</span>
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 font-mono text-xs text-emerald-500 hover:bg-emerald-500/20 transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{project.domain}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold">{project.name}</h3>
                    <p className={`mt-2 text-sm sm:text-base max-w-3xl leading-relaxed ${bodyText}`}>
                      {project.shortDesc}
                    </p>
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs sm:text-sm transition-colors shrink-0 self-start"
                  >
                    <span>{t.projects.viewLive}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className={`text-xs font-mono mb-3 ${mutedText}`}>{t.projects.clickNodeHint}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.nodes.map((node, idx) => {
                          const isSelected = node.id === activeNode.id;
                          return (
                            <button
                              key={node.id}
                              type="button"
                              onClick={() =>
                                setSelectedNodes((prev) => ({
                                  ...prev,
                                  [project.id]: node.id
                                }))
                              }
                              className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                                isSelected
                                  ? isDark
                                    ? 'border-emerald-400 bg-emerald-500/10 shadow-lg shadow-emerald-500/10'
                                    : 'border-emerald-500 bg-emerald-50 shadow-sm'
                                  : isDark
                                  ? 'border-zinc-800 bg-zinc-950/70 hover:border-zinc-600'
                                  : 'border-zinc-200 bg-zinc-50 hover:border-zinc-400'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[11px] text-cyan-500 font-semibold">
                                  0{idx + 1} · {node.role}
                                </span>
                                <ChevronRight
                                  className={`w-4 h-4 transition-transform ${
                                    isSelected ? 'text-emerald-500 translate-x-0.5' : mutedText
                                  }`}
                                />
                              </div>
                              <div className="mt-1 font-bold text-sm">{node.label}</div>
                              <div className={`mt-1 font-mono text-xs ${mutedText}`}>{node.tech}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {project.screenshot && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-4 block rounded-xl border overflow-hidden group ${
                          isDark ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-zinc-100'
                        }`}
                      >
                        <img
                          src={project.screenshot}
                          alt={`Captura de ${project.name}`}
                          loading="lazy"
                          className="w-full h-48 sm:h-56 object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                        />
                        <div className="px-3.5 py-2 flex items-center justify-between text-[11px] font-mono border-t border-zinc-800/60 bg-zinc-950/90 text-zinc-300">
                          <span>{project.domain}</span>
                          <span className="inline-flex items-center gap-1 text-emerald-400">
                            {t.projects.viewLive}
                            <ExternalLink className="w-3 h-3" />
                          </span>
                        </div>
                      </a>
                    )}
                  </div>

                  <div className={`lg:col-span-5 rounded-xl border p-5 sm:p-6 flex flex-col justify-between ${subSurface}`}>
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-800/40">
                        <span className="font-mono text-xs uppercase tracking-wider text-emerald-500 font-semibold">
                          Inspector // {activeNode.role}
                        </span>
                        <Activity className="w-4 h-4 text-cyan-500" />
                      </div>

                      <h4 className="mt-4 text-lg font-bold">{activeNode.label}</h4>
                      <div className="mt-1 inline-block font-mono text-xs px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/30 text-cyan-500">
                        {activeNode.tech}
                      </div>

                      <p className={`mt-4 text-sm leading-relaxed ${bodyText}`}>{activeNode.description}</p>
                    </div>

                    <div
                      className={`mt-6 p-3.5 rounded-lg border font-mono text-xs ${
                        isDark
                          ? 'border-zinc-800 bg-zinc-900 text-emerald-300'
                          : 'border-zinc-200 bg-white text-emerald-700'
                      }`}
                    >
                      <div className={`text-[10px] uppercase mb-1 ${mutedText}`}>Data / Deployment Flow</div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <ArrowRight className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                        <span>{activeNode.flow}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`mt-6 pt-6 border-t ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
                  <ul className="space-y-2">
                    {project.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className={`flex items-start gap-2 text-xs sm:text-sm ${bodyText}`}>
                        <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => onSelectTag(tag)}
                        className={`px-2.5 py-1 rounded-md border font-mono text-[11px] transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-emerald-500/50'
                            : 'bg-zinc-100 border-zinc-200 text-zinc-700 hover:border-emerald-500'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
