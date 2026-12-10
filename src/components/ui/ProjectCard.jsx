export default function ProjectCard({ image, imageAlt, title, description, number, total, category, websiteUrl }) {
  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 4}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 4}deg`);
  };

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <article className="project-card project-card--featured clay-card" onPointerMove={handlePointerMove} onPointerLeave={resetTilt} onPointerUp={resetTilt}>
      <div className="project-card__media project-card__media--browser">
        <div className="project-browser-preview">
          <div className="project-browser-preview__bar" aria-hidden="true">
            <span className="project-browser-preview__controls"><i /><i /><i /></span>
            <span className="project-browser-preview__address">barca-sim.vercel.app</span>
            <span className="project-browser-preview__external">↗</span>
          </div>
          <img src={image} alt={imageAlt || `${title} website preview`} loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="project-card__body">
        <div className="project-card__meta"><span>{category || 'Project'}</span><span>{number} / {total || '01'}</span></div>
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="project-card__rule" />
        {websiteUrl && <a className="button button--quiet button--small project-card__cta" href={websiteUrl} target="_blank" rel="noreferrer">View live website <span aria-hidden="true">↗</span></a>}
      </div>
    </article>
  );
}
