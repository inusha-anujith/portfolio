import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Journey from "@/components/Journey";
import Projects from "@/components/Projects";
import Lab from "@/components/Lab";
import Contact from "@/components/Contact";
import Terminal from "@/components/Terminal";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Projects />
        <Lab />
      </main>
      <Contact />
      <Terminal />
      <ScrollReveal />
    </>
  );
}