import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Technologies from './components/Technologies.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFloat from './components/WasapFloat.jsx';

export default function App() {
  return (
    <div className="site-shell">
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Technologies />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}