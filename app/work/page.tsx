"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

type Category = "ALL" | "UI/UX DESIGN" | "GRAPHIC DESIGN" | "FRONTEND & CODE";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: Exclude<Category, "ALL">;
  industry: string;
  type: string;
  image: string;
  href: string;
  /** Optional description to open in a lightbox modal instead of navigating away */
  description?: string;
}

const PROJECTS: Project[] = [
  {
    id: "sltb-parcel",
    title: "SLTB PARCEL SYSTEM",
    subtitle: "Digitizing Intercity Bus Parcel Logistics Across 3 Mobile Roles",
    year: "2026",
    category: "FRONTEND & CODE",
    industry: "Public Transport & Logistics",
    type: "React Native, Node.js & UX",
    image: "/projects/sltb-parcel-cover.png",
    href: "/work/sltb-parcel",
  },
  {
    id: "moodbite",
    title: "MOODBITE",
    subtitle: "Playful “What Should I Eat Today?” Interactive Food Spinner",
    year: "2026",
    category: "UI/UX DESIGN",
    industry: "Consumer & Lifestyle",
    type: "Interactive Micro-App",
    image: "/projects/moodbite-cover.png",
    href: "/work/moodbite",
  },
  {
    id: "failhub",
    title: "FAILHUB",
    subtitle: "A Safe Space for Professional Failures",
    year: "2026",
    category: "UI/UX DESIGN",
    industry: "Career & Community",
    type: "UX Case Study & App",
    image: "/projects/failhub-cover.png",
    href: "/work/failhub",
  },
  {
    id: "skynova",
    title: "SKYNOVA DRONE",
    subtitle: "Autonomous Aerial Solutions Platform",
    year: "2026",
    category: "UI/UX DESIGN",
    industry: "Autonomous Tech",
    type: "Web UI/UX Design",
    image: "/projects/skynova-cover.png",
    href: "/work/skynova",
  },
  {
    id: "japolic",
    title: "JAPOLIC",
    subtitle: "Brand Direction & Product UI System",
    year: "2026",
    category: "UI/UX DESIGN",
    industry: "Consumer Brand",
    type: "Brand & Product UI",
    image: "/projects/japolic-cover.png",
    href: "https://www.behance.net/hiruniramesha",
  },
  {
    id: "portfolio-v1",
    title: "DESIGN ENGINEER PORTFOLIO",
    subtitle: "Design-to-Code Personal Web System",
    year: "2026",
    category: "FRONTEND & CODE",
    industry: "Design Engineering",
    type: "Next.js & Tailwind",
    image: "/projects/portfolio-cover.png",
    href: "https://github.com/Ramesha1122",
  },
  {
    id: "aurelia-logo",
    title: "AURELIA LOGO DESIGN",
    subtitle: "Minimalist Butterfly Wordmark & Brand Variations",
    year: "2026",
    category: "GRAPHIC DESIGN",
    industry: "Brand Identity",
    type: "Logo Design & Adobe Illustrator",
    image: "/graphic/aurelia-logo.webp",
    href: "/work/aurelia-logo",
  },
  {
    id: "pizza-poster",
    title: "DELICIOUS PIZZA POSTER",
    subtitle: "Vibrant Social Media & Food Marketing Campaign",
    year: "2026",
    category: "GRAPHIC DESIGN",
    industry: "Food & Beverage",
    type: "Promotional Poster Design",
    image: "/graphic/pizza-poster.jpg",
    href: "/work/pizza-poster",
  },
  {
    id: "travel-sri-lanka",
    title: "TRAVEL SRI LANKA POSTER",
    subtitle: "Destination Tourism & Lotus-Petal Editorial Layout",
    year: "2026",
    category: "GRAPHIC DESIGN",
    industry: "Travel & Tourism",
    type: "Campaign Poster Design",
    image: "/graphic/travel-sri-lanka.jpg",
    href: "/work/travel-sri-lanka",
  },
];

const CATEGORIES: Category[] = [
  "ALL",
  "UI/UX DESIGN",
  "GRAPHIC DESIGN",
  "FRONTEND & CODE",
];

