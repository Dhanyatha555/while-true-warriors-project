import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CharacterShowcase from './components/CharacterShowcase';
import FeaturesSection from './components/FeaturesSection';
import EnvironmentsSection from './components/EnvironmentsSection';
import GameplayGallery from './components/GameplayGallery';
import PrebookSection from './components/PrebookSection';
import ReleaseSection from './components/ReleaseSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CharacterShowcase />
        <FeaturesSection />
        <EnvironmentsSection />
        <GameplayGallery />
        <PrebookSection />
        <ReleaseSection />
      </main>
      <Footer />
    </div>
  );
}

