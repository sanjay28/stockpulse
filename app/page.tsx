import Navbar     from '@/components/Navbar';
import Hero       from '@/components/Hero';
import Dashboard  from '@/components/Dashboard';
import HowItWorks from '@/components/HowItWorks';
import Pricing    from '@/components/Pricing';
import Footer     from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="antialiased">
      <Navbar />
      <Hero />
      <Dashboard />
      <HowItWorks />
      <Pricing />
      <Footer />
    </div>
  );
}
