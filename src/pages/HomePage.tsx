import Hero from '@/components/Hero';
import About from '@/components/About';
import Pricing from '@/components/Pricing';
import Trainers from '@/components/Trainers';
import Reviews from '@/components/Reviews';
import FitnessTips from '@/components/FitnessTips';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Pricing />
      <Trainers />
      <Reviews />
      <FitnessTips />
    </>
  );
}
