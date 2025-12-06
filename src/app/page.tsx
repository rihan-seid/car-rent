// app/page.tsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyChoose from "./components/WhyChoose";
import Steps from "./components/Steps";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import PickCar from "./components/Journey";
import Cta from "./components/Cta";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <PickCar/>
      <WhyChoose />
      <Steps />
      <FAQ />
      <Cta/>
      <Footer />
    </main>
  );
}
