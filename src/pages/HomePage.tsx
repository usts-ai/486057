import Header from "../components/Header";
import Hero from "../components/Hero";
import FeaturesSection from "../components/FeaturesSection";
import ModulesSection from "../components/ModulesSection";
import SeoSection from "../components/SeoSection";
import AIShowcase from "../components/AIShowcase";
import WorkflowSection from "../components/WorkflowSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <FeaturesSection />
        <ModulesSection />
        <SeoSection />
        <AIShowcase />
        <WorkflowSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
