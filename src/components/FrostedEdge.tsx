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

// Blur must be strongest at the BOTTOM edge (fading into the next section)
// and fade away going up — so the mask is opaque (black) at the bottom.
const MASKS = [
  'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 1.6%)',
  'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 3.1%)',
  'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 6.2%)',
  'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 12.5%)',
  'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 25%)',
  'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 50%)',
  'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 75%)',
  'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 87.5%)',
];

export default function FrostedEdge({ className = '' }: { className?: string }) {
  return (
    // confined to the bottom 45% so the haze never bleeds into the next section
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[45%] ${className}`}
      aria-hidden="true"
    >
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
