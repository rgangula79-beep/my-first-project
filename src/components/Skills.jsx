import { SKILLS } from '../data/portfolioData';
import { CodeIcon } from './Icons';

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 / Technical Skills</span>
          <h2 id="skills-heading" className="section-title">
            Core technologies &amp; <span className="gradient-text">programming foundations</span>
          </h2>
          <p className="section-desc">
            Languages and foundational software concepts I practice and build with.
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
