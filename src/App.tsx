import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Features } from "./components/sections/Features";
import { AppPreview } from "./components/sections/AppPreview";
import { HowItWorks } from "./components/sections/HowItWorks";
import { LearningModes } from "./components/sections/LearningModes";
import { HowModesWork } from "./components/sections/HowModesWork";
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
        <AppPreview />
        <HowItWorks />
        <LearningModes />
        <HowModesWork />
        <Transformation />
        <Pricing />
        <Download />
      </main>
      <Footer />
    </div>
  );
}

export default App;
