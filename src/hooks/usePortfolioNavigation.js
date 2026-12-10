import { useEffect, useState } from 'react';

export default function usePortfolioNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const revealItems = document.querySelectorAll('.reveal');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let scrollFrame = 0;
    let revealObserver;
    let sectionObserver;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('visible'));
    } else {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      revealItems.forEach((item) => revealObserver.observe(item));
    }

    if ('IntersectionObserver' in window) {
      sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id));
      }, { rootMargin: '-38% 0px -52% 0px' });
      sections.forEach((section) => sectionObserver.observe(section));
    }

    const handleScroll = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 24);
        scrollFrame = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      revealObserver?.disconnect();
      sectionObserver?.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.cancelAnimationFrame(scrollFrame);
    };
  }, []);

  const scrollTo = (id) => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    document.querySelector(id)?.scrollIntoView({ behavior, block: 'start' });
    setMenuOpen(false);
  };

  return { activeSection, isScrolled, menuOpen, setMenuOpen, scrollTo };
}
