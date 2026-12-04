import { Hero } from '../components/home/Hero';
import { Intro } from '../components/home/Intro';
import { SelectedWork, ShortShowcase } from '../components/home/Work';
import { Capabilities } from '../components/home/Capabilities';
import { Process } from '../components/home/Process';
import { StatsBanner } from '../components/home/StatsBanner';
import { Testimonials } from '../components/home/Testimonials';
import { FinalCTA } from '../components/home/FinalCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <SelectedWork />
      <ShortShowcase />
      <Capabilities />
      <Process />
      <StatsBanner />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
