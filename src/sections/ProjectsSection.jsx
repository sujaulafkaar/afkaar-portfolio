import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Lock, Layers } from 'lucide-react';
import { GitHubIcon } from '../assets/SocialIcons';
import SectionHeading from '../components/SectionHeading';
import { PERSONAL_INFO, PROJECTS, PROJECT_FILTERS } from '../data/portfolioData';

export default function ProjectsSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = PROJECTS.filter((project) =>
    project.filterTags.includes(activeFilter)
  );

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Selected Projects"
          title="Applications built for"
          italicAccent="real-world workflows."
          subtitle="Structured full-stack and academic software systems focused on usability, role clarity, and reliable data management."
        />

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="mb-9 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  isSelected
                    ? 'bg-[#21102F] text-[#F5DF91] shadow-md dark:bg-[#F5DF91] dark:text-[#21102F]'
                    : 'border border-[#7137A8]/20 bg-white/80 text-[#4E3B63] hover:border-[#7137A8] hover:text-[#21102F] dark:border-[#D8B4FE]/20 dark:bg-[#1B1126] dark:text-[#D7C7E8] dark:hover:border-[#F5DF91]/40 dark:hover:text-[#F5DF91]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col justify-between rounded-3xl border border-[#7137A8]/18 bg-white/95 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#7137A8]/50 hover:shadow-xl hover:shadow-[#7137A8]/10 dark:border-[#D8B4FE]/16 dark:bg-[#1B1126]/95 dark:hover:border-[#F5DF91]/40 dark:hover:shadow-black/45 sm:p-7"
              >
                <div>
                  {/* Card Top Meta */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tech shrink-0 whitespace-nowrap rounded-full border border-[#7137A8]/25 bg-[#F3ECFA] px-3 py-1 text-[11px] font-bold tracking-wider text-[#7137A8] dark:border-[#F5DF91]/30 dark:bg-[#21102F] dark:text-[#F5DF91]">
                      PROJECT {project.number}
                    </span>
                    <span className="inline-flex items-center justify-end gap-1 text-right text-[11px] font-medium leading-tight text-[#6F5B84] dark:text-[#A690BE]">
                      <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{project.repositoryStatus}</span>
                    </span>
                  </div>

                  {/* Title & Category */}
                  <h3 className="mt-5 text-xl font-bold text-[#21102F] transition-colors group-hover:text-[#7137A8] dark:text-[#FAF7FC] dark:group-hover:text-[#F5DF91]">
                    {project.title}
                  </h3>
                  <p className="font-mono-tech mt-1 text-xs font-medium text-[#7137A8] dark:text-[#D8B4FE]">
                    {project.category}
                  </p>

                  {/* Summary */}
                  <p className="mt-4 text-sm leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
                    {project.summary}
                  </p>

                  {/* Confirmed Key Features */}
                  <ul className="mt-5 space-y-2 border-t border-[#7137A8]/12 pt-4 dark:border-[#D8B4FE]/12">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#21102F] dark:text-[#D7C7E8]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7137A8] dark:bg-[#F5DF91]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Actions */}
                <div className="mt-6 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-lg border border-[#7137A8]/16 bg-[#FAF7FC] px-2.5 py-1 text-[11px] font-medium text-[#21102F] dark:border-[#D8B4FE]/16 dark:bg-[#130C1B] dark:text-[#D8B4FE]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#7137A8]/12 pt-4 dark:border-[#D8B4FE]/12">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7137A8] transition-colors hover:text-[#21102F] dark:text-[#F5DF91] dark:hover:text-[#FAF7FC]"
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inspect Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View Afkaar Kifayathulla GitHub profile related to ${project.title}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#7137A8]/20 px-3 py-1.5 text-[11px] font-semibold text-[#21102F] transition-colors hover:border-[#7137A8] hover:bg-[#F3ECFA] dark:border-[#D8B4FE]/20 dark:text-[#D7C7E8] dark:hover:border-[#F5DF91]/45 dark:hover:text-[#F5DF91]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
