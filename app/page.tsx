'use client';

import { useRef, useState } from 'react';
import Spline from '@splinetool/react-spline';
import PlanetTransitionLink from './planet-transition-link';

type WarpDirection = 'forward' | 'back';

export default function App() {
  const [isAboutView, setIsAboutView] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState<WarpDirection | null>(null);
  const transitionLockRef = useRef(false);

  function handleNavigation(direction: WarpDirection) {
    if (transitionLockRef.current) return;

    transitionLockRef.current = true;
    setTransitionDirection(direction);
    setIsAboutView(direction === 'forward');
    setIsTransitioning(true);

    window.setTimeout(() => {
      transitionLockRef.current = false;
      setIsTransitioning(false);
      setTransitionDirection(null);
    }, 450);
  }

  return (
    <main
      className={`portfolio-shell${isAboutView ? ' is-about' : ''}`}
      data-transition-direction={isTransitioning ? transitionDirection ?? undefined : undefined}
    >
      {isTransitioning && (
        <span className="sr-only" role="status">
          {transitionDirection === 'forward' ? 'Moving to About Athul' : 'Returning to the planet'}
        </span>
      )}
      <div className="world-track">
        <section className="planet-stage world-panel" aria-label="Interactive 3D planet" aria-hidden={isAboutView}>
          <div className="scene-wash" aria-hidden="true" />
          <header className="intro">
            <p className="eyebrow"><span className="status-dot" /> PORTFOLIO · 2026</p>
            <h1>ATHUL RAJ <span>P R</span></h1>
            <p className="role">DESIGNER · ORGANIZER · CREATOR</p>
          </header>
          <div className="planet-canvas" aria-hidden="true">
            <Spline scene="https://prod.spline.design/5OB1xv72KZ1sn5-6/scene.splinecode" />
          </div>
          <PlanetTransitionLink className="portal-link meet-athul-link" isTransitioning={isTransitioning} onNavigate={handleNavigation} />
          <aside className="highlights" aria-label="Selected highlights">
            <p className="highlights-label">A LITTLE ABOUT ME</p>
            <p>GOOGLE STUDENT AMBASSADOR <span>2026</span></p>
            <p>TEDxRSET LEAD ORGANIZER</p>
            <p>IEDC MEDIA CO-LEAD</p>
            <p>YOUTUBE CREATOR <span>165K+ SUBSCRIBERS</span></p>
          </aside>
          <div className="stage-footer">
            <p className="hint"><span className="drag-icon" aria-hidden="true">↔</span> DRAG TO EXPLORE</p>
            <div className="footer-links">
              <a href="mailto:athulrajpr777@gmail.com">GET IN TOUCH <span aria-hidden="true">↗</span></a>
              <a href="https://www.linkedin.com/in/athul-raj-p-r-424035383/" target="_blank" rel="noreferrer">LINKEDIN <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <p className="location">KOCHI, INDIA <span>·</span> UI/UX DESIGNER &amp; CS STUDENT</p>
        </section>

        <section className="about-page world-panel" aria-labelledby="about-title" aria-hidden={!isAboutView}>
          <div className="about-ambience" aria-hidden="true" />
          <PlanetTransitionLink direction="back" className="portal-link back-to-planet" isTransitioning={isTransitioning} onNavigate={handleNavigation} />
          <div className="about-content">
            <header className="about-heading">
              <p className="about-eyebrow"><span /> A LITTLE ABOUT THE BUILDER</p>
              <h1 id="about-title">ABOUT <span>ATHUL RAJ</span></h1>
              <p className="about-deck">DESIGNING AT THE CROSSROADS OF PEOPLE &amp; TECHNOLOGY</p>
            </header>
            <article className="about-article" aria-label="About Athul Raj P R">
              <section className="bio-block">
                <h2>INTRO</h2>
                <p>Computer Science undergraduate at Rajagiri School of Engineering &amp; Technology (RSET) and UI/UX designer combining engineering logic with human-centered design to build intuitive, scalable digital products.</p>
              </section>
              <section className="bio-block">
                <h2>LEADERSHIP &amp; COMMUNITY</h2>
                <p>Google Student Ambassador (2026), leading campus tech workshops; Lead Organizer for TEDxRSET, securing the official TEDx license for campus; and Media Co-Lead at IEDC, driving content strategy and creative direction.</p>
              </section>
              <section className="bio-block">
                <h2>CORE FOCUS</h2>
                <p>Bridging product prototyping in Figma, frontend development, and large-scale student community initiatives.</p>
              </section>
            </article>
            <footer className="about-footer">
              <span>KOCHI, INDIA</span>
              <a href="https://www.linkedin.com/in/athul-raj-p-r-424035383/" target="_blank" rel="noreferrer">CONNECT ON LINKEDIN <span aria-hidden="true">↗</span></a>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
