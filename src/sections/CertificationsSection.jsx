import { motion } from 'framer-motion';
import { ShieldCheck, Info, CheckCircle2, Clock } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { CERTIFICATIONS_INFO } from '../data/portfolioData';

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow={CERTIFICATIONS_INFO.eyebrow}
          title="Verified credentials and"
          italicAccent="academic milestones."
          subtitle={CERTIFICATIONS_INFO.headline}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Verified Academic & Industry Milestones */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {CERTIFICATIONS_INFO.verifiedMilestones.map((item, idx) => {
              const isCompleted = item.status === 'Completed';
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex flex-col justify-between rounded-3xl border border-[#7137A8]/18 bg-white/90 p-6 dark:border-[#D8B4FE]/15 dark:bg-[#1B1126]/95"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F3ECFA] text-[#7137A8] dark:bg-[#21102F] dark:text-[#F5DF91]">
                        <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                          isCompleted
                            ? 'bg-[#7137A8] text-[#FAF7FC] dark:bg-[#D8B4FE]/20 dark:text-[#D8B4FE]'
                            : 'bg-[#F5DF91] text-[#21102F]'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Clock className="h-3 w-3" aria-hidden="true" />
                        )}
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[#21102F] dark:text-[#FAF7FC]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#7137A8] dark:text-[#D8B4FE]">
                      {item.issuer}
                    </p>
                  </div>

                  <p className="font-mono-tech mt-5 border-t border-[#7137A8]/12 pt-3 text-xs text-[#6F5B84] dark:border-[#D8B4FE]/12 dark:text-[#A690BE]">
                    {item.period}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Transparent Verification Notice */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="flex flex-col justify-between rounded-3xl border border-dashed border-[#7137A8]/35 bg-[#F3ECFA]/70 p-6 dark:border-[#F5DF91]/35 dark:bg-[#21102F]/65 lg:col-span-5 sm:p-7"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#7137A8] shadow-xs dark:bg-[#130C1B] dark:text-[#F5DF91]">
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verification Policy</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#21102F] dark:text-[#FAF7FC]">
                {CERTIFICATIONS_INFO.noticeTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
                {CERTIFICATIONS_INFO.noticeDescription}
              </p>
            </div>

            <p className="font-mono-tech mt-6 text-[11px] uppercase tracking-wider text-[#7137A8] dark:text-[#F5DF91]">
              100% Verified Credentials Only
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
