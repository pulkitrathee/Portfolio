import AboutSection from './components/sections/AboutSection.jsx';
import ContactSection from './components/sections/ContactSection.jsx';
import HeroSection from './components/sections/HeroSection.jsx';
import ProjectsSection from './components/sections/ProjectsSection.jsx';
import SkillsSection from './components/sections/SkillsSection.jsx';
import Footer from './components/layout/Footer.jsx';
import Navigation from './components/layout/Navigation.jsx';
import usePortfolioNavigation from './hooks/usePortfolioNavigation.js';

function App() {
  const { activeSection, isScrolled, menuOpen, setMenuOpen, scrollTo } = usePortfolioNavigation();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation
        activeSection={activeSection}
        isScrolled={isScrolled}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        scrollTo={scrollTo}
      />
      <main id="main-content">
        <HeroSection scrollTo={scrollTo} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer scrollTo={scrollTo} />
    </>
  );
}

export default App;
