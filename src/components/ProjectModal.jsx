import { useEffect } from 'react';
import { X, CheckCircle2, Layers, Lock } from 'lucide-react';
import { GitHubIcon } from '../assets/SocialIcons';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#130C1B]/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#7137A8]/25 bg-[#FAF7FC] p-6 shadow-2xl dark:border-[#D8B4FE]/20 dark:bg-[#1B1126] sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#7137A8]/15 pb-5 dark:border-[#D8B4FE]/12">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#7137A8] dark:text-[#F5DF91]">
                  Project {project.number} // {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-bold text-[#21102F] dark:text-[#FAF7FC] sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#7137A8]/20 bg-white text-[#21102F] transition-colors hover:bg-[#7137A8] hover:text-white dark:border-[#D8B4FE]/20 dark:bg-[#21102F] dark:text-[#FAF7FC] dark:hover:border-[#F5DF91] dark:hover:text-[#F5DF91]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6">
              <p className="text-base leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
                {project.summary}
              </p>

              {/* Key Features */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#21102F] dark:text-[#F5DF91]">
                  <CheckCircle2 className="h-4 w-4 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
                  Confirmed Features
                </h4>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-[#7137A8]/12 bg-white/80 p-3 text-sm text-[#21102F] dark:border-[#D8B4FE]/12 dark:bg-[#21102F]/80 dark:text-[#FAF7FC]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7137A8] dark:bg-[#F5DF91]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture Note */}
              <div className="rounded-2xl border border-[#7137A8]/15 bg-[#F3ECFA] p-4 dark:border-[#D8B4FE]/15 dark:bg-[#21102F]">
                <h4 className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7137A8] dark:text-[#D8B4FE]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  Architecture Overview
                </h4>
                <p className="text-sm leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
                  {project.architectureNote}
                </p>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#6F5B84] dark:text-[#A690BE]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-full border border-[#7137A8]/25 bg-white px-3.5 py-1.5 text-xs font-medium text-[#21102F] dark:border-[#D8B4FE]/20 dark:bg-[#130C1B] dark:text-[#D8B4FE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Repository Note & Verified Profile Link */}
              <div className="flex flex-col justify-between gap-4 border-t border-[#7137A8]/15 pt-5 dark:border-[#D8B4FE]/12 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2 text-xs font-medium text-[#6F5B84] dark:text-[#A690BE]">
                  <Lock className="h-3.5 w-3.5 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
                  <span>{project.repositoryStatus} (no public repo URL published)</span>
                </div>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#21102F] px-4 py-2 text-xs font-semibold text-[#F5DF91] transition-colors hover:bg-[#7137A8] hover:text-white dark:bg-[#F5DF91] dark:text-[#21102F] dark:hover:bg-[#FAF7FC] dark:hover:text-[#21102F]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub Profile</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
