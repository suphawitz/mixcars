import type { Metadata } from 'next';
import Button from '@/components/Button';

export const metadata: Metadata = {
  title: 'Success',
};

export default function SuccessPage() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-36 pb-24 text-center">
      <p className="text-[14px] font-medium tracking-[0.06em] text-muted uppercase">Success</p>
      <h1 className="font-display mt-4 text-[52px] leading-[1.1] tracking-[-0.04em] font-medium text-ink tablet:text-[64px]">
        Thank you — we’ll be in touch shortly
      </h1>
      <p className="mt-5 max-w-[460px] text-[18px] leading-[1.9] text-muted">
        Your message has reached our team. We reply within one business day during opening hours.
      </p>
      <div className="mt-10">
        <Button href="/">Back Home</Button>
      </div>
    </main>
  );
}
