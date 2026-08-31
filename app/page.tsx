import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Proof from "@/components/Proof";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-rose-200">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Journey />
        <Skills />
        <Projects />
        <Proof />
        <Experience />
        <Achievements />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
