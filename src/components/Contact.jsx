
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  ExternalLinkIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon
} from './Icons';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [statusMsg, setStatusMsg] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatusMsg('');

    const { name, email, message } = formState;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatusMsg('Please complete all three fields.');
      return;
    }

    setIsSending(true);

    try {
      const formData = new URLSearchParams({
        'form-name': 'contact',
        name: name.trim(),
        email: email.trim(),
        message: message.trim()
      });

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString()
      });

      if (!response.ok) {
        throw new Error('Message could not be sent.');
      }

      setStatusMsg('Message sent successfully. Thank you!');
      setFormState({ name: '', email: '', message: '' });
    } catch (error) {
      setStatusMsg(
        'Unable to send your message right now. Please try again later.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">06 / Say hello</span>
          <h2 id="contact-heading" className="section-title">
            Have an idea or opportunity? <span className="gradient-text">Let&apos;s talk.</span>
          </h2>
          <p className="section-desc">
            I&apos;m open to learning opportunities, student collaborations, and conversations about web development and AI. Feel free to connect.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-links">
            <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="glass-card social-card">
              <div className="social-card__icon social-card__icon--blue" aria-hidden="true"><LinkedInIcon className="icon icon--md" /></div>
              <div className="social-card__text"><h3>LinkedIn</h3><p>Connect professionally</p></div>
              <ExternalLinkIcon className="icon icon--sm social-card__arrow" />
            </a>

            <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="glass-card social-card">
              <div className="social-card__icon" aria-hidden="true"><GitHubIcon className="icon icon--md" /></div>
              <div className="social-card__text"><h3>GitHub</h3><p>Explore my code and learning projects</p></div>
              <ExternalLinkIcon className="icon icon--sm social-card__arrow" />
            </a>

            <a href={PROFILE.socials.instagram} target="_blank" rel="noopener noreferrer" className="glass-card social-card">
              <div className="social-card__icon social-card__icon--violet" aria-hidden="true"><InstagramIcon className="icon icon--md" /></div>
              <div className="social-card__text"><h3>Instagram</h3><p>@_rajesh_153_</p></div>
              <ExternalLinkIcon className="icon icon--sm social-card__arrow" />
            </a>
          </div>

          <form className="glass-card contact-form" name="contact" method="POST" data-netlify="true" onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value="contact" />
            <div className="contact-form__intro">
              <span className="contact-form__kicker">A quick note</span>
              <h3 className="card-subtitle">Send a message</h3>
              <p className="card-muted">
                Send me a message directly through this form.
              </p>
            </div>

            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                value={formState.name}
                onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="How should I address you?"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                value={formState.email}
                onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                value={formState.message}
                onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Tell me a little about your idea or opportunity..."
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn--primary contact-submit"
              disabled={isSending}
            >
              <span>{isSending ? 'Sending...' : 'Send Message'}</span>
              <ExternalLinkIcon className="icon icon--sm" />
            </button>

            {statusMsg && (
              <p className="form-feedback" role="status" aria-live="polite">
                {statusMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
