/**
 * 5 generic placeholder brand lockups (icon + wordmark), recreated as inline
 * SVG after the original template's gray ticker logos.
 */
function Mark({ children }: { children: React.ReactNode }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      {children}
    </svg>
  );
}

export const BRANDS = [
  {
    name: 'Epicurious',
    icon: (
      <Mark>
        <rect x="1" y="2" width="18" height="3" rx="1.5" />
        <rect x="1" y="8.5" width="12" height="3" rx="1.5" />
        <rect x="1" y="15" width="16" height="3" rx="1.5" />
      </Mark>
    ),
  },
  {
    name: 'Nietzsche',
    icon: (
      <Mark>
        <g>
          <circle cx="10" cy="10" r="2.4" />
          <g stroke="currentColor" strokeWidth="1.6">
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i * Math.PI) / 6;
              return (
                <line
                  key={i}
                  x1={10 + Math.cos(a) * 4.4}
                  y1={10 + Math.sin(a) * 4.4}
                  x2={10 + Math.cos(a) * 8.6}
                  y2={10 + Math.sin(a) * 8.6}
                />
              );
            })}
          </g>
        </g>
      </Mark>
    ),
  },
  {
    name: 'Interlock',
    icon: (
      <Mark>
        <circle cx="7" cy="10" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="13" cy="10" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </Mark>
    ),
  },
  {
    name: 'Acme Corp',
    icon: (
      <Mark>
        <path d="M11.2 1.5 4 11.4h4.4L8.8 18.5 16 8.6h-4.4z" />
      </Mark>
    ),
  },
  {
    name: 'Boltshift',
    icon: (
      <Mark>
        <path d="M11.5 1 3.8 11.2h4.6L8.5 19l7.7-10.2h-4.6z" />
      </Mark>
    ),
  },
];
