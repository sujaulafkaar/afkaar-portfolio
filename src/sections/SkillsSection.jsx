import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout, Server, Database, Wrench } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Core technologies across the"
          italicAccent="full stack."
          subtitle="Focused tools and frameworks I work with across frontend interfaces, backend APIs, real-time messaging, and relational databases."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#21102F] text-[#F5DF91] shadow-md dark:bg-[#F5DF91] dark:text-[#21102F]'
                : 'border border-[#7137A8]/20 bg-white/80 text-[#4E3B63] hover:border-[#7137A8] hover:text-[#21102F] dark:border-[#D8B4FE]/20 dark:bg-[#1B1126] dark:text-[#D7C7E8] dark:hover:border-[#F5DF91]/40 dark:hover:text-[#F5DF91]'
            }`}
          >
            All Categories
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  isSelected
                    ? 'bg-[#21102F] text-[#F5DF91] shadow-md dark:bg-[#F5DF91] dark:text-[#21102F]'
                    : 'border border-[#7137A8]/20 bg-white/80 text-[#4E3B63] hover:border-[#7137A8] hover:text-[#21102F] dark:border-[#D8B4FE]/20 dark:bg-[#1B1126] dark:text-[#D7C7E8] dark:hover:border-[#F5DF91]/40 dark:hover:text-[#F5DF91]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] || Layout;
              return (
                <motion.article
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl border border-[#7137A8]/18 bg-white/90 p-6 shadow-sm transition-all hover:border-[#7137A8]/45 hover:shadow-lg hover:shadow-[#7137A8]/10 dark:border-[#D8B4FE]/15 dark:bg-[#1B1126]/95 dark:hover:border-[#F5DF91]/35 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#7137A8] dark:text-[#F5DF91]">
                        {category.label}
                      </span>
                      <p className="mt-1 text-sm text-[#4E3B63] dark:text-[#D7C7E8]">
                        {category.subtitle}
                      </p>
                    </div>
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F3ECFA] text-[#7137A8] dark:bg-[#21102F] dark:text-[#F5DF91]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#7137A8]/20 bg-[#FAF7FC] px-4 py-2 text-sm font-semibold text-[#21102F] transition-colors hover:border-[#7137A8] hover:bg-[#F3ECFA] dark:border-[#D8B4FE]/18 dark:bg-[#130C1B] dark:text-[#FAF7FC] dark:hover:border-[#F5DF91]/50 dark:hover:text-[#F5DF91]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#7137A8] dark:bg-[#F5DF91]" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