// 1. Masked Kinetic Headline Reveal
function MaskedLine({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <span className="block overflow-hidden pb-1.5 -mb-1.5">
      <motion.span
        className="block"
        initial={{ y: "110%", rotate: 1.5 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{
          duration: 0.85,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// 2. Magnetic Interactive Wrapper
function Magnetic({
  children,
  strength = 0.25,
  className = "inline-block",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 3. Scroll-Triggered Reveal Block
function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("ALL");
  const [selectedModalProject, setSelectedModalProject] =
    useState<Project | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedModalProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredProjects =
    activeCategory === "ALL"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const featuredProject = filteredProjects[0];
  const splitRowProjects = filteredProjects.slice(1, 3);
  const gridProjects = filteredProjects.slice(3);

  const handleProjectClick = (
    e: React.MouseEvent,
    project: Project
  ) => {
    if (project.description) {
      e.preventDefault();
      setSelectedModalProject(project);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] selection:bg-[#003366] selection:text-white flex flex-col justify-between overflow-x-hidden">
      {/* Top Container */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1440px] mx-auto px-8 md:px-14"
      >
        {/* Top Social Bar */}
        <div className="border-b border-gray-100 py-3.5 flex items-center gap-6 text-gray-400">
          <a
            href="https://www.linkedin.com/in/hiruni-ramesha/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="font-bold text-[15px] leading-none tracking-tight hover:text-[#003366] hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
          >
            in
          </a>

          <a
            href="https://www.behance.net/hiruniramesha"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Behance"
            className="font-bold text-[15px] leading-none tracking-tight hover:text-[#003366] hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
          >
            Bē
          </a>

          <a
            href="https://dribbble.com/Hiru2001"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dribbble"
            className="hover:text-[#003366] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 flex items-center"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[18px] h-[18px]"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
              <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
              <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
            </svg>
          </a>

          <a
            href="https://github.com/Ramesha1122"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-[#003366] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 flex items-center"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[18px] h-[18px]"
              aria-hidden="true"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
        </div>

        {/* Main Navigation */}
        <div className="py-5 flex items-center justify-between">
          <Magnetic strength={0.2}>
            <Link
              href="/"
              className="text-[20px] font-bold tracking-[-0.02em] text-[#003366] hover:opacity-80 active:scale-[0.98] transition-all duration-200 inline-block"
            >
              Hiruni Ramesha
            </Link>
          </Magnetic>

          <nav className="flex items-center gap-10 md:gap-14 text-[17px] text-gray-500 font-normal">
            <Magnetic strength={0.25}>
              <Link
                href="/work"
                className="text-[#003366] font-semibold relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-[#003366] after:rounded-full inline-block"
              >
                Work
              </Link>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Link
                href="/about"
                className="hover:text-[#003366] active:scale-95 transition-all duration-200 inline-block"
              >
                About
              </Link>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Link
                href="/contact"
                className="hover:text-[#003366] active:scale-95 transition-all duration-200 inline-block"
              >
                Contact
              </Link>
            </Magnetic>
          </nav>
        </div>

        {/* Page Title & Tagline */}
        <div className="pt-8 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 mb-3"
          >
            <span className="w-2 h-2 rounded-full bg-[#003366] animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#003366]">
              SELECTED PROJECTS
            </span>
          </motion.div>

          <h1 className="text-5xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.04em] leading-none text-[#111111]">
            <MaskedLine delay={0.1}>
              Work<span className="text-[#003366]">.</span>
            </MaskedLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-[15px] sm:text-[16px] leading-[1.6] text-gray-500 max-w-[460px]"
          >
            <strong className="font-semibold text-[#111111]">
              Design Engineer
            </strong>{" "}
            (UI/UX &amp; Frontend) In Sri Lanka. Turning Complex Challenges Into
            Simple Digital Solutions.
          </motion.p>
        </div>
      </motion.header>

      {/* Main Editorial Showcase */}
      <main className="w-full bg-[#FAFAFA] border-t border-gray-200">
        <div className="w-full max-w-[1440px] mx-auto px-8 md:px-14 pt-8 pb-20">
          {/* Interactive Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 pb-8">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative text-[12px] font-bold uppercase tracking-[0.12em] transition-colors duration-200 active:scale-95 cursor-pointer pb-2 ${
                    isActive
                      ? "text-[#003366]"
                      : "text-gray-400 hover:text-[#111111]"
                  }`}
                >
                  <span>{category}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeWorkCategory"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#003366] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Animated Filtered Project Wrapper */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* 1. Featured Full-Width Hero Project Card */}
              {featuredProject && (
                <div className="pb-12 border-b border-gray-200">
                  <Link
                    href={featuredProject.href}
                    onClick={(e) => handleProjectClick(e, featuredProject)}
                    data-cursor="view"
                    target={
                      !featuredProject.description &&
                      featuredProject.href.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      !featuredProject.description &&
                      featuredProject.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group block relative w-full h-[460px] sm:h-[560px] lg:h-[620px] overflow-hidden rounded-2xl bg-[#D8D7D3] border border-gray-200/80 active:scale-[0.995] transition-transform duration-200"
                  >
                    {/* Full-Bleed Cover Image */}
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.title}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />

                    {/* Subtle Bottom Vignette for Crisp White Text */}
                    <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

                    {/* Top-Right Hover Pill */}
                    <div className="absolute top-6 right-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111111]/80 backdrop-blur-md text-white text-[12px] font-medium tracking-wide opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span>{featuredProject.description ? "Preview" : "View"}</span>
                      <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </div>

                    {/* Bottom-Left Overlay Title, Subtitle, Year & Pill */}
                    <div className="absolute bottom-7 left-7 sm:bottom-10 sm:left-10 text-white z-10">
                      <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] uppercase leading-none">
                        {featuredProject.title}
                      </h2>
                      <p className="mt-2 text-sm sm:text-base text-white/85 font-normal">
                        {featuredProject.subtitle}
                      </p>
                      <div className="mt-3 flex items-center gap-3">
                        <span className="text-base sm:text-lg font-semibold text-white/95">
                          {featuredProject.year}
                        </span>
                        <span className="px-3 py-1 bg-white text-[#111111] text-[11px] font-bold uppercase tracking-wider rounded-sm">
                          {featuredProject.category}
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              )}

              {/* 2. Split Horizontal Rows */}
              {splitRowProjects.length > 0 && (
                <div className="divide-y divide-gray-200 border-b border-gray-200">
                  {splitRowProjects.map((project, idx) => {
                    const isExternal =
                      !project.description && project.href.startsWith("http");
                    return (
                      <ScrollReveal key={project.id} delay={idx * 0.08}>
                        <article className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch group">
                          {/* Left Column */}
                          <div className="lg:col-span-6 flex flex-col justify-between pr-0 lg:pr-8">
                            <div>
                              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] uppercase text-[#111111] group-hover:text-[#003366] transition-colors">
                                <Link
                                  href={project.href}
                                  onClick={(e) => handleProjectClick(e, project)}
                                  target={isExternal ? "_blank" : undefined}
                                  rel={
                                    isExternal
                                      ? "noopener noreferrer"
                                      : undefined
                                  }
                                  className="inline-flex items-center gap-2"
                                >
                                  <span>{project.title}</span>
                                  <ArrowUpRight className="w-6 h-6 text-[#003366] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                </Link>
                              </h2>
                              <p className="mt-1 text-sm text-gray-500">
                                {project.subtitle}
                              </p>
                              <p className="mt-2 text-lg font-medium text-gray-800">
                                {project.year}
                              </p>
                              <span className="mt-2.5 inline-block px-2.5 py-1 bg-gray-200/80 text-gray-700 text-[11px] font-semibold uppercase tracking-wider rounded-sm">
                                {project.category}
                              </span>
                            </div>

                            {/* Bottom Metadata Columns */}
                            <div className="mt-10 pt-4 flex items-center gap-12 text-xs">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                  INDUSTRY
                                </p>
                                <p className="mt-1 font-medium text-gray-700">
                                  {project.industry}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                  TYPE
                                </p>
                                <p className="mt-1 font-medium text-gray-700">
                                  {project.type}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Right Column: Clean Image Card */}
                          <div className="lg:col-span-6">
                            <Link
                              href={project.href}
                              onClick={(e) => handleProjectClick(e, project)}
                              data-cursor="view"
                              target={isExternal ? "_blank" : undefined}
                              rel={
                                isExternal ? "noopener noreferrer" : undefined
                              }
                              className="block relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#141619] active:scale-[0.99] transition-transform duration-200"
                            >
                              <img
                                src={project.image}
                                alt={project.title}
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                              />
                              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                              </div>
                            </Link>
                          </div>
                        </article>
                      </ScrollReveal>
                    );
                  })}
                </div>
              )}

              {/* 3. Bottom 2-Column Side-by-Side Grid */}
              {gridProjects.length > 0 && (
                <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                  {gridProjects.map((project, idx) => {
                    const isExternal =
                      !project.description && project.href.startsWith("http");
                    return (
                      <ScrollReveal key={project.id} delay={idx * 0.1}>
                        <article className="group flex flex-col">
                          <Link
                            href={project.href}
                            onClick={(e) => handleProjectClick(e, project)}
                            data-cursor="view"
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            className="block relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#141619] active:scale-[0.99] transition-transform duration-200"
                          >
                            <img
                              src={project.image}
                              alt={project.title}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                            <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                              <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                            </div>
                          </Link>

                          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                            <div>
                              <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] uppercase text-[#111111] group-hover:text-[#003366] transition-colors">
                                <Link
                                  href={project.href}
                                  onClick={(e) => handleProjectClick(e, project)}
                                  target={isExternal ? "_blank" : undefined}
                                  rel={
                                    isExternal
                                      ? "noopener noreferrer"
                                      : undefined
                                  }
                                  className="inline-flex items-center gap-1.5"
                                >
                                  <span>{project.title}</span>
                                  <ArrowUpRight className="w-5 h-5 text-[#003366] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                </Link>
                              </h3>
                              <p className="mt-1 text-base font-medium text-gray-800">
                                {project.year}
                              </p>
                              <span className="mt-2 inline-block px-2.5 py-1 bg-gray-200/80 text-gray-700 text-[11px] font-semibold uppercase tracking-wider rounded-sm">
                                {project.category}
                              </span>
                            </div>

                            <div className="flex items-center gap-8 text-xs">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                  INDUSTRY
                                </p>
                                <p className="mt-1 font-medium text-gray-700">
                                  {project.industry}
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                  TYPE
                                </p>
                                <p className="mt-1 font-medium text-gray-700">
                                  {project.type}
                                </p>
                              </div>
                            </div>
                          </div>
                        </article>
                      </ScrollReveal>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Editorial Footer ("LET'S TALK") */}
      <footer className="w-full bg-white border-t border-gray-200">
        <div className="w-full max-w-[1440px] mx-auto px-8 md:px-14 py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-3">
            OPEN FOR UI/UX &amp; FRONTEND ROLES
          </p>
          <Magnetic strength={0.14}>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-5 text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-[-0.04em] leading-none text-[#111111] hover:text-[#003366] active:scale-[0.98] transition-colors duration-200"
            >
              <span>LET&apos;S TALK</span>
              <span className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#003366] text-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 group-hover:scale-105">
                <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 stroke-[2.2]" />
              </span>
            </Link>
          </Magnetic>

          <p className="mt-10 text-[14px] text-gray-500">
            © 2026 Hiruni Ramesha. Matara, Sri Lanka.
          </p>
        </div>
      </footer>

      {/* Graphic Design Preview Lightbox Modal */}
      <AnimatePresence>
        {selectedModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedModalProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 cursor-default"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-gray-100">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-sm bg-[#003366]/10 text-[#003366] text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    {selectedModalProject.category} • {selectedModalProject.year}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111111]">
                    {selectedModalProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                    {selectedModalProject.type}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedModalProject(null)}
                  aria-label="Close Preview"
                  className="w-9 h-9 rounded-full bg-gray-100 hover:bg-[#003366] text-gray-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Image */}
              <div className="max-h-[60vh] overflow-auto bg-[#FAFAFA] flex items-center justify-center p-4 sm:p-6">
                <img
                  src={selectedModalProject.image}
                  alt={selectedModalProject.title}
                  className="w-full h-auto max-h-[54vh] object-contain rounded-xl shadow-sm"
                />
              </div>

              {/* Modal Description */}
              <div className="px-6 py-5 border-t border-gray-100 bg-white">
                <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                  {selectedModalProject.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}