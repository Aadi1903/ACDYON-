import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import ArchitectureSection from './components/ArchitectureSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Hero />
        <HowItWorks />
        <Features />
        <ArchitectureSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
