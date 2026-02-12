import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import HowItWorksSection from '../components/HowItWorksSection';
import FeatureHighlightsSection from '../components/FeatureHighlightsSection';
import PresetRatiosSection from '../components/PresetRatiosSection';
import CTASection from '../components/CTASection';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Smooth Scroll Behavior */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      
      <Header />
      
      <main>
        <HeroSection />
        <HowItWorksSection />
        <FeatureHighlightsSection />
        <PresetRatiosSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;