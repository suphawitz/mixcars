/**
 * Section heading preset from the original: H2 52px (tablet 40px), weight 500,
 * tracking -0.04em, plus an optional 18px/1.9 muted subline.
 */
export function SectionHeading({
  title,
  sub,
  align = 'center',
}: {
  title: string;
  sub?: string;
  align?: 'center' | 'left';
}) {
  const alignCls = align === 'center' ? 'text-center' : 'text-left';
  return (
    <div className={align === 'center' ? 'flex flex-col items-center' : 'flex flex-col items-start'}>
      <h2
        className={`font-display text-[40px] leading-[1.3] tracking-[-0.04em] font-medium text-ink desktop:text-[52px] desktop:leading-[1.2] ${alignCls}`}
      >
        {title}
      </h2>
      {sub ? (
        <p
          className={`mt-4 max-w-[420px] text-[18px] leading-[1.9] tracking-[-0.01em] text-muted ${alignCls}`}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}
