import { PROFILE } from '../data/portfolioData';
import { ArrowRightIcon, LinkedInIcon, SparkIcon } from './Icons';

export default function Hero() {
  return (
    <section className="hero hero--editorial" id="top" aria-labelledby="hero-heading">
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

          <p className="hero__overline reveal" style={{ '--delay': '0.1s' }}>
            HELLO WORLD — WELCOME TO MY PORTFOLIO
          </p>

          <h1 id="hero-heading" className="hero__title reveal" style={{ '--delay': '0.15s' }}>
            I&apos;m <span className="gradient-text">{PROFILE.shortName}.</span>
            <br />
            <span className="hero__title-line">I turn ideas into</span>
            <br />
            <span className="gradient-text">digital experiences.</span>
          </h1>

          <p className="hero__subtitle reveal" style={{ '--delay': '0.22s' }}>
            {PROFILE.headline}
          </p>

          <p className="hero__intro reveal" style={{ '--delay': '0.28s' }}>
            {PROFILE.intro}
          </p>

          <div className="hero__actions reveal" style={{ '--delay': '0.34s' }}>
            <a href="#projects" className="btn btn--primary">
              <span>Explore my work</span>
              <ArrowRightIcon className="icon icon--sm" />
            </a>
            <a href="#contact" className="btn btn--glass">
              <span>Let&apos;s connect</span>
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

          <div className="hero__quickfacts reveal" style={{ '--delay': '0.4s' }}>
            <span><strong>2029</strong> Graduation</span>
            <i />
            <span><strong>B.Tech</strong> Computer Science</span>
            <i />
            <span><strong>Always</strong> Learning</span>
          </div>
        </div>

        <aside className="hero-visual reveal" style={{ '--delay': '0.25s' }} aria-label="Creative developer profile graphic">
          <div className="hero-visual__orbit hero-visual__orbit--one" />
          <div className="hero-visual__orbit hero-visual__orbit--two" />
          <div className="hero-visual__spark hero-visual__spark--one" />
          <div className="hero-visual__spark hero-visual__spark--two" />
          <div className="hero-visual__main">
            <span className="hero-visual__index">PORTFOLIO / 2026</span>
            <div className="hero-visual__monogram">RK</div>
            <span className="hero-visual__name">G. RAJESH KUMAR</span>
            <span className="hero-visual__role">STUDENT · DEVELOPER IN PROGRESS</span>
            <div className="hero-visual__rule" />
            <div className="hero-visual__stack">
              <span>WEB</span><span>JAVA</span><span>AI</span>
            </div>
          </div>
          <div className="hero-float hero-float--top">
            <span className="hero-float__dot" />
            <span>Curious mind</span>
          </div>
          <div className="hero-float hero-float--bottom">
            <span className="hero-float__symbol">&lt;/&gt;</span>
            <span>Building &amp; learning</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
