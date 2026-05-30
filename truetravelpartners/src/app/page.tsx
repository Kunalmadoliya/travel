import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import CarRentals from '@/components/CarRentals';
import Destinations from '@/components/Destinations';
import Services from '@/components/Services';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      <CarRentals />
      <Destinations />
      <Services />
      <About />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
