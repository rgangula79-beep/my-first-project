import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import EducationAndLearning from './components/EducationAndLearning';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = document.querySelectorAll(
      '.section-header, .about-card, .interests-card, .skill-card, .project-showcase, .education-card, .learning-card, .contact-links, .contact-form, .social-card, .interest-pill, .project-badge, .tech-pill'
    );

    if (!reduceMotion && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      );
      revealTargets.forEach((target, index) => {\n        target.style.setProperty('--reveal-delay', `${(index % 6) * 65}ms`);\n        target.classList.add('scroll-reveal');\n        observer.observe(target);\n      });
      return () => observer.disconnect();
    }

    revealTargets.forEach((target) => target.classList.add('is-visible'));
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return undefined;

    const cursorGlow = document.createElement('div');
    cursorGlow.className = 'cursor-glow';
    cursorGlow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursorGlow);

    const moveCursor = (event) => {
      cursorGlow.style.setProperty('--cursor-x', `${event.clientX}px`);
      cursorGlow.style.setProperty('--cursor-y', `${event.clientY}px`);
      cursorGlow.classList.add('cursor-glow--visible');
    };
    const hideCursor = () => cursorGlow.classList.remove('cursor-glow--visible');
    window.addEventListener('pointermove', moveCursor, { passive: true });
    document.addEventListener('pointerleave', hideCursor);

    return () => {
      window.removeEventListener('pointermove', moveCursor);
      document.removeEventListener('pointerleave', hideCursor);
      cursorGlow.remove();
    };
  }, []);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <EducationAndLearning />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
