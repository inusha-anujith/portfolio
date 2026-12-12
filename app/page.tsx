import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Journey from "@/components/Journey";
import Projects from "@/components/Projects";
import ScrollReveal from "@/components/ScrollReveal";
import Lab from "@/components/Lab";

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
        <Lab/>
      </main>
      <ScrollReveal />
    </>
  );
}