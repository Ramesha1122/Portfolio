"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import RaysySunCompanion from "../../components/RaysySunCompanion";

const COPY_PROMPTS = [
  "What projects has Hiruni built?",
  "Tell me about FailHub",
  "Tell me about SLTB & Cashewly",
  "How to hire her?",
];

const VARIANTS = [
  { label: "Idle", state: "calm" },
  { label: "Blink", state: "blink" },
  { label: "Thinking", state: "thinking" },
  { label: "Hovered", state: "hover" },
] as const;

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function HeroRaysyStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 170);
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const el = stageRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      const nx = Math.max(-1, Math.min(1, dx / (rect.width * 0.5)));
      const ny = Math.max(-1, Math.min(1, dy / (rect.height * 0.5)));

      setPupil({ x: nx * 9, y: ny * 7 });
      setTilt({ x: -ny * 6, y: nx * 7 });
    };

    const handleMouseLeave = () => {
      setPupil({ x: 0, y: 0 });
      setTilt({ x: 0, y: 0 });
      setIsHovering(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="mt-12 sm:mt-16">
      <div
        ref={stageRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="relative min-h-[420px] sm:min-h-[540px] w-full rounded-[2rem] bg-[#FFFDF7] border border-amber-200/50 shadow-[0_18px_50px_rgba(0,51,102,0.05)] flex flex-col items-center justify-center px-6 py-16 sm:py-24 select-none overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(251,191,36,0.16),transparent_62%)]"
        />

        <motion.div
          animate={{
            rotateX: tilt.x,
            rotateY: tilt.y,
            scale: isHovering ? 1.04 : 1,
          }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          style={{ transformPerspective: 900 }}
          className="relative z-10 w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 240 240"
            fill="none"
            className="w-full h-full overflow-hidden rounded-full"
            aria-label="Interactive RAYSY sun companion"
          >
            {/* Outer soft halo */}
            <circle cx="120" cy="120" r="106" fill="#FEF3C7" opacity="0.55" />

            {/* Rotating rays locked to exact center */}
            <motion.g
              style={{
                transformBox: "view-box",
                transformOrigin: "120px 120px",
              }}
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                ease: "linear",
                duration: isHovering ? 12 : 24,
              }}
            >
              {RAY_ANGLES.map((angle) => (
                <line
                  key={angle}
                  x1="120"
                  y1="18"
                  x2="120"
                  y2="40"
                  stroke="#F59E0B"
                  strokeWidth="9"
                  strokeLinecap="round"
                  transform={`rotate(${angle} 120 120)`}
                />
              ))}
            </motion.g>

            {/* Sun core */}
            <circle
              cx="120"
              cy="120"
              r="58"
              fill="#FBBF24"
              stroke="#003366"
              strokeWidth="6.5"
            />

            {/* Highlight */}
            <path
              d="M89 91C97 82 108 77 120 77"
              stroke="#FEF9C3"
              strokeWidth="6.5"
              strokeLinecap="round"
            />

            {/* Cheeks */}
            <ellipse
              cx="86"
              cy="129"
              rx="9"
              ry="5.5"
              fill="#FB923C"
              opacity="0.65"
            />
            <ellipse
              cx="154"
              cy="129"
              rx="9"
              ry="5.5"
              fill="#FB923C"
              opacity="0.65"
            />

            {/* Eyes tracking cursor */}
            <motion.g
              animate={{ x: pupil.x, y: pupil.y }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
            >
              {isBlinking ? (
                <>
                  <path
                    d="M92 115C96.5 109.5 103.5 109.5 108 115"
                    stroke="#003366"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M132 115C136.5 109.5 143.5 109.5 148 115"
                    stroke="#003366"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <circle cx="100" cy="114" r="8.5" fill="#003366" />
                  <circle cx="103" cy="110.8" r="2.8" fill="#FFFFFF" />
                  <circle cx="140" cy="114" r="8.5" fill="#003366" />
                  <circle cx="143" cy="110.8" r="2.8" fill="#FFFFFF" />
                </>
              )}
            </motion.g>

            {/* Smile */}
            <path
              d="M104 134C111.5 144 128.5 144 136 134"
              stroke="#003366"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        <p className="relative z-10 mt-8 text-xs tracking-wide text-gray-500">
          Move your cursor around to watch RAYSY follow
        </p>
      </div>

      <p className="mt-4 pl-3.5 border-l-2 border-[#003366] text-xs sm:text-sm text-gray-500">
        Interactive sun companion stage with cursor tracking, blink states, and
        centered rotating rays.
      </p>
    </div>
  );
}

function MediaFigure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="rounded-3xl overflow-hidden border border-gray-200/90 bg-white shadow-[0_10px_30px_rgba(0,51,102,0.05)]">
      <div className="w-full bg-[#FFFBEB] flex items-center justify-center">
        {failed ? (
          <div className="w-full py-16 px-6 text-center text-xs text-gray-500">
            Add <code className="text-[#003366]">{src}</code> to preview this
            capture.
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="w-full h-auto object-cover"
          />
        )}
      </div>
      <figcaption className="px-5 py-3.5 text-xs text-gray-500 border-t border-gray-100">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function RaysyStoryPage() {
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);
  const [activeVariant, setActiveVariant] =
    useState<(typeof VARIANTS)[number]["state"]>("calm");

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPrompt(text);
      setTimeout(() => setCopiedPrompt(null), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <main className="min-h-screen bg-[#FAFAFA] text-[#111111] selection:bg-amber-200/70">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-14 sm:py-24">
        {/* Top Breadcrumb */}
        <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-gray-500">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-[#003366] font-medium hover:opacity-75 transition-opacity"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All projects
          </Link>
          <span>Exploration</span>
        </div>

        {/* Hero */}
        <header className="mt-12 sm:mt-16 pb-16 sm:pb-20 border-b border-gray-200/80">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-600">
            <Sparkles className="w-3.5 h-3.5" />
            Exploration
          </p>
          <h1 className="mt-4 text-4xl sm:text-6xl font-bold tracking-tight text-[#003366]">
            The story of RAYSY
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-2xl">
            An exploration in playful AI companion.
          </p>

          <HeroRaysyStage />
        </header>

        {/* Story Sections */}
        <article className="mt-20 sm:mt-24 space-y-24 sm:space-y-28 max-w-3xl mx-auto">
          {/* The find */}
          <section className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
              The find
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#003366]">
              It started with a word in Sinhala
            </h2>
            <p className="text-[16px] leading-[1.9] text-gray-700">
              In Sinhala, &ldquo;Hiru&rdquo; (from Hiruni) means the Sun. Most
              portfolios try to sound louder as you scroll down, so I wanted to
              try the opposite: a quiet, warm character already hiding inside my
              own name.
            </p>
            <p className="text-[16px] leading-[1.9] text-gray-700">
              Late nights and early mornings in Matara, between Figma frames,
              Next.js builds, and hot tea, always felt a little less lonely with
              a tiny pocket sun watching from the corner.
            </p>
          </section>

          {/* The sketch */}
          <section className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
              The sketch
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#003366]">
              Rays, eyes, and one small face
            </h2>
            <p className="text-[16px] leading-[1.9] text-gray-700">
              The whole design move was keeping the sun readable with as few
              moving parts as possible: eight rotating rays, a warm navy-stroked
              core, rosy cheeks, and expressive eyes.
            </p>
            <p className="text-[16px] leading-[1.9] text-gray-700">
              The notebook variations were all about restraint: RAYSY idle,
              RAYSY blinking, RAYSY squinting one eye while thinking, and RAYSY
              compressed into a round send control inside the chat drawer.
            </p>

            {/* Interactive State Playground */}
            <div className="mt-8 p-7 sm:p-9 rounded-3xl bg-white border border-gray-200/90 shadow-[0_10px_30px_rgba(0,51,102,0.05)]">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#003366]">
                  Component states
                </span>
                <div className="flex flex-wrap gap-2">
                  {VARIANTS.map((v) => (
                    <button
                      key={v.state}
                      type="button"
                      onClick={() => setActiveVariant(v.state)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        activeVariant === v.state
                          ? "bg-[#003366] text-white"
                          : "bg-[#F8FAFC] text-gray-600 border border-gray-200 hover:border-[#003366]"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-8">
                <motion.div
                  animate={{
                    scale: activeVariant === "hover" ? 1.1 : 1,
                    y: activeVariant === "hover" ? -3 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                  className="w-24 h-24 rounded-full bg-[#FFFBEB] border border-amber-300/60 flex items-center justify-center shrink-0"
                >
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="32"
                      cy="32"
                      r="16.5"
                      fill="#FBBF24"
                      stroke="#003366"
                      strokeWidth="2.3"
                    />
                    {activeVariant === "blink" || activeVariant === "thinking" ? (
                      <path
                        d="M24.2 30.5C25.3 29.1 27.3 29.1 28.4 30.5"
                        stroke="#003366"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    ) : (
                      <>
                        <circle cx="26.3" cy="30" r="2.3" fill="#003366" />
                        <circle cx="27.1" cy="29.1" r="0.75" fill="#FFFFFF" />
                      </>
                    )}
                    {activeVariant === "blink" ? (
                      <path
                        d="M35.6 30.5C36.7 29.1 38.7 29.1 39.8 30.5"
                        stroke="#003366"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    ) : (
                      <>
                        <circle cx="37.7" cy="30" r="2.3" fill="#003366" />
                        <circle cx="38.5" cy="29.1" r="0.75" fill="#FFFFFF" />
                      </>
                    )}
                    {activeVariant === "thinking" ? (
                      <circle cx="32" cy="36.8" r="1.7" fill="#003366" />
                    ) : (
                      <path
                        d="M29 35.2C30.3 37.1 33.7 37.1 35 35.2"
                        stroke="#003366"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                    )}
                  </svg>
                </motion.div>

                <div className="text-sm leading-relaxed text-gray-600 space-y-2 text-center sm:text-left">
                  <p className="font-semibold text-[#003366]">
                    Hey! I&apos;m RAYSY
                  </p>
                  <p>
                    I know Hiruni&apos;s work, including SLTB Parcel System,
                    Cashewly, FailHub, SkyNova Drone, and her graphic design
                    pieces. Ask me anything!
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* The build */}
          <section className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
              The build
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#003366]">
              Animations, eyes, and a little personality
            </h2>
            <p className="text-[16px] leading-[1.9] text-gray-700">
              In code, RAYSY lives inside a single React component
              (RaysySunCompanion.tsx) powered by Framer Motion so the same
              character appears across pages:
            </p>
            <ul className="list-disc pl-5 space-y-3 text-[15.5px] leading-relaxed text-gray-700">
              <li>
                <strong>Eye-up scroll:</strong> Glances upward when you scroll
                past.
              </li>
              <li>
                <strong>Eye tracking:</strong> Follows cursor movement and
                scroll direction.
              </li>
              <li>
                <strong>Idle blink &amp; thinking:</strong> Periodic blinks plus
                faster ray rotation while replying.
              </li>
            </ul>

            <p className="text-[16px] leading-[1.9] text-gray-700">
              The send button reuses the same sun face compressed into a compact
              control. Behind it sits a focused knowledge base covering SLTB
              Parcel System, Cashewly, FailHub (with its Behance case study),
              SkyNova Drone, and graphic design work.
            </p>

            {/* Quick Copy Prompts */}
            <div className="pt-3 flex flex-wrap gap-2.5" aria-live="polite">
              {COPY_PROMPTS.map((prompt) => {
                const isCopied = copiedPrompt === prompt;
                return (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleCopy(prompt)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-white text-[#003366] border border-gray-200 hover:border-[#003366] transition-colors cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-gray-400" />
                        {prompt}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* The live thing */}
          <section className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
              The live thing
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#003366]">
              She&apos;s right there
            </h2>
            <p className="text-[16px] leading-[1.9] text-gray-700">
              That is RAYSY in the bottom-right corner of the portfolio. Open the
              chat, paste one of the prompts above, and see how she answers.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <MediaFigure
                src="/projects/raysy-chat-open.png"
                alt="RAYSY chat drawer opened on the portfolio"
                caption="Chat drawer with quick prompts"
              />
              <MediaFigure
                src="/projects/raysy-response.png"
                alt="RAYSY answering about SLTB Parcel System and Cashewly"
                caption="Sample response covering projects & case studies"
              />
            </div>
          </section>

          {/* Reflection */}
          <section className="space-y-5 pt-12 border-t border-gray-200/80">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
              Reflection
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#003366]">
              What I learned from a pocket sunbeam
            </h2>
            <p className="text-[16px] leading-[1.9] text-gray-700">
              The thing I underestimated was how much warmth a small,
              non-salesy companion adds to a portfolio. RAYSY doesn&apos;t push a
              CTA, she just exists, and somehow that makes the site feel less
              like a pitch and more like a place.
            </p>
            <p className="text-[16px] leading-[1.9] text-gray-700">
              The other lesson was how cheap the best wins can be. A single
              word, a few lines of SVG, and a bit of motion can turn a static
              case-study index into something people remember.
            </p>
          </section>
        </article>

        {/* Footer Navigation */}
        <footer className="mt-24 sm:mt-28 pt-10 border-t border-gray-200/80 flex items-center justify-between">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#003366] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all projects
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#003366] hover:underline"
          >
            Get in touch
            <ArrowRight className="w-4 h-4" />
          </Link>
        </footer>
      </div>

      {/* Live Floating RAYSY */}
      <RaysySunCompanion />
    </main>
  );
}