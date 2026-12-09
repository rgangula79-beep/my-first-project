import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { ExternalLinkIcon, GitHubIcon, InstagramIcon, LinkedInIcon } from './Icons';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [statusMsg, setStatusMsg] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, email, message } = formState;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatusMsg('Please enter your name, email address, and message.');
      return;
    }
    setStatusMsg(
      'Thanks for testing the contact form! Since this is a static frontend portfolio with no backend server, please reach out directly via LinkedIn or Instagram.'
    );
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">06 / Connect &amp; Contact</span>
          <h2 id="contact-heading" className="section-title">
            Let&apos;s <span className="gradient-text">connect</span>
          </h2>
          <p className="section-desc">
            Open to learning opportunities, student collaborations, and conversations around web
            development and AI.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-links">
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card social-card"
            >
              <div className="social-card__icon social-card__icon--blue" aria-hidden="true">
                <LinkedInIcon className="icon icon--md" />
              </div>
              <div className="social-card__text">
                <h3>LinkedIn</h3>
                <p>Connect professionally &amp; view my updates</p>
              </div>
              <ExternalLinkIcon className="icon icon--sm social-card__arrow" />
            </a>

            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card social-card"
            >
              <div className="social-card__icon social-card__icon--violet" aria-hidden="true">
                <InstagramIcon className="icon icon--md" />
              </div>
              <div className="social-card__text">
                <h3>Instagram</h3>
                <p>@_rajesh_153_</p>
              </div>
              <ExternalLinkIcon className="icon icon--sm social-card__arrow" />
            </a>

            <div className="glass-card social-card social-card--muted" aria-label="GitHub profile status">
              <div className="social-card__icon" aria-hidden="true">
                <GitHubIcon className="icon icon--md" />
              </div>
              <div className="social-card__text">
                <h3>GitHub</h3>
                <p>Profile URL not yet added (pending verified link)</p>
              </div>
              <span className="pending-tag">Pending</span>
            </div>
          </div>

          <form className="glass-card contact-form" onSubmit={handleSubmit} noValidate>
            <h3 className="card-subtitle">Quick Message Preview</h3>
            <p className="card-muted">
              Client-side validated form preview. For direct replies, please message me on LinkedIn.
            </p>

            <div className="field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                value={formState.name}
                onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                value={formState.email}
                onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="4"
                value={formState.message}
                onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Write a message..."
                required
              />
            </div>

            <button type="submit" className="btn btn--primary">
              Send Message
            </button>

            {statusMsg && (
              <p className="form-feedback" role="status">
                {statusMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
