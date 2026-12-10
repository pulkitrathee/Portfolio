import { skills } from '../../data/portfolio.js';

export default function SkillsSection() {
  return (
    <section className="skills section-shell reveal" id="skills">
      <div className="section-heading"><p className="eyebrow">02 <span>/</span> Skills</p><p className="section-aside">The tools behind the work</p></div>
      <div className="section-title-row"><h2>Tools I use to shape the web</h2><p>My everyday toolkit for building clear, responsive experiences.</p></div>
      <ul className="skill-grid">
        {skills.map((skill, index) => <li className="skill-card clay-card" key={skill} style={{ '--item-index': index }}><span className="skill-card__index">0{index + 1}</span><span>{skill}</span><span className="skill-card__arrow" aria-hidden="true">↗</span></li>)}
      </ul>
    </section>
  );
}
