import Hero from "../components/Hero";
import About from "./About";
import Projects from "./Projects";
import Skills from "./Skills";
import Contact from "./Contact";

function Home({ t }) {
  return (
    <>
      <Hero t={t} />
      <About t={t} />
      <Projects t={t} />
      <Skills t={t} />
      <Contact t={t} />
    </>
  );
}

export default Home;
