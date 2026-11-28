'use client';

import { useEffect, useState } from 'react';

type WarpDirection = 'forward' | 'back';

type PlanetTransitionLinkProps = {
  direction?: WarpDirection;
  href?: string;
  label?: string;
  className?: string;
  onNavigate?: () => void;
};

export default function PlanetTransitionLink({
  direction = 'forward',
  label = 'MEET ATHUL',
  className = 'portal-link',
  onNavigate,
}: PlanetTransitionLinkProps) {
  const [traveling, setTraveling] = useState(false);

  useEffect(() => {
    if (!traveling) return;
    const timer = window.setTimeout(() => {
      setTraveling(false);
      if (document.body.dataset.warpDirection === direction) {
        delete document.body.dataset.warpDirection;
      }
    }, 520);
    return () => window.clearTimeout(timer);
  }, [direction, traveling]);

  function travel() {
    if (traveling) return;
    document.body.dataset.warpDirection = direction;
    setTraveling(true);
    onNavigate?.();
  }

  return (
    <>
      <button
        className={className}
        type="button"
        onClick={travel}
        disabled={traveling}
        aria-label={direction === 'forward' ? 'Travel through the portal to learn about Athul' : 'Return to the planet'}
      >
        {direction === 'back' && <span className="back-to-planet-arrow" aria-hidden="true">←</span>}
        {direction === 'forward' && (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5m0 0 6 6m-6-6 6-6" />
          </svg>
        )}
        <span className={direction === 'forward' ? 'portal-link-label' : undefined}>{label}</span>
      </button>
      {traveling && <span className="sr-only" role="status">Warping to {direction === 'forward' ? 'Athul’s story' : 'the planet'}</span>}
    </>
  );
}
