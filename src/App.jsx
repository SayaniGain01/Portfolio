import React, { useState, useEffect, useRef, useCallback } from "react";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "background", label: "Background" },
  { id: "certificates", label: "Certificates" },
];

const SOCIALS_ME = [
  {
    label: "LinkedIn",
    href: "https://in.linkedin.com/in/sayani-gain-797609228",
  },
  { label: "GitHub", href: "https://github.com/SayaniGain01" },
];

// cv
const CV_URL = "/CV-SAYANI-GAIN.pdf";

// ---------------------------------------------------------------------------
// YOUR PICTURES
// Put these files in your project's `public/` folder and change the
// file names below if yours are different.
//   public/images/home.jpg
//   public/images/about.jpg
//   public/images/background.jpg
//   public/images/certificates.jpg   (desktop hero only; not shown on mobile)
//   public/certs/rhcsa.jpg
//   public/certs/az104.jpg
// ---------------------------------------------------------------------------
const HERO_IMAGES = {
  home: "/images/background.png",
  about: "/images/background.png",
  work: "/images/background.png",
  updates: "/images/background.png",
};

const WORK_TABS = [
  {
    key: "education",
    label: "Education",
    items: [
      {
        year: "2022-2025",
        title: "B.Tech Computer Science & Engineering",
        meta: "Swami Vivekananda University",
      },
      {
        year: "2019-2022",
        title: "Diploma in Architecture",
        meta: "North Calcutta Politechnic",
      },
      {
        year: "2017-2019",
        title: "High School",
        meta: "Sodepur Chandrachur Vidyapith for Girls",
      },
      {
        year: "2010-2017",
        title: "Schooling",
        meta: "Rahara Bhabanath Institution for Girls",
      },
    ],
  },
  {
    key: "experience",
    label: "Experience",
    items: [
      {
        year: "2026",
        title: "Freelance Virtual Assistant",
        meta: "Handled digital administration, video editing, social media research, and content scheduling workflows.",
      },
    ],
  },
  {
    key: "skills",
    label: "Skills",
    items: [
      { title: "Linux", meta: "System administration, RHCSA certified" },
      { title: "Azure", meta: "Cloud administration, AZ-104 certified" },
      { title: "Git", meta: "Version control" },
      { title: "GitHub", meta: "Repositories and collaboration" },
      { title: "Python", meta: "Basic" },
      { title: "MySQL", meta: "Databases and queries" },
      { title: "Excel", meta: "Spreadsheets and data handling" },
    ],
  },
];

const UPDATES = [
  {
    tag: "RHCSA",
    title: "Red Hat Certified System Administrator",
    date: "OCT 2026",
    image: "/certs/rhcsa.png",
    link: "https://www.credly.com/badges/156c90b1-749f-46ab-ab98-a409a16284af/public_url", // verification URL
  },
  {
    tag: "AZ-104",
    title: "Microsoft Certified: Azure Administrator Associate",
    date: "AUG 2026",
    image: "/certs/az104.png",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/SayaniGain-7090/B2C3AA1E604C39EE?sharingId=AD9E01DB106450BF", // verification URL
  },
];

// Hero image layers
const HERO_VARIANTS = ["home", "about", "work", "updates"];

