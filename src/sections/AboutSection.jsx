import { motion } from 'framer-motion';
import { Code2, Database, Lightbulb, BookOpen, MapPin, GraduationCap, Briefcase } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolioData';

const PILLAR_ICONS = [Code2, Database, Lightbulb, BookOpen];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow={ABOUT_CONTENT.eyebrow}
          title="Practical software engineering with"
          italicAccent="clarity and structure."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative & Quick Verified Facts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 lg:col-span-6"
          >
            <h3 className="text-xl font-bold leading-snug text-[#21102F] dark:text-[#FAF7FC] sm:text-2xl">
              {ABOUT_CONTENT.headline}
            </h3>

            <div className="space-y-4 text-base leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Verified Profile Fact Bar */}
            <div className="grid gap-3 pt-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#7137A8]/18 bg-white/85 p-4 dark:border-[#D8B4FE]/15 dark:bg-[#1B1126]">
                <MapPin className="h-4 w-4 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
                <p className="font-mono-tech mt-2 text-[11px] uppercase tracking-wider text-[#6F5B84] dark:text-[#A690BE]">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#21102F] dark:text-[#FAF7FC]">
                  {PERSONAL_INFO.location}
                </p>
              </div>

              <div className="rounded-2xl border border-[#7137A8]/18 bg-white/85 p-4 dark:border-[#D8B4FE]/15 dark:bg-[#1B1126]">
                <GraduationCap className="h-4 w-4 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
                <p className="font-mono-tech mt-2 text-[11px] uppercase tracking-wider text-[#6F5B84] dark:text-[#A690BE]">
                  Education
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#21102F] dark:text-[#FAF7FC]">
                  HNDIT Graduate (2024–2026)
                </p>
              </div>

              <div className="rounded-2xl border border-[#7137A8]/18 bg-white/85 p-4 dark:border-[#D8B4FE]/15 dark:bg-[#1B1126]">
                <Briefcase className="h-4 w-4 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
                <p className="font-mono-tech mt-2 text-[11px] uppercase tracking-wider text-[#6F5B84] dark:text-[#A690BE]">
                  Current Role
                </p>
                <p className="mt-0.5 text-sm font-bold text-[#21102F] dark:text-[#FAF7FC]">
                  Software Intern
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Engineering Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_CONTENT.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-3xl border border-[#7137A8]/16 bg-white/90 p-6 transition-all hover:-translate-y-1 hover:border-[#7137A8]/45 hover:shadow-xl hover:shadow-[#7137A8]/10 dark:border-[#D8B4FE]/14 dark:bg-[#1B1126]/95 dark:hover:border-[#F5DF91]/40 dark:hover:shadow-black/40"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F3ECFA] text-[#7137A8] transition-colors group-hover:bg-[#21102F] group-hover:text-[#F5DF91] dark:bg-[#21102F] dark:text-[#F5DF91] dark:group-hover:bg-[#F5DF91] dark:group-hover:text-[#21102F]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="text-base font-bold text-[#21102F] dark:text-[#FAF7FC]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
