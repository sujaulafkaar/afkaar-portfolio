import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import MonogramMark from '../assets/MonogramMark';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({ theme, toggleTheme, activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#7137A8]/15 bg-[#FAF7FC]/85 backdrop-blur-xl shadow-sm dark:border-[#D8B4FE]/12 dark:bg-[#130C1B]/85 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none"
          aria-label="Afkaar Kifayathulla Home"
        >
          <MonogramMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-wide text-[#21102F] dark:text-[#FAF7FC]">
              {PERSONAL_INFO.fullName}
            </span>
            <span className="font-mono-tech text-[11px] tracking-wider text-[#7137A8] dark:text-[#F5DF91]">
              {PERSONAL_INFO.title}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#21102F] dark:text-[#F5DF91]'
                      : 'text-[#4E3B63] hover:text-[#21102F] dark:text-[#D7C7E8] dark:hover:text-[#FAF7FC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#7137A8]/25 bg-[#D8B4FE]/35 dark:border-[#F5DF91]/35 dark:bg-[#21102F]"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <a
            href={PERSONAL_INFO.cvFile}
            download={PERSONAL_INFO.cvDownloadName}
            className="hidden items-center gap-1.5 rounded-full border border-[#7137A8]/25 bg-[#21102F] px-4 py-2 text-xs font-semibold text-[#F5DF91] transition-all hover:bg-[#7137A8] hover:text-white dark:border-[#F5DF91]/35 dark:bg-[#F5DF91] dark:text-[#21102F] dark:hover:bg-[#FAF7FC] dark:hover:text-[#21102F] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CV</span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#7137A8]/20 bg-white/80 text-[#21102F] transition-all hover:border-[#7137A8] hover:bg-[#D8B4FE]/25 dark:border-[#D8B4FE]/20 dark:bg-[#21102F] dark:text-[#F5DF91] dark:hover:border-[#F5DF91]/50"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#7137A8]/20 bg-white/80 text-[#21102F] transition-colors hover:bg-[#D8B4FE]/25 dark:border-[#D8B4FE]/20 dark:bg-[#21102F] dark:text-[#FAF7FC] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#7137A8]/15 bg-[#FAF7FC]/95 backdrop-blur-xl dark:border-[#D8B4FE]/15 dark:bg-[#130C1B]/95 lg:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-1.5 px-4 py-5 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border border-[#7137A8]/25 bg-[#D8B4FE]/30 text-[#21102F] dark:border-[#F5DF91]/35 dark:bg-[#21102F] dark:text-[#F5DF91]'
                        : 'text-[#4E3B63] hover:bg-[#7137A8]/10 hover:text-[#21102F] dark:text-[#D7C7E8] dark:hover:bg-[#21102F]/60 dark:hover:text-[#FAF7FC]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#7137A8] dark:bg-[#F5DF91]" />
                    )}
                  </a>
                );
              })}

              <div className="pt-3">
                <a
                  href={PERSONAL_INFO.cvFile}
                  download={PERSONAL_INFO.cvDownloadName}
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#21102F] px-4 py-3 text-sm font-semibold text-[#F5DF91] transition-colors hover:bg-[#7137A8] hover:text-white dark:bg-[#F5DF91] dark:text-[#21102F] dark:hover:bg-[#FAF7FC] dark:hover:text-[#21102F]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download My CV (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
