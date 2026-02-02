import { useRef, useState, useEffect } from "react";

import Navbar from "./Components/Navbar";
import About from "./Components/About";
import Projects from "./Components/Projects";
import SideNav from "./Components/SideNav";
import Education from "./Components/Education";
import Skills from "./Components/Skills";

import aboutImg from "./assets/image4.png";
import eduImg from "./assets/image3.png";
import skillImg from "./assets/image1.png";
import projectImg from "./assets/image2.png";
import mobileImg from "./assets/image5.png";

function App() {
  const aboutRef = useRef(null);
  const educationRef = useRef(null);
  const skillRef = useRef(null);
  const projectRef = useRef(null);

  const [activeSection, setActiveSection] = useState("about");

  const sections = [
    { id: "about", ref: aboutRef, img: aboutImg },
    { id: "education", ref: educationRef, img: eduImg },
    { id: "skills", ref: skillRef, img: skillImg },
    { id: "projects", ref: projectRef, img: projectImg },
  ];

  // -------- Intersection Observer --------
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      },
    );

    sections.forEach(({ ref }) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative flex flex-col overflow-x-hidden">
      {/* ---------- DESKTOP VIEW ---------- */}
      <div className="hidden md:flex">
        {/* Left: Image + SideNav */}
        <div className="w-1/2 fixed h-full overflow-hidden">
          {/* Image crossfade */}
          <div className="relative w-full h-full">
            {sections.map(({ id, img }) => (
              <img
                key={id}
                src={img}
                alt={id}
                className={`absolute top-0 left-0 w-full h-full object-cover
                transition-opacity duration-[1800ms] ease-in-out will-change-opacity
                ${activeSection === id ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>

          <SideNav active={activeSection} />
        </div>

        {/* Right: Scrollable content */}
        <div className="ml-auto w-1/2 min-h-screen">
          <Navbar />

          <div className="flex flex-col items-center">
            <section
              id="about"
              ref={aboutRef}
              className="min-h-screen flex items-center justify-center"
            >
              <About />
            </section>

            <section
              id="education"
              ref={educationRef}
              className="min-h-screen flex items-center justify-center"
            >
              <Education />
            </section>

            <section
              id="skills"
              ref={skillRef}
              className="min-h-screen flex items-center justify-center"
            >
              <Skills />
            </section>

            <section
              id="projects"
              ref={projectRef}
              className="min-h-screen flex items-center justify-center"
            >
              <Projects />
            </section>
          </div>
        </div>
      </div>

      {/* ---------- MOBILE VIEW ---------- */}
      <div className="flex flex-col md:hidden">
        <Navbar />

        <section id="about" ref={aboutRef} className="min-h-screen">
          <div className="h-[45vh] w-full">
            <img
              src={mobileImg}
              alt="about"
              className="w-full h-full object-cover rounded-b-3xl"
            />
          </div>
          <div className="min-h-screen flex items-center justify-center px-6">
            <About />
          </div>
        </section>

        <section id="education" ref={educationRef}>
          <div className="min-h-screen flex items-center justify-center px-6 -my-40">
            <Education />
          </div>
        </section>

        <section id="skills" ref={skillRef}>
          <div className="min-h-screen flex items-center justify-center px-6 mt-20">
            <Skills />
          </div>
        </section>

        <section id="projects" ref={projectRef}>
          <div className="min-h-screen flex items-center justify-center px-6 mt-10 mb-20">
            <Projects />
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
