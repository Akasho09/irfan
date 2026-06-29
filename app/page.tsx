"use client";
// ── Main Page — import and order your sections here
import { useState, useCallback } from "react";
import Loader     from "@/components/Loader";
import Nav        from "@/components/Nav";
import Hero       from "@/components/Hero";
import About      from "@/components/About";
import Skills     from "@/components/Skills";
// import Projects   from "@/components/Projects";
import Gallery    from "@/components/Gallery";
import Experience from "@/components/Experience";
import Contact    from "@/components/Contact";
import Footer     from "@/components/Footer";
import Particles  from "@/components/Particles";

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [light,   setLight]   = useState(false);

  const handleDone = useCallback(() => setLoading(false), []);

  return (
    <div className={light ? "light-mode" : ""} style={{ position: "relative" }}>
      {/* Cursor glow */}
      <div className="cursor-glow" id="cursor-glow" />

      {loading && <Loader onDone={handleDone} />}

      <Particles />

      <div style={{ position: "relative", zIndex: 2 }}>
        <Nav light={light} setLight={setLight} />
        <main>
          <Hero />
          <About />
          <Skills />
          {/* <Projects /> */}
          <Gallery />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* Cursor glow script */}
      <script dangerouslySetInnerHTML={{ __html: `
        document.addEventListener('mousemove', function(e){
          var el = document.getElementById('cursor-glow');
          if(el){ el.style.left = e.clientX + 'px'; el.style.top = e.clientY + 'px'; }
        });
      `}} />
    </div>
  );
}
