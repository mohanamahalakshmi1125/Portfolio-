import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[], defaultId = 'home'): string {
  const [activeId, setActiveId] = useState(defaultId);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.32;
      let current = defaultId;

      for (const el of elements) {
        if (el.offsetTop <= scrollPosition) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, defaultId]);

  return activeId;
}
