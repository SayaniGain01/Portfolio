import { useEffect, useRef, useState } from "react";

import work1 from "../assets/work1.png";
import work2 from "../assets/work2.png";
import work3 from "../assets/work3.png";

export default function Projects() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const projects = [
    {
      title: "ANIME ZONE",
      image: work2,
      description:
        "A high-fidelity anime streaming app prototype designed to improve content discovery, visual hierarchy, and overall user experience.",
      codeLink:
        "https://www.figma.com/design/D6Xp0vjIpf0rxCvmmWty1f/Designs?node-id=0-1",
      livelink:
        "https://www.figma.com/proto/D6Xp0vjIpf0rxCvmmWty1f/Designs?node-id=133-215",
    },
    {
      title: "THE DESIGN ARTIST",
      image: work1,
      description:
        "A responsive architecture website built with React and Tailwind CSS, using clean components and subtle animations to showcase projects effectively.",
      codeLink:
        "https://github.com/SayaniGain01/Website-Architecture",
      livelink:
        "https://the-design-artist.vercel.app/",
    },
    {
      title: "CAKETOPIA",
      image: work3,
      description:
        "A cake shopping app UI designed to enhance product discovery and personalization, using carousel interactions and intuitive customization.",
      codeLink:
        "https://www.figma.com/design/D6Xp0vjIpf0rxCvmmWty1f/Designs?node-id=261-1990",
      livelink:
        "https://www.figma.com/proto/D6Xp0vjIpf0rxCvmmWty1f/Designs?node-id=355-2235",
    },
  ];

  // ---- Intersection Observer ----
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="max-w-full flex flex-col items-center px-8 pt-6 space-y-6"
    >
      <h1 className="lg:hidden md:hidden font-semibold mb-6 text-lg">
        PROJECTS
      </h1>

      {projects.map((project, index) => (
        <div
          key={index}
          style={{
            transitionDelay: `${index * 200}ms`,
          }}
          className={`
            relative flex flex-col max-w-sm w-full rounded-xl overflow-hidden
            bg-gray-200 shadow-2xl
            transform transition-all duration-700 ease-out
            ${visible
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-20 scale-90"}
          `}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full object-cover"
          />

          <div className="px-6 py-4">
            <a href={project.livelink} target="_blank">
              <h2 className="mb-2 text-lg font-semibold hover:text-gray-600 hover:underline">
                {project.title}
              </h2>
            </a>

            <p className="text-gray-700 text-xs mb-6">
              {project.description}
            </p>

            <div className="flex justify-center">
              <a href={project.codeLink} target="_blank">
                <button className="bg-gray-100 text-gray-700 text-sm border shadow-xl py-2 px-4 rounded-full border-gray-400 hover:text-black hover:border-black mb-6">
                  SEE MORE
                </button>
              </a>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
