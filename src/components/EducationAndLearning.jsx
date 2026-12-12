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
              Learning today. <span className="gradient-text">Building for tomorrow.</span>
            </h2>
            <p className="section-desc">
              My academic journey is where I am developing the problem-solving and programming foundations for a career in technology.
            </p>
          </div>

          <div className="glass-card education-card">
            <div className="education-card__icon" aria-hidden="true">
              <GraduationCapIcon className="icon icon--lg" />
            </div>
            <div className="education-card__body">
              <div className="education-card__meta">
                <span className="status-badge">Expected graduation · {PROFILE.education.graduationYear}</span>
                <span className="education-status">{PROFILE.education.status}</span>
              </div>
              <h3 className="education-degree">{PROFILE.education.degree}</h3>
              <p className="education-college">{PROFILE.education.institution}</p>
              <p className="education-note">
                Building knowledge in computer science, Java programming, object-oriented concepts,
                and modern web development through classes and hands-on practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="learning" aria-labelledby="learning-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">05 / What I&apos;m learning</span>
            <h2 id="learning-heading" className="section-title">
              Progress over promises. <span className="gradient-text">One skill at a time.</span>
            </h2>
            <p className="section-desc">
              These are active learning areas, not claims of professional expertise.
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
