import { stats } from '../../data/portfolio.js';

export default function AboutSection() {
  return (
    <section className="about section-shell section-panel reveal" id="about">
      <div className="section-heading"><p className="eyebrow">01 <span>/</span> About me</p><p className="section-aside">A little about how I work</p></div>
      <div className="about-layout">
        <div className="about-copy">
          <h2>Creative frontend thinking with a developer&apos;s discipline.</h2>
          <p>I focus on layouts, interactions, and code that stay readable after the first version. My goal is to create websites that look confident, work smoothly across screens, and make the visitor&apos;s next step obvious.</p>
        </div>
        <div className="stats" aria-label="About Pulkit">
          {stats.map(({ value, label }, index) => <div className="stat-card clay-card" key={label} style={{ '--item-index': index }}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
      </div>
    </section>
  );
}
