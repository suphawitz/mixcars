// The original's frosted bottom edge: 8 stacked masked gradient layers with
// exponentially increasing backdrop blur (0.0703125 → 9px), softening content
// passing beneath the section boundary.
const STEPS = [
  '0.0703125px',
  '0.140625px',
  '0.28125px',
  '0.5625px',
  '1.125px',
  '2.25px',
  '4.5px',
  '9px',
];

const MASKS = [
  'linear-gradient(to top, rgba(0,0,0,0) 98.4%, rgba(0,0,0,1) 100%)',
  'linear-gradient(to top, rgba(0,0,0,0) 96.9%, rgba(0,0,0,1) 100%)',
  'linear-gradient(to top, rgba(0,0,0,0) 93.8%, rgba(0,0,0,1) 100%)',
  'linear-gradient(to top, rgba(0,0,0,0) 87.5%, rgba(0,0,0,1) 100%)',
  'linear-gradient(to top, rgba(0,0,0,0) 75%, rgba(0,0,0,1) 100%)',
  'linear-gradient(to top, rgba(0,0,0,0) 50%, rgba(0,0,0,1) 100%)',
  'linear-gradient(to top, rgba(0,0,0,0) 25%, rgba(0,0,0,1) 100%)',
  'linear-gradient(to top, rgba(0,0,0,0) 12.5%, rgba(0,0,0,1) 100%)',
];

export default function FrostedEdge({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 z-[5] ${className}`} aria-hidden="true">
      {STEPS.map((step, i) => (
        <div
          key={step}
          data-name="frosted-layer"
          className="absolute inset-0"
          style={{
            backdropFilter: `blur(${step})`,
            WebkitBackdropFilter: `blur(${step})`,
            maskImage: MASKS[i],
            WebkitMaskImage: MASKS[i],
          }}
        />
      ))}
    </div>
  );
}
