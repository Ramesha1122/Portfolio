"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  ArrowRight,
  Code2,
  Sparkles,
} from "lucide-react";

const SKILLS_TICKER = [
  "01. UI/UX Design",
  "02. Graphic & Brand Identity",
  "03. Frontend Web Engineering",
  "04. Mobile App Development",
  "05. Design Systems & Prototyping",
];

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

export default function HomePage() {
  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#F7FAFC] text-[#111111] selection:bg-[#003366] selection:text-white flex flex-col justify-between overflow-x-hidden">
      {/* Top Navbar + Hero Wrapper */}
      <div className="flex-1 min-h-0 flex flex-col justify-between">
        {/* Header Matching Work Page Spacing & Alignment */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[1440px] mx-auto px-8 md:px-14 shrink-0"
        >
          {/* Top Social + Location Bar */}
          <div className="border-b border-gray-200/70 py-3.5 flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-6 text-gray-400">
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

            <div className="flex items-center gap-2 text-[12px] text-gray-600 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#15803D] animate-pulse" />
              <span>Matara, Sri Lanka</span>
            </div>
          </div>

          {/* Main Navigation */}
          <div className="py-4 sm:py-5 flex items-center justify-between">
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
                  className="hover:text-[#003366] active:scale-95 transition-all duration-200 inline-block"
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
        </motion.header>

        {/* Balanced Hero Split Section — Left Centered Vertically, Right Flush Bottom */}
        <section className="w-full max-w-[1440px] mx-auto px-8 md:px-14 pt-2 pb-0 flex-1 min-h-0 flex items-stretch">
          <div className="w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column — Vertically Centered / Positioned Higher */}
            <div className="lg:col-span-6 flex flex-col justify-center pb-10 lg:pb-12">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200/90 shadow-xs text-[11px] tracking-wide mb-6"
                >
                  <span className="font-bold uppercase tracking-[0.14em] text-[#003366]">
                    DESIGN ENGINEER
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-500">
                    UI/UX, Visual &amp; Web / Mobile
                  </span>
                </motion.div>

                <h1 className="text-5xl sm:text-6xl xl:text-[72px] font-bold tracking-[-0.04em] leading-[1.03] text-[#111111]">
                  <MaskedLine delay={0.14}>
                    Solving <span className="text-[#003366]">Real</span>
                  </MaskedLine>
                  <MaskedLine delay={0.22}>Problems From</MaskedLine>
                  <MaskedLine delay={0.3}>
                    <span className="text-[#003366]">Design</span> To{" "}
                    <span className="text-[#003366]">Code</span>.
                  </MaskedLine>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-6 text-[15px] sm:text-[16px] leading-[1.68] text-gray-500 max-w-[460px]"
                >
                  Crafting intuitive UI/UX &amp; visual brand experiences, and
                  building responsive web and mobile applications from concept to
                  launch.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.46,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <Magnetic strength={0.18}>
                    <Link
                      href="/work"
                      className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#003366] text-white text-[14px] font-medium hover:bg-[#002244] active:scale-[0.98] transition-all shadow-sm"
                    >
                      <span>Explore My Work</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </Magnetic>

                  <Magnetic strength={0.18}>
                    <a
                      href="/resume.pdf"
                      download="Hiruni-Ramesha-CV.pdf"
                      className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#111111] border border-gray-200 text-[14px] font-medium hover:border-[#003366] hover:text-[#003366] active:scale-[0.98] transition-all"
                    >
                      <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                      <span>Download Resume</span>
                    </a>
                  </Magnetic>
                </motion.div>
              </div>
            </div>

            {/* Right Column: Large Cutout Portrait Seated Flush on Bottom Strip */}
            <div className="lg:col-span-6 h-full relative flex justify-center lg:justify-end items-end">
              {/* Top Floating Badge */}
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  y: [0, -6, 0],
                  scale: 1,
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.42 },
                  scale: { duration: 0.6, delay: 0.42 },
                  y: {
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.8,
                  },
                }}
                className="hidden sm:flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur border border-gray-200/80 shadow-[0_10px_28px_rgba(0,51,102,0.08)] absolute top-4 left-2 lg:left-4 z-20"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#003366] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[12px] font-bold text-[#111111] leading-tight">
                    UI/UX &amp; Visual Design
                  </p>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Figma • Brand &amp; Graphic
                  </p>
                </div>
              </motion.div>

              {/* Cutout Portrait Image (Tall & Flush to Bottom Strip, Zero Overflow) */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.85,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative w-full max-w-[580px] flex items-end justify-center leading-none"
              >
                <img
                  src="/hiruni-cutout.png"
                  alt="Hiruni Ramesha"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="block w-full h-auto max-h-[560px] lg:max-h-[calc(100vh-145px)] object-contain object-bottom select-none"
                />

                {/* Bottom Floating Badge (Mobile & Dev nudged slightly up) */}
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{
                    opacity: 1,
                    y: [0, 5, 0],
                    scale: 1,
                  }}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.52 },
                    scale: { duration: 0.6, delay: 0.52 },
                    y: {
                      duration: 4.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1.0,
                    },
                  }}
                  className="hidden sm:flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur border border-gray-200/80 shadow-[0_10px_28px_rgba(0,51,102,0.08)] absolute bottom-12 lg:bottom-14 right-2 lg:right-4 z-20"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#003366] text-white flex items-center justify-center shrink-0">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[12px] font-bold text-[#111111] leading-tight">
                      Mobile &amp; Dev
                    </p>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      React • Next.js • Mobile Apps
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Continuous Capabilities Ticker Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-white border-t border-gray-200/80 relative z-20 shrink-0"
      >
        <div className="w-full max-w-[1440px] mx-auto px-8 md:px-14 py-4 flex items-center justify-between gap-6 text-[12px] text-gray-500">
          <div className="flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                repeat: Infinity,
                duration: 28,
                ease: "linear",
              }}
              className="flex items-center gap-6 w-max whitespace-nowrap"
            >
              {[...SKILLS_TICKER, ...SKILLS_TICKER].map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="inline-flex items-center gap-6"
                >
                  <span className="hover:text-[#003366] transition-colors">
                    {item}
                  </span>
                  <span className="text-gray-300">✦</span>
                </span>
              ))}
            </motion.div>
          </div>

          <Link
            href="/work"
            className="shrink-0 group inline-flex items-center gap-1.5 font-semibold text-[#111111] hover:text-[#003366] transition-colors"
          >
            <span>Selected Case Studies</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}