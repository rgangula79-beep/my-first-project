import { PROFILE } from '../data/portfolioData';
import { ArrowRightIcon, LinkedInIcon, SparkIcon } from './Icons';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__orb hero__orb--blue" />
        <div className="hero__orb hero__orb--violet" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__layout">
        <div className="hero__content">
          <div className="status-pill reveal" style={{ '--delay': '0.05s' }}>
            <SparkIcon className="icon icon--sm" />
            <span>{PROFILE.tagline}</span>
          </div>

          <h1 id="hero-heading" className="hero__title reveal" style={{ '--delay': '0.12s' }}>
            Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
          </h1>

          <p className="hero__subtitle reveal" style={{ '--delay': '0.2s' }}>
            {PROFILE.headline}
          </p>

          <p className="hero__intro reveal" style={{ '--delay': '0.26s' }}>
            {PROFILE.intro}
          </p>

          <div className="hero__actions reveal" style={{ '--delay': '0.32s' }}>
            <a href="#projects" className="btn btn--primary">
              <span>Explore Featured Project</span>
              <ArrowRightIcon className="icon icon--sm" />
            </a>
            <a href="#contact" className="btn btn--glass">
              <span>Connect With Me</span>
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              aria-label="Visit G. Rajesh Kumar on LinkedIn"
            >
              <LinkedInIcon className="icon icon--sm" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <aside className="hero__card glass-card reveal" style={{ '--delay': '0.28s' }} aria-label="Developer profile summary">
          <div className="terminal-bar">
            <div className="terminal-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="terminal-label">profile.config.js</span>
          </div>

          <div className="profile-code">
            <div className="code-row">
              <span className="code-key">student</span>
              <span className="code-val">&quot;{PROFILE.name}&quot;</span>
            </div>
            <div className="code-row">
              <span className="code-key">degree</span>
              <span className="code-val">&quot;B.Tech CSE&quot;</span>
            </div>
            <div className="code-row">
              <span className="code-key">college</span>
              <span className="code-val">&quot;Sri Indu College of Engg. &amp; Tech&quot;</span>
            </div>
            <div className="code-row">
              <span className="code-key">graduation</span>
              <span className="code-val code-val--accent">{PROFILE.education.graduationYear}</span>
            </div>
            <div className="code-block">
              <span className="code-key">focusAreas</span>
              <div className="code-tags">
                {PROFILE.interests.map((interest) => (
                  <span key={interest} className="mini-tag">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
