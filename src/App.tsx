import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Doctors from "./components/Doctors";
import Reviews from "./components/Reviews";
import Process from "./components/Process";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFab from "./components/WhatsAppFab";

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-cream)] text-[var(--color-ink)] antialiased">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Doctors />
        <Reviews />
        <Process />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
