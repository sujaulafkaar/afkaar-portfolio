import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EDUCATION_ITEMS } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Education"
          title="Academic foundation in"
          italicAccent="information technology."
        />

        <div className="space-y-6">
          {EDUCATION_ITEMS.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative overflow-hidden rounded-3xl border border-[#7137A8]/20 bg-white/90 p-6 shadow-sm transition-all hover:border-[#7137A8]/45 dark:border-[#D8B4FE]/18 dark:bg-[#1B1126]/95 dark:hover:border-[#F5DF91]/35 sm:p-8"
            >
              {/* Subtle top-right decorative corner gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#7137A8]/10 blur-3xl dark:bg-[#F5DF91]/10"
              />

              <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-2xl space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7137A8] px-3 py-1 text-xs font-bold text-[#FAF7FC] dark:bg-[#D8B4FE]/20 dark:text-[#F5DF91]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      {edu.status}
                    </span>
                    <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#6F5B84] dark:text-[#D8B4FE]">
                      <Calendar className="h-3.5 w-3.5 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#21102F] dark:text-[#FAF7FC]">
                    {edu.qualification}
                  </h3>

                  <p className="flex flex-wrap items-center gap-2 text-base font-semibold text-[#7137A8] dark:text-[#F5DF91]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>{edu.institution}</span>
                    <span className="text-[#6F5B84] dark:text-[#A690BE]">&bull;</span>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-[#4E3B63] dark:text-[#D7C7E8]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {edu.location}
                    </span>
                  </p>

                  <p className="pt-1 text-base leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
                    {edu.summary}
                  </p>
                </div>

                {/* Focus Areas */}
                <div className="lg:w-72 lg:shrink-0">
                  <p className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-widest text-[#7137A8] dark:text-[#F5DF91]">
                    Core Study Areas
                  </p>
                  <ul className="space-y-2">
                    {edu.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-center gap-2.5 rounded-xl border border-[#7137A8]/15 bg-[#FAF7FC] px-3.5 py-2.5 text-xs font-semibold text-[#21102F] dark:border-[#D8B4FE]/15 dark:bg-[#130C1B]/80 dark:text-[#FAF7FC]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7137A8] dark:bg-[#F5DF91]" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
