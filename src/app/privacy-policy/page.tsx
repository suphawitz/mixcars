import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

const SECTIONS: [string, string[]][] = [
  [
    'What we collect',
    [
      'When you contact MixCars® we collect the details you choose to share — your name, email address, phone number, and the message content.',
      'We do not collect payment information on this website. Payments are handled in person or through our financing partners.',
    ],
  ],
  [
    'How we use your data',
    [
      'Your details are used solely to respond to your inquiry, arrange test drives, and — with your consent — share occasional vehicle updates.',
      'We never sell or share your personal data with third parties for marketing purposes.',
    ],
  ],
  [
    'Retention and your rights',
    [
      'Inquiry data is retained for up to 24 months, after which it is deleted. You may request access, correction, or deletion of your data at any time by emailing hello@mixcars.com.',
    ],
  ],
];

export default function PrivacyPolicyPage() {
  return (
    <main className="px-6 pt-36 pb-24 tablet:px-10">
      <div className="mx-auto max-w-[640px]">
        <h1 className="font-display text-[52px] leading-[1.1] tracking-[-0.04em] font-medium text-ink tablet:text-[64px]">
          Privacy Policy
        </h1>
        <p className="mt-6 text-[16px] leading-[1.8] text-muted">Last updated: November 2025</p>
        {SECTIONS.map(([title, paragraphs]) => (
          <section key={title} className="mt-12">
            <h2 className="text-[24px] font-medium tracking-[-0.02em] text-ink">{title}</h2>
            {paragraphs.map((p, i) => (
              <p key={i} className="mt-4 text-[16px] leading-[1.9] text-muted">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
