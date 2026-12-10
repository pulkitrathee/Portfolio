export default function HeroSection({ scrollTo }) {
  return (
    <section className="hero section-shell reveal" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-mark" /> Web developer <span className="eyebrow-divider">/</span> Portfolio</p>
        <h1>Hi, I&apos;m <span>Pulkit.</span><br />Web developer.</h1>
        <p className="hero-description">I build responsive, polished web experiences with clean structure, thoughtful visuals, and practical functionality. I enjoy turning ideas into pages that feel fast, useful, and easy to explore.</p>
        <div className="hero-actions">
          <button className="button" type="button" onClick={() => scrollTo('#projects')}>Explore my work <span aria-hidden="true">↘</span></button>
          <button className="button button--quiet" type="button" onClick={() => scrollTo('#contact')}>Get in touch <span aria-hidden="true">↗</span></button>
        </div>
        <a className="scroll-cue" href="#about" onClick={(event) => { event.preventDefault(); scrollTo('#about'); }}><span className="scroll-cue__line" /> Scroll to explore</a>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-art__halo hero-art__halo--outer" />
        <div className="hero-art__halo hero-art__halo--inner" />
        <span className="hero-art__wordmark">Pulkit</span>
        <div className="hero-art__orbit-dot" />
        <div className="hero-art__caption"><span>01</span><i /> Thoughtful by design</div>
      </div>
      <div className="hero-bottomline"><span>DESIGN MINDED</span><span>DETAIL FOCUSED</span><span>BUILT FOR THE WEB</span></div>
    </section>
  );
}
