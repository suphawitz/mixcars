import Image from 'next/image';
import Button from './Button';

/**
 * Our Story — the original's sticky scroll section: headline + button pin at
 * the top while car photos scroll past, alternating left/right.
 */
export default function OurStory() {
  return (
    <section data-name="Our Story" className="relative min-h-[3200px]">
      <div
        data-name="Text & Button"
        data-testid="story-sticky"
        className="sticky top-0 flex h-dvh flex-col items-center justify-center px-6 text-center"
      >
        <h2 className="font-display max-w-[860px] text-[40px] leading-[1.2] tracking-[-0.04em] font-medium text-ink tablet:text-[48px] desktop:text-[52px]">
          Since 2004, MixCars has been redefining the car-buying experience
        </h2>
        <div className="mt-10">
          <Button href="/about">Read Our Story</Button>
        </div>
      </div>

      {/* scrolling photos, alternating sides */}
      <div
        data-name="Story Images"
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute top-[180px] left-6 w-[300px] tablet:w-[360px]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="/images/orange-lamborghini.jpg"
              alt=""
              fill
              sizes="360px"
              className="object-cover"
            />
          </div>
        </div>
        <div className="absolute top-[1150px] right-6 w-[300px] tablet:w-[380px]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="/images/mclaren-orange.jpg"
              alt=""
              fill
              sizes="380px"
              className="object-cover"
            />
          </div>
        </div>
        <div className="absolute top-[2050px] left-10 w-[300px] tablet:w-[340px]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/amg-yellow.jpg" alt="" fill sizes="340px" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
