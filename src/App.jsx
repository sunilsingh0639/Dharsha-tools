import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SizeNotationGuide from './components/SizeNotationGuide';
import CatalogSection from './components/CatalogSection';
import ToolFinderMatrix from './components/ToolFinderMatrix';
import StoneAndSpares from './components/StoneAndSpares';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SizeNotationGuide />
        <CatalogSection />
        <ToolFinderMatrix />
        <StoneAndSpares />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
