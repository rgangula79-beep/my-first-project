import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__brand">{PROFILE.name}</p>
          <p className="footer__sub">
            {PROFILE.education.degree} · {PROFILE.education.institution} ({PROFILE.education.graduationYear})
          </p>
        </div>

        <div className="footer__links">
          <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={PROFILE.socials.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
