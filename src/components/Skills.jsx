import { SKILLS } from '../data/portfolioData';
import { CodeIcon } from './Icons';

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 / Skills in practice</span>
          <h2 id="skills-heading" className="section-title">
            Tools I use. <span className="gradient-text">Foundations I&apos;m growing.</span>
          </h2>
          <p className="section-desc">
            A snapshot of the technologies and concepts I am practising through coursework and personal projects.
          </p>
        </div>

        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <article key={skill.name} className={`glass-card skill-card skill-card--${skill.accent}`}>
              <div className="skill-card__top">
                <span className="skill-icon-wrap" aria-hidden="true">
                  <CodeIcon className="icon icon--md" />
                </span>
                <span className="skill-category">{skill.category}</span>
              </div>
              <h3 className="skill-name">{skill.name}</h3>
              <p className="skill-desc">{skill.description}</p>
              <span className="skill-footnote">Learning through practice</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
