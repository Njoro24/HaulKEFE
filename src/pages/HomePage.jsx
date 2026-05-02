import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { Stats } from '../components/Stats';
import { About } from '../components/About';
import { HowItWorks } from '../components/HowItWorks';
import { Footer } from '../components/Footer';

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <About />
      <HowItWorks />
      <Footer />
    </div>
  );
};
