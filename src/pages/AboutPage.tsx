import About from '@/components/About';
import Trainers from '@/components/Trainers';
import Reviews from '@/components/Reviews';
import FitnessTips from '@/components/FitnessTips';

export default function AboutPage() {
  return (
    <div className="pt-20">
      <About />
      <Trainers />
      <Reviews />
      <FitnessTips />
    </div>
  );
}