function PlaceholderArt({ variant = "home", className = "" }) {
  const [failed, setFailed] = useState(false);
  const src = HERO_IMAGES[variant];

  if (!src || failed) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-slate-800 to-slate-950`}
      />
    );
  }

  return (
    <img
      src={src}
      alt=""
      draggable={false}
      onError={() => setFailed(true)}
      className={`${className} object-cover`}
    />
  );
}

/**
 * Fixed, scroll-linked image stack. One overlay, one width animation
 * (fullscreen -> one-third panel), and a crossfade between every pair of
 * adjacent section images as you scroll past each boundary.
 */
function MorphingHero({ containerRef }) {
  const overlayRef = useRef(null);
  const layerRefs = useRef([]);

  useEffect(() => {
    const root = containerRef.current;
    const overlay = overlayRef.current;
    if (!root || !overlay) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = root.clientHeight;
      if (!vh) return;

      const maxPhase = HERO_VARIANTS.length - 1;
      const phase = Math.min(Math.max(root.scrollTop / vh, 0), maxPhase);

      // Width: 100vw -> 33.333vw across phase 0 -> 1, then holds.
      const shrink = Math.min(phase, 1);
      overlay.style.width = `${100 - (200 / 3) * shrink}vw`;

      // Crossfade: current layer fades out, next layer fades in.
      const index = Math.floor(phase);
      const frac = phase - index;
      layerRefs.current.forEach((el, i) => {
        if (!el) return;
        let opacity = 0;
        if (i === index) opacity = 1 - frac;
        else if (i === index + 1) opacity = frac;
        el.style.opacity = String(opacity);
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [containerRef]);

  return (
    <div
      ref={overlayRef}
      className="hidden md:block fixed top-0 left-0 h-screen z-[1] overflow-hidden pointer-events-none"
      style={{ width: "100vw" }}
      aria-hidden="true"
    >
      {HERO_VARIANTS.map((variant, i) => (
        <div
          key={variant}
          ref={(el) => (layerRefs.current[i] = el)}
          className="absolute inset-0"
          style={{ opacity: i === 0 ? 1 : 0 }}
        >
          <PlaceholderArt variant={variant} className="w-full h-full" />
        </div>
      ))}
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const [openTab, setOpenTab] = useState("education");
  const [expanded, setExpanded] = useState(false);
  const [navHover, setNavHover] = useState(null);
  const containerRef = useRef(null);
  const sectionRefs = useRef({});

  const scrollTo = useCallback((id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            setActive(entry.target.dataset.section);
          }
        });
      },
      { root, threshold: [0.5] },
    );
    Object.values(sectionRefs.current).forEach(
      (el) => el && observer.observe(el),
    );
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full h-screen bg-slate-950 text-white font-sans overflow-hidden relative">
      {/* Fixed header */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 sm:px-10 py-5">
        <button
          onClick={() => scrollTo("home")}
          className="text-sm font-semibold tracking-[0.2em] uppercase hover:opacity-70 transition-opacity"
        >
          Sayani Gain
        </button>
        <nav className="hidden sm:flex gap-8">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              onMouseEnter={() => setNavHover(s.id)}
              onMouseLeave={() => setNavHover(null)}
              onClick={() => scrollTo(s.id)}
              className={`relative text-xs uppercase tracking-[0.15em] transition-colors ${
                active === s.id
                  ? "text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {s.label}
              <span
                className={`absolute -bottom-2 left-0 h-px bg-white transition-all duration-300 ${
                  active === s.id || navHover === s.id ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
        </nav>
      </header>

      {/* Side dot navigation */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col gap-4">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            aria-label={`Go to ${s.label}`}
            className="group flex items-center gap-2 justify-end"
          >
            <span
              className={`text-[10px] uppercase tracking-widest transition-opacity ${
                active === s.id
                  ? "opacity-100"
                  : "opacity-0 group-hover:opacity-60"
              }`}
            >
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active === s.id
                  ? "w-2.5 h-2.5 bg-white"
                  : "w-1.5 h-1.5 bg-white/40 group-hover:bg-white/70"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Scroll-linked shared image: shrinks Home -> About (1/3 width), then
          crossfades between every later section as you scroll. Desktop only.
          pointer-events-none lets wheel/trackpad scrolling reach the container. */}
      <MorphingHero containerRef={containerRef} />

      {/* Scroll-snap container */}
      <div
        ref={containerRef}
        className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: "none" }}
      >
        {/* ---------------- HOME ---------------- */}
        <section
          ref={(el) => (sectionRefs.current.home = el)}
          data-section="home"
          className="relative h-screen w-full snap-start flex items-center justify-center overflow-hidden"
        >
          {/* Mobile-only static background (desktop uses the fixed MorphingHero instead) */}
          <div className="absolute inset-0 md:hidden">
            <PlaceholderArt
              variant="home"
              className="w-full h-full opacity-60"
            />
          </div>
          <div className="absolute top-[65%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center px-6 animate-[fadeIn_1s_ease]">
            <a
              href={CV_URL}
              download="CV-SAYANI-GAIN.pdf"
              className="mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-widest border border-white/30 rounded-full px-6 py-3 bg-slate-950/40 backdrop-blur-sm hover:bg-white hover:text-slate-900 transition-colors"
            >
              Download CV
            </a>
          </div>
        </section>

        {/* ---------------- ABOUT ---------------- */}
        <section
          ref={(el) => (sectionRefs.current.about = el)}
          data-section="about"
          className="relative h-screen w-full snap-start flex flex-col md:flex-row"
        >
          {/* Desktop only: transparent spacer — the real picture is the fixed
              MorphingHero settling into this slot. No image/space on mobile. */}
          <div className="relative hidden md:block md:w-1/3 md:h-full overflow-hidden">
            <h2 className="absolute bottom-6 left-6 z-10 text-3xl sm:text-4xl font-semibold tracking-tight drop-shadow-lg">
              About
            </h2>
          </div>
          <div className="relative z-10 w-full md:w-2/3 h-full flex flex-col justify-center px-8 sm:px-16 py-10 gap-8 bg-slate-950">
            {/* Mobile-only title */}
            <h2 className="md:hidden text-3xl font-semibold tracking-tight">
              About
            </h2>
            <div className="space-y-5 max-w-xl">
              <p className="text-slate-200 leading-relaxed">
                Sayani Gain is a systems associate and cloud explorer, building
                foundations in
                <span className="text-white font-medium">
                  {" "}
                  Linux administration
                </span>{" "}
                and
                <span className="text-white font-medium">
                  {" "}
                  cloud infrastructure
                </span>
                .
              </p>
              <p className="text-slate-400 leading-relaxed text-sm">
                As a recent graduate, she has earned her Red Hat Certified
                System Administrator (RHCSA) and Microsoft Azure Administrator
                (AZ-104) credentials, focusing on automation, core networking,
                and environment configuration.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-[12px] uppercase tracking-widest text-slate-500">
                Socials
              </h3>
              <div className="flex gap-5">
                {SOCIALS_ME.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-wide text-slate-300 hover:text-white border-b border-transparent hover:border-white transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- BACKGROUND ---------------- */}
        <section
          ref={(el) => (sectionRefs.current.background = el)}
          data-section="background"
          className="relative h-screen w-full snap-start flex flex-col md:flex-row"
        >
          {/* Desktop only: transparent spacer, same as About. */}
          <div className="relative hidden md:block md:w-1/3 md:h-full overflow-hidden">
            <h2 className="absolute bottom-6 left-6 z-10 text-3xl sm:text-4xl font-semibold tracking-tight drop-shadow-lg">
              Background
            </h2>
          </div>
          <div className="relative z-10 w-full md:w-2/3 h-full flex flex-col justify-center bg-slate-950 px-8 sm:px-16 py-10 overflow-hidden">
            {/* Mobile-only title */}
            <h2 className="md:hidden text-3xl font-semibold tracking-tight mb-6">
              Background
            </h2>
            <div className="flex gap-10 border-b border-white/10 mb-4 shrink-0">
              {WORK_TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => {
                    setOpenTab(tab.key);
                    setExpanded(false);
                  }}
                  className={`pb-3 text-xs uppercase tracking-widest transition-colors relative ${
                    openTab === tab.key
                      ? "text-white"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {tab.label}
                  {openTab === tab.key && (
                    <span className="absolute -bottom-px left-0 right-0 h-px bg-white" />
                  )}
                </button>
              ))}
            </div>
            <div className="h-64 md:h-72 overflow-y-auto pr-2 sleek-scroll">
              <ul className="divide-y divide-white/5">
                {WORK_TABS.find((t) => t.key === openTab).items.map(
                  (item, i) => (
                    <li
                      key={item.title}
                      className="py-3 flex items-baseline gap-4 opacity-0 animate-[fadeInUp_0.4s_ease_forwards]"
                      style={{ animationDelay: `${i * 60}ms` }}
                    >
                      {item.year && (
                        <span className="text-xs text-slate-500 w-20 shrink-0 whitespace-nowrap">
                          {item.year}
                        </span>
                      )}
                      <div>
                        <p className="text-sm text-slate-100">{item.title}</p>
                        <p className="pt-2 text-xs text-slate-500">
                          {item.meta}
                        </p>
                      </div>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------------- CERTIFICATES ---------------- */}
        <section
          ref={(el) => (sectionRefs.current.certificates = el)}
          data-section="certificates"
          className="relative min-h-screen w-full snap-start flex flex-col bg-slate-950 text-white"
        >
          <div className="flex-1 flex flex-col md:flex-row">
            {/* Left column: desktop only (sticky title over the hero image) */}
            <div className="relative hidden md:flex md:w-1/3 md:h-screen md:sticky md:top-0 overflow-hidden flex-col justify-end p-16 z-20">
              <h2 className="text-4xl font-bold tracking-tight drop-shadow-lg">
                Certificates
              </h2>
            </div>

            {/* Right column: Stacking certificate cards */}
            <div className="w-full md:w-2/3 px-8 sm:px-32 py-12 md:py-32 flex flex-col gap-16 relative z-10">
              {/* Mobile-only title */}
              <h2 className="md:hidden text-3xl font-bold tracking-tight -mb-8 pt-16">
                Certificates
              </h2>
              {UPDATES.map((u, index) => {
                // Dynamic sticky top offset creates the overlapping card stack effect on scroll
                const stickyTopOffset = 100 + index * 24;

                return (
                  <a
                    key={u.title}
                    href={u.link || u.image || "#"}
                    target={u.link || u.image ? "_blank" : undefined}
                    rel="noreferrer"
                    style={{ top: `${stickyTopOffset}px` }}
                    className="sticky group flex flex-col w-full max-w-md mx-auto rounded-3xl overflow-hidden border border-white/10 bg-slate-900 shadow-2xl hover:border-white/30 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    {/* Certificate image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-white shadow-2xl ">
                      {u.image ? (
                        <img
                          src={u.image}
                          alt={u.title}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-slate-600 font-mono text-xs uppercase tracking-widest">
                          Preview Graphic
                        </div>
                      )}

                      {/* Floating Meta Badge over Image */}
                      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                        <span className="text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white border border-white/10">
                          {u.tag}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Content Area */}
                    <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 bg-white">
                      <div className="mb-4">
                        <span className="text-[10px] font-medium uppercase tracking-widest text-neutral-900 font-mono">
                          {u.date}
                        </span>
                        <p className="text-lg sm:text-xl font-bold leading-snug text-neutral-900 mt-2">
                          {u.title}
                        </p>
                      </div>

                      {/* Action Link Row */}
                      <div className="flex items-center justify-end text-neutral-500 text-xs font-bold tracking-wider uppercase pt-2 border-t border-neutral-100">
                        <span>View Certificate</span>
                        <svg
                          className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform duration-200"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <footer className="relative z-30 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-2 px-8 sm:px-16 py-5 border-t border-white/10 bg-slate-950 text-[10px] uppercase tracking-widest text-slate-500 w-full">
            <span>© Sayani Gain</span>
            <a
              href="mailto:sayanigain2001@gmail.com"
              className="hover:text-white transition-colors"
            >
              Contact — sayanigain2001@gmail.com
            </a>
          </footer>
        </section>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
