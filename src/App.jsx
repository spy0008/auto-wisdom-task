import Navbar from "./components/common/Navbar";
import Hero from "./components/hero/Hero";
import Pricing from "./components/pricing/Pricing";
import Services from "./components/sections/Services";
import Impact from "./components/sections/Impact";
import Testimonials from "./components/sections/Testimonials";
import FAQ from "./components/sections/FAQ";
import Footer from "./components/sections/Footer";

const App = () => {
  return (
    <div className="bg-[#050505] min-h-screen relative overflow-hidden">
      <div className="glow-1"></div>
      <div className="glow-2"></div>
      <div className="glow-3"></div>

      <Navbar />

      <main className="pt-28">
        <Hero />

        <Pricing />

        <Services />

        <Impact />

        <Testimonials />
        <FAQ />
        <Footer />
      </main>
    </div>
  );
};

export default App;
