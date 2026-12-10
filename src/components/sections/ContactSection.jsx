import { contactLinks } from '../../data/portfolio.js';

export default function ContactSection() {
  return (
    <section className="contact section-shell reveal" id="contact">
      <div className="section-heading"><p className="eyebrow">04 <span>/</span> Contact</p><p className="section-aside">I&apos;d be glad to hear from you</p></div>
      <div className="contact-intro"><h2>Let&apos;s build something sharp.</h2><p>Have an idea, project, or collaboration in mind? Reach out through any of the channels below.</p></div>
      <div className="contact-links">
        {contactLinks.map(({ label, value, href, external }) => (
          <a href={href} className="contact-link clay-card" key={label} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
            <span className="contact-link__top"><span className="contact-link__label">{label}</span><span aria-hidden="true">↗</span></span>
            <span className="contact-link__value">{value}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
