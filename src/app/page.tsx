import Hero from '@/components/home/Hero';
import EventsSection from '@/components/home/EventsSection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[300vh]"> {/* Tall enough to allow scroll scrubbing */}
      <Hero />

      <EventsSection />
    </div>
  );
}
