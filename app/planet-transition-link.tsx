'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type WarpDirection = 'forward' | 'back';

type PlanetTransitionLinkProps = {
  direction?: WarpDirection;
  href?: string;
  label?: string;
  className?: string;
};

export default function PlanetTransitionLink({
  direction = 'forward',
  href = '/about',
  label = 'MEET ATHUL',
  className = 'portal-link',
}: PlanetTransitionLinkProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [traveling, setTraveling] = useState(false);

  useEffect(() => {
    const resetTravelState = window.setTimeout(() => setTraveling(false), 0);
    const activeDirection = document.body.dataset.warpDirection;
    const clearWarpState = activeDirection
      ? window.setTimeout(() => {
          if (document.body.dataset.warpDirection === activeDirection) {
            delete document.body.dataset.warpDirection;
          }
        }, 1900)
      : undefined;

    return () => {
      window.clearTimeout(resetTravelState);
      if (clearWarpState) window.clearTimeout(clearWarpState);
    };
  }, [pathname]);

  function travel() {
    if (traveling) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      router.push(href);
      return;
    }

    document.body.dataset.warpDirection = direction;
    setTraveling(true);
    window.setTimeout(() => {
      router.push(href);
      window.setTimeout(() => {
        if (document.body.dataset.warpDirection === direction) {
          delete document.body.dataset.warpDirection;
        }
      }, 1800);
    }, 300);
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
