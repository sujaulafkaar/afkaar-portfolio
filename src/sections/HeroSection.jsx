import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Terminal,
  Briefcase,
  FolderGit2,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../assets/SocialIcons';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

const HERO_TABS = [
  { id: 'stack', label: 'Stack', icon: Terminal },
  { id: 'status', label: 'Status', icon: Briefcase },
  { id: 'projects', label: 'Systems', icon: FolderGit2 },
];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState('stack');

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Introduction & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Status Pill */}
            <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#7137A8]/25 bg-white/85 px-4 py-1.5 text-xs font-medium text-[#21102F] shadow-sm backdrop-blur-md dark:border-[#F5DF91]/30 dark:bg-[#21102F]/85 dark:text-[#FAF7FC]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5DF91] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7137A8] dark:bg-[#F5DF91]" />
              </span>
              <span className="font-mono-tech tracking-wide">
                Software Developer Intern @ Brainiacs Pvt Ltd.
              </span>
              <span className="hidden text-[#7137A8] dark:text-[#D8B4FE] sm:inline">&bull;</span>
              <span className="hidden items-center gap-1 text-[#6F5B84] dark:text-[#D8B4FE] sm:inline-flex">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            {/* Name & Title */}
            <p className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#7137A8] dark:text-[#F5DF91] sm:text-sm">
              {PERSONAL_INFO.title}
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#21102F] dark:text-[#FAF7FC] sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              <span className="block">AFKAAR</span>
              <span className="mt-1 block bg-gradient-to-r from-[#21102F] via-[#7137A8] to-[#7137A8] bg-clip-text text-transparent dark:from-[#FAF7FC] dark:via-[#D8B4FE] dark:to-[#F5DF91]">
                KIFAYATHULLA
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8] sm:text-xl">
              <span className="font-serif-luxury text-2xl italic text-[#7137A8] dark:text-[#F5DF91] sm:text-[1.65rem]">
                &ldquo;
              </span>
              {PERSONAL_INFO.tagline}
              <span className="font-serif-luxury text-2xl italic text-[#7137A8] dark:text-[#F5DF91] sm:text-[1.65rem]">
                &rdquo;
              </span>
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#21102F] px-6 py-3.5 text-sm font-bold text-[#F5DF91] shadow-lg shadow-[#21102F]/15 transition-all hover:-translate-y-0.5 hover:bg-[#7137A8] hover:text-white dark:bg-[#F5DF91] dark:text-[#21102F] dark:shadow-[#F5DF91]/10 dark:hover:bg-[#FAF7FC] dark:hover:text-[#21102F]"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PERSONAL_INFO.cvFile}
                download={PERSONAL_INFO.cvDownloadName}
                className="inline-flex items-center gap-2 rounded-full border border-[#7137A8]/35 bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#21102F] transition-all hover:-translate-y-0.5 hover:border-[#7137A8] hover:bg-[#F3ECFA] dark:border-[#D8B4FE]/30 dark:bg-[#21102F]/90 dark:text-[#FAF7FC] dark:hover:border-[#F5DF91] dark:hover:text-[#F5DF91]"
              >
                <Download className="h-4 w-4 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
                <span>Download My CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#7137A8]/25 bg-[#F3ECFA]/80 px-6 py-3.5 text-sm font-semibold text-[#21102F] transition-all hover:-translate-y-0.5 hover:border-[#7137A8] hover:bg-[#D8B4FE]/35 dark:border-[#D8B4FE]/25 dark:bg-[#1B1126]/80 dark:text-[#FAF7FC] dark:hover:border-[#F5DF91] dark:hover:text-[#F5DF91]"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links Row */}
            <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-[#7137A8]/15 pt-6 dark:border-[#D8B4FE]/12">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#6F5B84] dark:text-[#A690BE]">
                Verified Profiles
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#7137A8]/20 bg-white/80 px-4 py-2 text-xs font-semibold text-[#21102F] transition-all hover:border-[#7137A8] hover:text-[#7137A8] dark:border-[#D8B4FE]/20 dark:bg-[#1B1126] dark:text-[#FAF7FC] dark:hover:border-[#F5DF91] dark:hover:text-[#F5DF91]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#7137A8]/20 bg-white/80 px-4 py-2 text-xs font-semibold text-[#21102F] transition-all hover:border-[#7137A8] hover:text-[#7137A8] dark:border-[#D8B4FE]/20 dark:bg-[#1B1126] dark:text-[#FAF7FC] dark:hover:border-[#F5DF91] dark:hover:text-[#F5DF91]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#7137A8]/20 bg-white/80 px-4 py-2 text-xs font-semibold text-[#21102F] transition-all hover:border-[#7137A8] hover:text-[#7137A8] dark:border-[#D8B4FE]/20 dark:bg-[#1B1126] dark:text-[#FAF7FC] dark:hover:border-[#F5DF91] dark:hover:text-[#F5DF91]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Architectural Developer Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-[#7137A8]/20 bg-white/90 p-1.5 shadow-2xl shadow-[#21102F]/10 backdrop-blur-xl dark:border-[#D8B4FE]/18 dark:bg-[#1B1126]/90 dark:shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
              {/* Subtle top accent bar */}
              <div className="rounded-[1.35rem] border border-[#7137A8]/12 bg-gradient-to-br from-[#FAF7FC] via-white to-[#F3ECFA] p-5 dark:border-[#D8B4FE]/10 dark:from-[#21102F] dark:via-[#1B1126] dark:to-[#130C1B] sm:p-6">
                {/* Window Header */}
                <div className="flex items-center justify-between border-b border-[#7137A8]/12 pb-4 dark:border-[#D8B4FE]/12">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#7137A8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D8B4FE]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F5DF91]" />
                  </div>
                  <span className="font-mono-tech text-[11px] font-medium text-[#6F5B84] dark:text-[#D8B4FE]">
                    developer.profile.json
                  </span>
                </div>

                {/* Interactive Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label="Developer profile overview tabs"
                  className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-[#F3ECFA] p-1 dark:bg-[#130C1B]"
                >
                  {HERO_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-all ${
                          selected
                            ? 'bg-[#21102F] text-[#F5DF91] shadow-sm dark:bg-[#7137A8] dark:text-[#FAF7FC]'
                            : 'text-[#4E3B63] hover:text-[#21102F] dark:text-[#A690BE] dark:hover:text-[#FAF7FC]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab Content */}
                <div className="mt-5 min-h-[250px]">
                  {activeTab === 'stack' && (
                    <div className="space-y-4">
                      {SKILL_CATEGORIES.map((cat) => (
                        <div key={cat.id} className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#7137A8] dark:text-[#F5DF91]">
                              {cat.label}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {cat.skills.map((skill) => (
                              <span
                                key={skill}
                                className="font-mono-tech rounded-lg border border-[#7137A8]/15 bg-white px-2.5 py-1 text-[11px] font-medium text-[#21102F] dark:border-[#D8B4FE]/15 dark:bg-[#130C1B]/90 dark:text-[#D8B4FE]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'status' && (
                    <div className="space-y-4">
                      <div className="rounded-2xl border border-[#7137A8]/15 bg-white p-4 dark:border-[#F5DF91]/25 dark:bg-[#130C1B]/80">
                        <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-[#F5DF91]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#21102F] dark:bg-[#F5DF91]/15 dark:text-[#F5DF91]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Ongoing Internship
                        </span>
                        <p className="mt-2.5 text-sm font-bold text-[#21102F] dark:text-[#FAF7FC]">
                          Software Developer Intern
                        </p>
                        <p className="text-xs font-medium text-[#7137A8] dark:text-[#D8B4FE]">
                          Brainiacs Pvt Ltd.
                        </p>
                        <p className="font-mono-tech mt-1 text-[11px] text-[#6F5B84] dark:text-[#A690BE]">
                          21 Sep 2026 – 21 Mar 2027
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[#7137A8]/15 bg-white p-4 dark:border-[#D8B4FE]/15 dark:bg-[#130C1B]/80">
                        <span className="font-mono-tech inline-block rounded-full bg-[#7137A8]/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7137A8] dark:bg-[#D8B4FE]/15 dark:text-[#D8B4FE]">
                          Completed • 2024–2026
                        </span>
                        <p className="mt-2.5 text-sm font-bold text-[#21102F] dark:text-[#FAF7FC]">
                          Higher National Diploma in IT (HNDIT)
                        </p>
                        <p className="text-xs text-[#4E3B63] dark:text-[#D7C7E8]">
                          ATI / SLIATE Sammanthurai
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === 'projects' && (
                    <div className="space-y-3">
                      {PROJECTS.map((proj) => (
                        <a
                          key={proj.id}
                          href="#projects"
                          className="group block rounded-xl border border-[#7137A8]/15 bg-white p-3.5 transition-all hover:border-[#7137A8] dark:border-[#D8B4FE]/15 dark:bg-[#130C1B]/80 dark:hover:border-[#F5DF91]/50"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#21102F] group-hover:text-[#7137A8] dark:text-[#FAF7FC] dark:group-hover:text-[#F5DF91]">
                              {proj.number}. {proj.title}
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 text-[#7137A8] transition-transform group-hover:translate-x-0.5 dark:text-[#F5DF91]"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-1 text-[11px] text-[#6F5B84] dark:text-[#A690BE]">
                            {proj.technologies.join(' • ')}
                          </p>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Footer */}
                <div className="mt-5 flex items-center justify-between border-t border-[#7137A8]/12 pt-4 text-[11px] dark:border-[#D8B4FE]/12">
                  <span className="font-mono-tech text-[#6F5B84] dark:text-[#A690BE]">
                    React &bull; Node.js &bull; MySQL / SQLite
                  </span>
                  <span className="font-semibold text-[#7137A8] dark:text-[#F5DF91]">
                    Sri Lanka
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
