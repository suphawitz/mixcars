// Footer: giant ghost wordmark + bottom bar, matching the original layout.
export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="overflow-hidden px-6">
        <div
          className="font-display text-[27vw] leading-[0.95] font-medium tracking-[-0.05em] whitespace-nowrap text-panel select-none"
          aria-hidden="true"
        >
          MixCars<sup className="text-[10vw]">®</sup>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-10 pb-8 text-[15px] text-muted tablet:flex-row tablet:items-center tablet:justify-between">
        <span>© 2025 MixCars. All Rights Reserved</span>
        <span>Proudly based in Bangkok, Thailand</span>
        <a
          href="/privacy-policy"
          className="no-underline transition-colors duration-[400ms] [transition-timing-function:cubic-bezier(.44,0,.56,1)] hover:text-ink"
        >
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}
