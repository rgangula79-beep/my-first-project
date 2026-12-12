import { PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 / A little about me</span>
          <h2 id="about-heading" className="section-title">
            Curious by nature. <span className="gradient-text">Building step by step.</span>
          </h2>
          <p className="section-desc">
            A student developer focused on learning the fundamentals and turning that learning into practical projects.
          </p>
        </div>

        <div className="about-grid">
          <div className="glass-card about-card">
            <p className="about-text">
              I&apos;m <strong>{PROFILE.name}</strong>, a B.Tech Computer Science and Engineering
              student at <strong>{PROFILE.education.institution}</strong>, with an expected
              graduation year of <strong>{PROFILE.education.graduationYear}</strong>.
            </p>
            <p className="about-text">
              I enjoy creating responsive web pages and interactive browser experiences. I am
              strengthening my HTML, CSS, JavaScript, Java, and object-oriented programming
              foundations through regular practice and independent projects.
            </p>
            <p className="about-text">
              I am also exploring Artificial Intelligence, Generative AI, and AI agents. My goal
              is to keep learning, build useful software, and grow through real development
              experience and collaboration.
            </p>
          </div>

          <div className="glass-card interests-card">
            <h3 className="card-subtitle">What I&apos;m working towards</h3>
            <p className="card-muted">
              Topics I am learning now and hope to explore through future projects:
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
