import Background from "./components/Background";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Portfolio from "./sections/Portfolio";
import Process from "./sections/Process";
import Pricing from "./sections/Pricing";
import CTA from "./sections/CTA";
import Footer from "./components/Footer";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";

export default function Home() {
  return (
    <div className="relative">
      <Background />
      <ScrollProgress />
      <Navbar />

      <div className="relative z-10">
        <Hero />
        <Services />
        <Portfolio />
        <Process />
        <Pricing />
        <Testimonials />
        <CTA />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}