/**
 * Geometrikus kompozíció a hero mögé – egyedi grafikai elem kitalált projektképek helyett.
 * Vékony szerkesztővonalak, körív és egy kitöltött négyzet (az akcentusszín), mintha egy
 * oldalterv rácsa lenne. Tisztán dekoratív: a képernyőolvasók elől rejtett.
 */
export function HeroGeometry({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={className} viewBox="0 0 600 800" preserveAspectRatio="xMaxYMid slice" fill="none">
      <g className="studio-geometry-line" strokeWidth="1">
        {[100, 200, 300, 400, 500].map((x) => (
          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="800" />
        ))}
        {[160, 320, 480, 640].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2="600" y2={y} />
        ))}
        <circle cx="400" cy="320" r="200" className="studio-draw" />
        <path d="M100 640 L500 160" className="studio-draw" />
      </g>
      <rect x="400" y="480" width="100" height="160" fill="var(--color-studio-accent)" className="studio-block-in" />
      <rect x="300" y="480" width="100" height="160" fill="var(--color-studio-bg-2)" />
      <circle cx="400" cy="320" r="4" fill="var(--color-studio-ink)" />
    </svg>
  );
}
