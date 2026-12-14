import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

function App() {
  const [fa, setFa] = useState(true);
  const [dark, setDark] = useState(true);
  const { pathname } = useLocation();
  const t = (text) => text[fa ? 0 : 1];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={dark ? "pf dark" : "pf"} dir={fa ? "rtl" : "ltr"} lang={fa ? "fa" : "en"}>
      <Navbar t={t} fa={fa} setFa={setFa} dark={dark} setDark={setDark} />
      <main key={pathname} className={pathname === "/" ? "" : "inner"}>
        <Routes>
          <Route path="/" element={<Home t={t} />} />
          <Route path="/about" element={<About t={t} />} />
          <Route path="/projects" element={<Projects t={t} />} />
          <Route path="/skills" element={<Skills t={t} />} />
          <Route path="/contact" element={<Contact t={t} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
