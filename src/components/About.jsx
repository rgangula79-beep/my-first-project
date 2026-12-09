import { PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 / About Me</span>
          <h2 id="about-heading" className="section-title">
            Driven by curiosity, <span className="gradient-text">grounded in fundamentals</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="glass-card about-card">
            <p className="about-text">
              I&apos;m <strong>{PROFILE.name}</strong>, a B.Tech Computer Science and Engineering
              undergraduate at <strong>{PROFILE.education.institution}</strong> (graduating in{' '}
              <strong>{PROFILE.education.graduationYear}</strong>).
            </p>
            <p className="about-text">
              As an aspiring Software Developer, I focus on building clean, responsive web
              experiences from the ground up while strengthening my core programming skills in Java
              and Object-Oriented Programming.
            </p>
            <p className="about-text">
              Alongside web engineering, I am deeply interested in how Artificial Intelligence,
              Generative AI, and AI Agents are shaping modern software tools.
            </p>
          </div>

          <div className="glass-card interests-card">
            <h3 className="card-subtitle">Career Interests &amp; Direction</h3>
            <p className="card-muted">
              Areas I am actively studying and aiming to build real-world projects in:
            </p>
            <ul className="interest-list" aria-label="Career interests">
              {PROFILE.interests.map((interest) => (
                <li key={interest} className="interest-pill">
                  <span className="interest-dot" aria-hidden="true" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
