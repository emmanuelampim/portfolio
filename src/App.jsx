import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Process from "./components/Process";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-ink text-paper min-h-screen selection:bg-accent">
      <Nav />
      <Hero />
      <Work />
      <Process />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
