'use client';

import { useEffect, useRef } from 'react';
import Spline from '@splinetool/react-spline';
import PlanetTransitionLink from './planet-transition-link';

export default function App() {
  const sceneRef = useRef<HTMLElement>(null);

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

  return (
    <main className="portfolio-shell">
      <section className="planet-stage" ref={sceneRef} aria-label="Interactive 3D planet">
        <div className="scene-wash" aria-hidden="true" />
        <header className="intro">
          <p className="eyebrow"><span className="status-dot" /> PORTFOLIO · 2026</p>
          <h1>ATHUL RAJ <span>P R</span></h1>
          <p className="role">DESIGNER · ORGANIZER · CREATOR</p>
        </header>

        <div className="planet-canvas" aria-hidden="true">
          <Spline scene="https://prod.spline.design/5OB1xv72KZ1sn5-6/scene.splinecode" />
        </div>

        <PlanetTransitionLink />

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
    </main>
  );
}
