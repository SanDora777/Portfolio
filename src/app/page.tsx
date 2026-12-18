import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Marquee, Mind, Path } from "@/components/Story";

export default function Home() {
  return (
    <>
      <div className="grain" aria-hidden />
      <Header />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Path />
        <Mind />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
