'use client';

import { useEffect, useRef, useState } from 'react';
import Spline from '@splinetool/react-spline';
import PlanetTransitionLink from './planet-transition-link';

type TravelDirection = 'forward' | 'back';

export default function App() {
  const sceneRef = useRef<HTMLElement>(null);
  const [showAbout, setShowAbout] = useState(false);
  const [travelDirection, setTravelDirection] = useState<TravelDirection>('forward');
  const [traveling, setTraveling] = useState(false);

  useEffect(() => {
    const stage = sceneRef.current;
    if (!stage) return;
    const preventZoom = (event: WheelEvent) => event.preventDefault();
    const preventPinch = (event: TouchEvent) => {
      if (event.touches.length > 1) event.preventDefault();
    };
    stage.addEventListener('wheel', preventZoom, { passive: false });
    stage.addEventListener('touchmove', preventPinch, { passive: false });
    return () => {
      stage.removeEventListener('wheel', preventZoom);
      stage.removeEventListener('touchmove', preventPinch);
    };
  }, []);

  function travel(direction: TravelDirection) {
    if (traveling) return;
    setTravelDirection(direction);
    setTraveling(true);
    window.setTimeout(() => {
      setShowAbout(direction === 'forward');
      window.setTimeout(() => setTraveling(false), 40);
    }, 450);
  }

  return (
    <main className={`portfolio-shell ${showAbout ? 'show-about' : ''} ${traveling ? `travel-${travelDirection}` : ''}`}>
      <section className="planet-stage" ref={sceneRef} aria-label="Interactive 3D planet" aria-hidden={showAbout || traveling} inert={showAbout || traveling}>
        <div className="scene-wash" aria-hidden="true" />
        <header className="intro">
          <p className="eyebrow"><span className="status-dot" /> PORTFOLIO · 2026</p>
          <h1>ATHUL RAJ <span>P R</span></h1>
          <p className="role">DESIGNER · ORGANIZER · CREATOR</p>
        </header>
        <div className="planet-canvas" aria-hidden="true">
          <Spline scene="https://prod.spline.design/5OB1xv72KZ1sn5-6/scene.splinecode" />
        </div>
        <PlanetTransitionLink onTravel={travel} disabled={traveling} />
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

      <section className="about-panel" aria-label="About Athul Raj" aria-hidden={!showAbout || traveling} inert={!showAbout || traveling}>
        <div className="about-ambience" aria-hidden="true" />
        <PlanetTransitionLink direction="back" label="BACK TO PLANET" className="back-to-planet" onTravel={travel} disabled={traveling} />
        <div className="about-content">
          <header className="about-heading">
            <p className="about-eyebrow"><span /> A LITTLE ABOUT THE BUILDER</p>
            <h2>ABOUT ATHUL <span>RAJ</span></h2>
            <p className="about-deck">DESIGNING AT THE CROSSROADS OF PEOPLE &amp; TECHNOLOGY</p>
          </header>
          <article className="about-article" aria-label="About Athul Raj P R">
            <section><h3>INTRO</h3><p>Computer Science undergraduate at Rajagiri School of Engineering &amp; Technology (RSET) and UI/UX designer combining engineering logic with human-centered design to build intuitive, scalable digital products.</p></section>
            <section><h3>LEADERSHIP &amp; COMMUNITY</h3><p>Google Student Ambassador (2026) leading campus tech workshops, Lead Organizer for TEDxRSET (securing the official TEDx license for the campus), and Media Co-Lead at IEDC driving content strategy and creative direction.</p></section>
            <section><h3>CORE FOCUS</h3><p>Bridging product prototyping in Figma, frontend development, and large-scale student community initiatives.</p></section>
          </article>
          <footer className="about-footer">
            <span>KOCHI, INDIA</span>
            <a href="https://www.linkedin.com/in/athul-raj-p-r-424035383/" target="_blank" rel="noreferrer">CONNECT ON LINKEDIN <span aria-hidden="true">↗</span></a>
          </footer>
        </div>
      </section>
      {traveling && <div className={`shooting-star star-${travelDirection}`} aria-hidden="true" />}
    </main>
  );
}
