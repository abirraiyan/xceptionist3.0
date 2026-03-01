import Hero from '../../components/sections/Hero';
import Services from '../../components/sections/Services';
import TechStack from '../../components/sections/TechStack';
import Portfolio from '../../components/sections/Portfolio';
import Testimonials from '../../components/sections/Testimonials';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <TechStack />
      <Portfolio />
      <Testimonials />
    </>
  );
}
