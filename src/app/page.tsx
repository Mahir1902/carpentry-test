import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import ContactCTA from "@/components/sections/ContactCTA";
import MobileFloatingCTA from "@/components/ui/MobileFloatingCTA";
import MotionProvider from "@/components/ui/MotionProvider";

export default function Home() {
  return (
    <MotionProvider>
      <main className="min-h-screen bg-white overflow-x-hidden pb-20 lg:pb-0">
        <Navigation />
        <Hero />
        <TrustBar />
        <Services />
        <Portfolio />
        <About />
        <Process />
        <Testimonials />
        <ContactCTA />
        <Footer />
        <MobileFloatingCTA />
      </main>
    </MotionProvider>
  );
}
