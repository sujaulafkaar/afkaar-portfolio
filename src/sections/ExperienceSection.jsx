import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Industry experience in"
          italicAccent="active practice."
          subtitle="Current software development internship building real-world engineering discipline."
        />

        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-px before:bg-gradient-to-b before:from-[#7137A8] before:via-[#D8B4FE] before:to-transparent dark:before:from-[#F5DF91] dark:before:via-[#7137A8] sm:before:left-7">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-14 sm:pl-18"
            >
              {/* Timeline node */}
              <div className="absolute top-6 left-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#7137A8] bg-[#FAF7FC] text-[#7137A8] shadow-sm dark:border-[#F5DF91] dark:bg-[#130C1B] dark:text-[#F5DF91] sm:left-3.5">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <div className="rounded-3xl border border-[#7137A8]/20 bg-white/90 p-6 shadow-sm transition-all hover:border-[#7137A8]/45 dark:border-[#D8B4FE]/18 dark:bg-[#1B1126]/95 dark:hover:border-[#F5DF91]/35 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5DF91] px-3 py-1 text-xs font-bold text-[#21102F]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#21102F]" />
                        {item.status}
                      </span>
                      <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[#6F5B84] dark:text-[#D8B4FE]">
                        <Calendar className="h-3.5 w-3.5 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold text-[#21102F] dark:text-[#FAF7FC]">
                      {item.role}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-base font-semibold text-[#7137A8] dark:text-[#F5DF91]">
                      <span>{item.company}</span>
                      <span className="text-[#6F5B84] dark:text-[#A690BE]">&bull;</span>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-[#4E3B63] dark:text-[#D7C7E8]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.location}
                      </span>
                    </p>
                  </div>

                  <span className="font-mono-tech rounded-xl border border-[#7137A8]/20 bg-[#F3ECFA] px-3 py-1.5 text-xs font-medium text-[#21102F] dark:border-[#D8B4FE]/20 dark:bg-[#21102F] dark:text-[#D8B4FE]">
                    {item.shortPeriod}
                  </span>
                </div>

                <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
                  {item.summary}
                </p>

                <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                  {item.confirmedScope.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-2xl border border-[#7137A8]/12 bg-[#FAF7FC] p-3.5 text-sm text-[#21102F] dark:border-[#D8B4FE]/12 dark:bg-[#130C1B]/80 dark:text-[#D7C7E8]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7137A8] dark:text-[#F5DF91]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
