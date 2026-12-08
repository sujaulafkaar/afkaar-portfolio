import { Mail, MapPin, Download } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../assets/SocialIcons';
import MonogramMark from '../assets/MonogramMark';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[#7137A8]/15 bg-[#F3ECFA]/60 dark:border-[#D8B4FE]/12 dark:bg-[#130C1B]/90">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          {/* Identity */}
          <div className="space-y-3">
            <a href="#home" className="inline-flex items-center gap-3">
              <MonogramMark className="h-9 w-9" />
              <div>
                <p className="text-sm font-bold text-[#21102F] dark:text-[#FAF7FC]">
                  {PERSONAL_INFO.fullName}
                </p>
                <p className="font-mono-tech text-xs text-[#7137A8] dark:text-[#F5DF91]">
                  {PERSONAL_INFO.title}
                </p>
              </div>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
              {PERSONAL_INFO.tagline}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#6F5B84] dark:text-[#A690BE]">
              <MapPin className="h-3.5 w-3.5 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-mono-tech mb-4 text-xs font-semibold uppercase tracking-widest text-[#7137A8] dark:text-[#F5DF91]">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-[#4E3B63] transition-colors hover:text-[#21102F] dark:text-[#D7C7E8] dark:hover:text-[#F5DF91]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Connect */}
          <div className="space-y-4">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#7137A8] dark:text-[#F5DF91]">
              Connect
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email Afkaar Kifayathulla"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#7137A8]/20 bg-white text-[#21102F] transition-all hover:border-[#7137A8] hover:bg-[#7137A8] hover:text-white dark:border-[#D8B4FE]/20 dark:bg-[#21102F] dark:text-[#FAF7FC] dark:hover:border-[#F5DF91] dark:hover:bg-[#7137A8]/35 dark:hover:text-[#F5DF91]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Afkaar Kifayathulla on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#7137A8]/20 bg-white text-[#21102F] transition-all hover:border-[#7137A8] hover:bg-[#7137A8] hover:text-white dark:border-[#D8B4FE]/20 dark:bg-[#21102F] dark:text-[#FAF7FC] dark:hover:border-[#F5DF91] dark:hover:bg-[#7137A8]/35 dark:hover:text-[#F5DF91]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Afkaar Kifayathulla on GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#7137A8]/20 bg-white text-[#21102F] transition-all hover:border-[#7137A8] hover:bg-[#7137A8] hover:text-white dark:border-[#D8B4FE]/20 dark:bg-[#21102F] dark:text-[#FAF7FC] dark:hover:border-[#F5DF91] dark:hover:bg-[#7137A8]/35 dark:hover:text-[#F5DF91]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.cvFile}
                download={PERSONAL_INFO.cvDownloadName}
                className="inline-flex items-center gap-2 rounded-full border border-[#7137A8]/25 bg-white px-4 py-2 text-xs font-semibold text-[#21102F] transition-all hover:border-[#7137A8] hover:bg-[#21102F] hover:text-[#F5DF91] dark:border-[#D8B4FE]/20 dark:bg-[#21102F] dark:text-[#F5DF91] dark:hover:border-[#F5DF91]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
            <p className="text-xs text-[#6F5B84] dark:text-[#A690BE]">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="underline decoration-[#7137A8]/40 underline-offset-4 hover:text-[#21102F] dark:decoration-[#F5DF91]/40 dark:hover:text-[#F5DF91]"
              >
                {PERSONAL_INFO.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#7137A8]/12 pt-6 text-xs text-[#6F5B84] dark:border-[#D8B4FE]/10 dark:text-[#A690BE] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.fullName}. Crafted with React, Tailwind CSS &amp; Framer Motion.
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#7137A8] dark:text-[#D8B4FE]">
            Luxury Violet &bull; Butter Yellow
          </p>
        </div>
      </div>
    </footer>
  );
}
