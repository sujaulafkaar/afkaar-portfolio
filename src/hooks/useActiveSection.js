import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const offset = 140;

      if (scrollY < 100) {
        setActiveSection(sectionIds[0]);
        return;
      }

      // Check bottom of page so Contact activates smoothly when scrolled to bottom
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = sectionIds[0];
      for (const el of elements) {
        if (el.offsetTop - offset <= scrollY) {
          current = el.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeSection;
}
