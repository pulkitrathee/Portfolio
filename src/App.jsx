import { useEffect, useRef, useState } from 'react';
import logo from '../logo.png';
import frontendImage from '../frontend.jpg';
import backendImage from '../backend.png';

const navigation = ['Home', 'About', 'Projects', 'Contact'];
const skills = ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'ReactJS', 'GitHub'];
const stats = [
  ['2+', 'Years learning and building'],
  ['10+', 'Practice projects completed'],
  ['100%', 'Curious about better UI'],
];

function useParticleBackground(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    let frameId;
    let width = 0;
    let height = 0;
    let particles = [];
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(90, Math.max(42, Math.floor(width / 18)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.4 + 0.7,
        speed: Math.random() * 0.45 + 0.15,
        drift: Math.random() * 0.6 - 0.3,
        hue: Math.random() > 0.55 ? 214 : 164,
      }));
    };

    const draw = () => {
      const scrollY = window.scrollY;
      scrollVelocity += (scrollY - lastScrollY) * 0.015;
      scrollVelocity *= 0.9;
      lastScrollY = scrollY;
      context.clearRect(0, 0, width, height);
      const pulse = Math.sin(Date.now() * 0.001) * 0.5 + 0.5;
      const shift = scrollY * 0.04;

      particles.forEach((particle) => {
        particle.y += particle.speed + Math.abs(scrollVelocity) * 0.08;
        particle.x += particle.drift + scrollVelocity * 0.08;
        if (particle.y > height + 20) particle.y = -20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.x < -20) particle.x = width + 20;
        const glow = particle.size + pulse * 1.2 + Math.min(Math.abs(scrollVelocity), 8) * 0.08;
        context.beginPath();
        context.arc(particle.x, particle.y + Math.sin((shift + particle.x) * 0.01) * 8, glow, 0, Math.PI * 2);
        context.fillStyle = `hsla(${particle.hue}, 82%, 62%, 0.34)`;
        context.fill();
      });

      for (let firstIndex = 0; firstIndex < particles.length; firstIndex += 1) {
        for (let secondIndex = firstIndex + 1; secondIndex < particles.length; secondIndex += 1) {
          const first = particles[firstIndex];
          const second = particles[secondIndex];
          const distance = Math.hypot(first.x - second.x, first.y - second.y);
          if (distance < 120) {
            context.beginPath();
            context.moveTo(first.x, first.y);
            context.lineTo(second.x, second.y);
            context.strokeStyle = `rgba(127, 176, 255, ${0.13 - distance / 1000})`;
            context.lineWidth = 1;
            context.stroke();
          }
        }
      }
      frameId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameId);
    };
  }, [canvasRef]);
}

function App() {
  const canvasRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  useParticleBackground(canvasRef);

  useEffect(() => {
    const revealed = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible'));
    }, { threshold: 0.18 });
    revealed.forEach((section) => revealObserver.observe(section));

    const sections = document.querySelectorAll('main section[id]');
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id));
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));

    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <>
      <canvas ref={canvasRef} id="scroll-bg" aria-hidden="true" />
      <header className={`nav ${isScrolled ? 'scrolled' : ''}`}>
        <a className="nav-logo" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('#home'); }} aria-label="Go to home">
          <img src={logo} alt="Pulkit logo" />
          <span>Pulkit</span>
        </a>
        <button className={`menu-toggle ${menuOpen ? 'open' : ''}`} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span /><span />
        </button>
        <nav className={`nav-items ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
          <ul>{navigation.map((item) => {
            const id = item.toLowerCase();
            return <li className="link" key={id}><a className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={(event) => { event.preventDefault(); scrollTo(`#${id}`); }}>{item}</a></li>;
          })}</ul>
        </nav>
        <button className="btn nav-cta" onClick={() => scrollTo('#about')}>Know me</button>
      </header>

      <main>
        <section className="container reveal" id="home">
          <h1>Hi, I&apos;m <span>Pulkit</span>, web developer</h1>
          <p>I build responsive, polished web experiences with clean structure, thoughtful visuals, and practical functionality. I enjoy turning ideas into pages that feel fast, useful, and easy to explore.</p>
          <div className="hero-actions"><button className="btn" onClick={() => scrollTo('#projects')}>View work</button><button className="ghost-btn" onClick={() => scrollTo('#contact')}>Contact</button></div>
        </section>
        <section className="about reveal" id="about"><div className="about-copy"><p className="eyebrow">About me</p><h2>Creative frontend thinking with a developer&apos;s discipline.</h2><p>I focus on layouts, interactions, and code that stay readable after the first version. My goal is to create websites that look confident, work smoothly across screens, and make the visitor&apos;s next step obvious.</p></div><div className="stats">{stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>
        <section className="skills reveal" id="skills"><p className="eyebrow">Skills</p><h2>Tools I use to shape the web</h2><div className="skill-grid">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></section>
        <section className="projects reveal" id="projects"><p className="eyebrow">Projects</p><h2>Explore the work behind the portfolio.</h2><div className="project-grid"><Project image={frontendImage} title="Frontend Experiments" description="Responsive layouts, animated sections, and interactive web components." /><Project image={backendImage} title="Backend Practice" description="Structured logic, data handling, and practical project foundations." /></div><a href="https://github.com/pulkitrathee?tab=repositories" target="_blank" rel="noreferrer" className="btn-link">Open GitHub</a></section>
        <section className="contact reveal" id="contact">
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build something sharp.</h2>
          <p>Have an idea, project, or collaboration in mind? Reach out through any of the channels below.</p>
          <div className="contact-links">
            <a href="mailto:rpulkit410@gmail.com" className="contact-link">
              <span className="contact-link__label">Email</span>
              <span>rpulkit410@gmail.com</span>
            </a>
            <a href="tel:+918168176764" className="contact-link">
              <span className="contact-link__label">Phone</span>
              <span>+91 81681 76764</span>
            </a>
            <a href="https://github.com/pulkitrathee" target="_blank" rel="noreferrer" className="contact-link">
              <span className="contact-link__label">GitHub</span>
              <span>@pulkitrathee ↗</span>
            </a>
          </div>
        </section>
      </main>
      <footer className="foot"><p>Copyright &copy; {new Date().getFullYear()} Pulkit. All rights reserved.</p></footer>
    </>
  );
}

function Project({ image, title, description }) {
  return <article><img src={image} alt={`${title} project preview`} /><div><h3>{title}</h3><p>{description}</p></div></article>;
}

export default App;
