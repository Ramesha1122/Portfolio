"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, X, Award } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  date: string;
  image: string;
  credentialUrl: string;
}

const timelineItems = [
  {
    category: "experience",
    period: "Aug 2025 — Feb 2026 · 6 mos",
    location: "Sri Lanka",
    logo: "/logos/coexin.png",
    fallback: "CB",
    title: "UI/UX & Social Media Designer",
    subtitle: "Coexin Brandcom · Internship",
    bullets: [
      "Designed intuitive web and mobile interfaces in Figma—from user research to interactive prototypes.",
      "Crafted cohesive brand identities and visual campaigns using Illustrator, Photoshop, and Canva.",
    ],
  },
  {
    category: "education",
    period: "2022 — Present",
    location: "Kelaniya, Sri Lanka",
    logo: "/logos/uok.png",
    fallback: "UoK",
    title: "Bachelor of Information and Communication Technology (Honours)",
    subtitle: "University of Kelaniya · Specialized in Software Engineering",
    bullets: [
      "Final-year research project: SLTB Parcel Delivery App Design & Development.",
    ],
  },
];

const skillGroups = [
  {
    num: "01",
    category: "Design",
    items: [
      "UI/UX Design",
      "Wireframing & Prototyping",
      "Brand Identity",
      "Interaction Design",
      "Graphic Design",
    ],
  },
  {
    num: "02",
    category: "Development",
    items: [
      "Frontend & Full-Stack Web",
      "Mobile App Development",
      "React / Next.js",
      "JavaScript",
      "HTML5 & CSS3",
      "Git & GitHub",
    ],
  },
  {
    num: "03",
    category: "Tools",
    items: [
      "Figma",
      "Framer",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Canva",
      "WordPress",
    ],
  },
];

const certifications: Certification[] = [
  {
    title: "Google UX Design Professional Certificate",
    issuer: "Google · Coursera",
    date: "Mar 16, 2026",
    image: "/certificates/google-ux.jpg",
    credentialUrl: "https://coursera.org/verify/professional-cert/1BY32QHTEYHK",
  },
  {
    title: "Complete Web & Mobile Designer: UI/UX, Figma, +more",
    issuer: "Udemy",
    date: "Mar 25, 2025",
    image: "/certificates/web-mobile-ux.jpg",
    credentialUrl: "https://ude.my/UC-3732b689-d2ff-4e17-af5a-d2b92a5347a8",
  },
  {
    title: "Mobile App Design in Figma: From Concept to Prototype",
    issuer: "Udemy",
    date: "May 27, 2025",
    image: "/certificates/mobile-figma.jpg",
    credentialUrl: "https://ude.my/UC-3bc0c545-a052-4a9a-8cbd-185df7922433",
  },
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
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function EntityLogo({
  src,
  alt,
  fallback,
}: {
  src: string;
  alt: string;
  fallback: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="w-12 h-12 rounded-xl border border-gray-200/90 bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#003366]/30">
      {!imgError ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className="w-8 h-8 object-contain"
        />
      ) : (
        <span className="text-xs font-bold tracking-tight text-[#003366]">
          {fallback}
        </span>
      )}
    </div>
  );
}

