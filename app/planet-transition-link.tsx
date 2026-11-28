'use client';

type WarpDirection = 'forward' | 'back';

type PlanetTransitionLinkProps = {
  direction?: WarpDirection;
  href?: string;
  label?: string;
  className?: string;
  onTravel?: (direction: WarpDirection) => void;
  disabled?: boolean;
};

export default function PlanetTransitionLink({
  direction = 'forward',
  label = 'MEET ATHUL',
  className = 'portal-link',
  onTravel,
  disabled = false,
}: PlanetTransitionLinkProps) {
  function travel() {
    onTravel?.(direction);
  }

  return (
    <>
      <button
        className={className}
        type="button"
        onClick={travel}
        disabled={disabled}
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

    </>
  );
}
