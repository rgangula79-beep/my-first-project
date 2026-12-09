import { LEARNING_TRACKS, PROFILE } from '../data/portfolioData';
import { GraduationCapIcon, SparkIcon } from './Icons';

export default function EducationAndLearning() {
  return (
    <>
      <section className="section" id="education" aria-labelledby="education-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">04 / Education</span>
            <h2 id="education-heading" className="section-title">
              Academic <span className="gradient-text">background</span>
            </h2>
          </div>

          <div className="glass-card education-card">
            <div className="education-card__icon" aria-hidden="true">
              <GraduationCapIcon className="icon icon--lg" />
            </div>
            <div className="education-card__body">
              <div className="education-card__meta">
                <span className="status-badge">Expected Graduation: {PROFILE.education.graduationYear}</span>
                <span className="education-status">{PROFILE.education.status}</span>
              </div>
              <h3 className="education-degree">{PROFILE.education.degree}</h3>
              <p className="education-college">{PROFILE.education.institution}</p>
              <p className="education-note">
                Building core foundations in computer science, object-oriented programming in Java,
                and modern web engineering.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="learning" aria-labelledby="learning-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">05 / Currently Learning</span>
            <h2 id="learning-heading" className="section-title">
              Continuous growth &amp; <span className="gradient-text">next milestones</span>
            </h2>
            <p className="section-desc">
              Technologies and concepts I am actively exploring through study and hands-on practice.
            </p>
          </div>

          <div className="learning-grid">
            {LEARNING_TRACKS.map((track) => (
              <article key={track.title} className="glass-card learning-card">
                <div className="learning-card__head">
                  <span className="learning-tag">
                    <SparkIcon className="icon icon--xs" />
                    <span>{track.tag}</span>
                  </span>
                </div>
                <h3 className="learning-title">{track.title}</h3>
                <p className="learning-desc">{track.focus}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