export default function AboutPage() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [certImgError, setCertImgError] = useState(false);

  const openCertificate = (cert: Certification) => {
    setCertImgError(false);
    setSelectedCert(cert);
  };

  const closeCertificate = () => {
    setSelectedCert(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedCert) {
        closeCertificate();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert]);

  return (
    <div className="min-h-screen bg-white text-[#111111] selection:bg-[#003366] selection:text-white flex flex-col justify-between">
      {/* Header */}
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
                className="hover:text-[#003366] active:scale-95 transition-all duration-200 inline-block"
              >
                Work
              </Link>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Link
                href="/about"
                className="text-[#003366] font-semibold relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-[#003366] after:rounded-full inline-block"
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

      {/* Main Content */}
      <main className="w-full max-w-[1440px] mx-auto px-8 md:px-14 py-14 md:py-24">
        {/* Sweet & Short Hero Intro */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-end pb-20">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 mb-3"
            >
              <span className="w-2 h-2 rounded-full bg-[#003366] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#003366]">
                ABOUT ME
              </span>
            </motion.div>

            <h1 className="text-5xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.04em] leading-none text-[#111111]">
              <MaskedLine delay={0.1}>Hiruni</MaskedLine>
              <MaskedLine delay={0.2}>
                <span className="text-[#003366]">Ramesha.</span>
              </MaskedLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-[15px] text-gray-400"
            >
              Matara, Sri Lanka · Open to work
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-[22px] sm:text-[26px] font-medium leading-[1.45] tracking-[-0.015em] text-[#111111]">
              I’m a{" "}
              <span className="text-[#003366]">
                Google-certified UI/UX Designer &amp; Full-Stack Developer
              </span>{" "}
              crafting thoughtful, human-centered web and mobile experiences.
            </p>
            <p className="text-[16px] sm:text-[17px] leading-[1.75] text-gray-500">
              From Figma prototypes and brand identities to clean frontend code,
              I turn ideas into refined, functional digital products.
            </p>
          </motion.div>
        </section>

        {/* Experience & Education Timeline */}
        <section className="divide-y divide-gray-200/70 border-t border-b border-gray-200/70">
          {timelineItems.map((item, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="group py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start transition-colors duration-300">
                {/* Left Column */}
                <div className="md:col-span-4 space-y-1.5">
                  <p className="text-[15px] font-medium text-[#111111] group-hover:text-[#003366] transition-colors duration-300">
                    {item.category}
                  </p>
                  <p className="text-[14px] text-gray-400">{item.period}</p>
                  <p className="text-[14px] text-gray-400">{item.location}</p>
                </div>

                {/* Right Column */}
                <div className="md:col-span-8">
                  <div className="flex items-center gap-4">
                    <EntityLogo
                      src={item.logo}
                      alt={item.subtitle}
                      fallback={item.fallback}
                    />
                    <div>
                      <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.02em] text-[#111111]">
                        {item.title}
                      </h2>
                      <p className="text-[15px] text-gray-500 mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 text-[15px] leading-[1.7] text-gray-500">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <span className="text-gray-400 select-none">–</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </section>

        {/* Skills Section */}
        <section className="py-14 md:py-20 border-b border-gray-200/70 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <ScrollReveal className="md:col-span-4 space-y-1.5">
            <p className="text-[15px] font-medium text-[#111111]">skills</p>
            <p className="text-[14px] text-gray-400">
              Design, Code &amp; Tools
            </p>
          </ScrollReveal>

          <div className="md:col-span-8 divide-y divide-gray-200/70">
            {skillGroups.map((group, gIdx) => (
              <ScrollReveal
                key={gIdx}
                delay={gIdx * 0.08}
                className="py-8 first:pt-0 last:pb-0 space-y-4"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-bold tracking-[0.16em] text-[#003366]">
                    {group.num}
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-[#111111]">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill, sIdx) => (
                    <motion.span
                      key={sIdx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.4,
                        delay: sIdx * 0.035,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -3, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className="px-4 py-2 rounded-full text-[14px] font-medium text-[#111111] bg-white border border-gray-200 hover:border-[#003366] hover:text-[#003366] hover:shadow-xs transition-colors duration-200 select-none cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Certifications Section — Spacious Cards/Rows with VIEW Custom Cursor */}
        <section className="pt-14 md:pt-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <ScrollReveal className="md:col-span-4 space-y-1.5">
            <p className="text-[15px] font-medium text-[#111111]">
              certifications
            </p>
            <p className="text-[14px] text-gray-400">Credentials</p>
          </ScrollReveal>

          <div className="md:col-span-8 flex flex-col gap-3.5">
            {certifications.map((cert, cIdx) => (
              <ScrollReveal key={cIdx} delay={cIdx * 0.08}>
                <button
                  type="button"
                  data-cursor="view"
                  onClick={() => openCertificate(cert)}
                  aria-label={`View ${cert.title}`}
                  className="w-full text-left px-5 py-5 rounded-xl border border-gray-200/80 bg-[#FAFAFA]/60 hover:bg-white hover:border-[#003366]/40 hover:shadow-[0_8px_24px_rgba(0,51,102,0.05)] group flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer active:scale-[0.99] transition-all duration-200"
                >
                  <div className="space-y-1">
                    <p className="text-[15.5px] font-semibold text-[#111111] group-hover:text-[#003366] transition-colors duration-200">
                      {cert.title}
                    </p>
                    <p className="text-[13px] text-gray-400">
                      Issued {cert.date}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="px-3 py-1 rounded-full bg-white border border-gray-200/90 text-[12.5px] font-medium text-gray-600 group-hover:border-[#003366]/30 group-hover:text-[#003366] transition-colors duration-200">
                      {cert.issuer}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-[#003366] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-[1440px] mx-auto px-8 md:px-14 py-8 border-t border-gray-100 flex items-center justify-between text-[14px] text-gray-400">
        <p>© 2026 Hiruni Ramesha</p>
        <Magnetic strength={0.25}>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1 font-medium text-gray-600 hover:text-[#003366] active:scale-95 transition-all duration-200"
          >
            <span>Contact</span>
            <span className="inline-block group-hover:translate-x-1 transition-transform duration-200">
              →
            </span>
          </Link>
        </Magnetic>
      </footer>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            key="cert-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeCertificate}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              key="cert-modal"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-2xl border border-gray-100 shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="px-6 py-5 border-b border-gray-100 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#003366]">
                    VERIFIED CREDENTIAL
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#111111]">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {selectedCert.issuer} · {selectedCert.date}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeCertificate}
                  aria-label="Close modal"
                  className="p-2 rounded-full text-gray-400 hover:text-[#111111] hover:bg-gray-100 active:scale-90 transition-all duration-150 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Certificate Image Area */}
              <div className="p-6 bg-[#F9FAFB] flex items-center justify-center min-h-[260px]">
                {!certImgError ? (
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    onError={() => setCertImgError(true)}
                    className="max-h-[420px] w-auto rounded-lg border border-gray-200/80 shadow-xs object-contain"
                  />
                ) : (
                  <div className="text-center py-10 px-6 space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center mx-auto text-[#003366]">
                      <Award className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-semibold text-[#111111]">
                      {selectedCert.title}
                    </p>
                    <p className="text-xs text-gray-400 max-w-sm mx-auto">
                      Issued by {selectedCert.issuer} ({selectedCert.date}). Save
                      the image at{" "}
                      <code className="text-[#003366]">
                        public{selectedCert.image}
                      </code>{" "}
                      to preview it here.
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 bg-white border-t border-gray-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={closeCertificate}
                  className="text-sm font-medium text-gray-500 hover:text-[#111111] active:scale-95 transition-all duration-150 cursor-pointer"
                >
                  Close
                </button>

                <Magnetic strength={0.2}>
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#003366] text-white text-xs font-semibold hover:opacity-90 active:scale-95 transition-all duration-150"
                  >
                    <span>Verify Official Credential</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
                  </a>
                </Magnetic>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}