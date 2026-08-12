import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import DashboardPreview from '../components/DashboardPreview';
import Platforms from '../components/Platforms';
import StatsSection from '../components/StatsSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <DashboardPreview />
        <Platforms />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
