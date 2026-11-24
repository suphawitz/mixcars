import Button from '@/components/Button';

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-36 pb-24 text-center">
      <p className="font-display text-[96px] leading-none tracking-[-0.04em] font-medium text-panel">404</p>
      <h1 className="font-display mt-6 text-[40px] leading-[1.1] tracking-[-0.04em] font-medium text-ink tablet:text-[52px]">
        This page took a wrong turn
      </h1>
      <p className="mt-5 max-w-[440px] text-[18px] leading-[1.9] text-muted">
        The page you are looking for does not exist or has moved.
      </p>
      <div className="mt-10">
        <Button href="/">Back Home</Button>
      </div>
    </main>
  );
}
