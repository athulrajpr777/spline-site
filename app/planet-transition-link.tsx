'use client';

type WarpDirection = 'forward' | 'back';

type PlanetTransitionLinkProps = {
  direction?: WarpDirection;
  label?: string;
  className?: string;
  isTransitioning: boolean;
  onNavigate: (direction: WarpDirection) => void;
};

export default function PlanetTransitionLink({
  direction = 'forward',
  label = 'MEET ATHUL',
  className = 'portal-link',
  isTransitioning,
  onNavigate,
}: PlanetTransitionLinkProps) {
  return (
    <>
      <button
        className={className}
        type="button"
        onClick={() => onNavigate(direction)}
        disabled={isTransitioning}
        aria-label={direction === 'forward' ? 'Travel through the portal to learn about Athul' : 'Return to the planet'}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 12H5m0 0 6 6m-6-6 6-6" />
        </svg>
        {direction === 'forward' && <span className="portal-link-label">{label}</span>}
      </button>
    </>
  );
}
