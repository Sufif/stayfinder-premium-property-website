import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PropertyCards from "./components/PropertyCards";
import FeatureCards from "./components/FeatureCards";
import PropertyExplorer from "./components/PropertyExplorer";
import PredictionForm from "./components/PredictionForm";
import Workflow from "./components/Workflow";
import About from "./components/About";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import BackToTop from "./components/BackToTop";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <PropertyCards />
        <FeatureCards />
        <PropertyExplorer />
        <PredictionForm />
        <Workflow />
        <About />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
