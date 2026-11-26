import BrandTicker from '@/components/BrandTicker';
import CtaBanner from '@/components/CtaBanner';
import FeaturedVehicles from '@/components/FeaturedVehicles';
import Hero from '@/components/Hero';
import JournalPreview from '@/components/JournalPreview';
import OurStory from '@/components/OurStory';
import PerformanceIcons from '@/components/PerformanceIcons';
import { SectionHeading } from '@/components/SectionHeading';
import TeamGrid from '@/components/TeamGrid';
import TestimonialCard from '@/components/TestimonialCard';
import WhyChoose from '@/components/WhyChoose';
import { testimonials } from '@/lib/data';

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandTicker />
      <FeaturedVehicles />
      <WhyChoose />
      <OurStory />
      <PerformanceIcons />
      <CtaBanner />
      <TeamGrid />
      <section data-name="Testimonials" className="px-6 py-24 tablet:px-10">
        <SectionHeading
          title="What Our Clients Say"
          sub="Real experiences from customers who found their perfect car at MixCars."
        />
        <div className="mx-auto mt-14 grid max-w-[1200px] grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </section>
      <JournalPreview />
    </main>
  );
}
