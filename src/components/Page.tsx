import { LanguageProvider } from "./LanguageContext";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import WorkedOn from "./WorkedOn";
import Experience from "./Experience";
import Skills from "./Skills";
import Education from "./Education";
import Footer from "./Footer";

export default function Page() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WorkedOn />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
