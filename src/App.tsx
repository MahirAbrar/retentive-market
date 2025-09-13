import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Features } from "./components/sections/Features";
import { HowItWorks } from "./components/sections/HowItWorks";
import { Transformation } from "./components/sections/Transformation";
import { Pricing } from "./components/sections/Pricing";
import { Download } from "./components/sections/Download";

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Transformation />
        <Pricing />
        <Download />
      </main>
      <Footer />
    </div>
  );
}

export default App;
