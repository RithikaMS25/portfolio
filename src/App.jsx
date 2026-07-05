import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import StackConsole from './components/StackConsole.jsx';
import Projects from './components/Projects.jsx';
import ProfessionalHighlights from './components/ProfessionalHighlights.jsx';
import OpenChannel from './components/OpenChannel.jsx';
import Footer from './components/Footer.jsx';
import CursorSpark from './components/CursorSpark.jsx';
import FloatingParticles from './components/FloatingParticles.jsx';

export default function App() {
  return (
    <>
      <main className="bg-ink-950">
        <Hero />
        <About />
        <StackConsole />
        <Projects />
        <ProfessionalHighlights />
        <OpenChannel />
        <Footer />
      </main>

      {/* site-wide ambient layers — float above every section, clicks pass through */}
      <FloatingParticles />
      <CursorSpark />
    </>
  );
}
