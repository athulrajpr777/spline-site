'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function PlanetTransitionLink() {
  const router = useRouter();
  const [traveling, setTraveling] = useState(false);

  function travelToAbout() {
    if (traveling) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      router.push('/about');
      return;
    }

    setTraveling(true);
    window.setTimeout(() => router.push('/about'), 850);
  }

  return (
    <>
      <button
        className="portal-link"
        type="button"
        onClick={travelToAbout}
        disabled={traveling}
        aria-label="Travel through the portal to learn about Athul"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 12H5m0 0 6 6m-6-6 6-6" />
        </svg>
        <span className="portal-link-label">MEET ATHUL</span>
      </button>
      {traveling && (
        <div className="warp-overlay" role="status" aria-label="Traveling to the about page">
          <div className="warp-rings" aria-hidden="true" />
          <p>LEAVING ORBIT</p>
        </div>
      )}
    </>
  );
}
