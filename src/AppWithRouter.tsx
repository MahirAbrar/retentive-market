import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Features } from "./components/sections/Features";
import { AppPreview } from "./components/sections/AppPreview";
import { HowItWorks } from "./components/sections/HowItWorks";
import { LearningModes } from "./components/sections/LearningModes";
import { HowModesWork } from "./components/sections/HowModesWork";
import { Transformation } from "./components/sections/Transformation";
// Use the Stripe-enabled Pricing component when ready
import { Pricing } from "./components/sections/Pricing";
// import { PricingWithStripe } from "./components/sections/PricingWithStripe";
import { Download } from "./components/sections/Download";
import { PaymentSuccess } from './pages/PaymentSuccess';
import { PaymentCancel } from './pages/PaymentCancel';

// Main landing page component
const LandingPage = () => {
  return (
    <>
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
        {/* Replace with PricingWithStripe when Stripe is configured */}
        {/* <PricingWithStripe /> */}
        <Download />
      </main>
      <Footer />
    </>
  );
};

function AppWithRouter() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-cream">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/payment/success" element={<PaymentSuccess />} />
            <Route path="/payment/cancel" element={<PaymentCancel />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default AppWithRouter;