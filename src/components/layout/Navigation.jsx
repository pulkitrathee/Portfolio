import { navigationItems } from '../../data/portfolio.js';

export default function Navigation({ activeSection, isScrolled, menuOpen, setMenuOpen, scrollTo }) {
  return (
    <header className={`site-nav ${isScrolled ? 'scrolled' : ''}`}>
      <a className="nav-logo" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('#home'); }} aria-label="Pulkit, go to home">
        <span>Pulkit</span>
      </a>
      <button className={`menu-toggle ${menuOpen ? 'open' : ''}`} type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
        <span /><span /><span />
      </button>
      <nav id="primary-navigation" className={`nav-items ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
        <ul>{navigationItems.map((item) => {
          const id = item.toLowerCase();
          return <li key={id}><a className={activeSection === id ? 'active' : ''} href={`#${id}`} onClick={(event) => { event.preventDefault(); scrollTo(`#${id}`); }}>{item}</a></li>;
        })}</ul>
      </nav>
      <button className="button button--small nav-cta" type="button" onClick={() => scrollTo('#contact')}>Let&apos;s talk <span aria-hidden="true">↗</span></button>
    </header>
  );
}
