"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  ArrowUpRight,
  Volume2,
  VolumeX,
  Image as ImageIcon,
  Maximize2,
  X,
} from "lucide-react";

interface StoryStep {
  id: string;
  badge: string;
  title: string;
  side: "left" | "right";
  mood: "happy" | "thinking" | "curious" | "excited";
  mascotLine: string;
}

const STORY_STEPS: StoryStep[] = [
  {
    id: "overview",
    badge: "01 — INTRODUCTION",
    title: "3 Days. Full Process.",
    side: "right",
    mood: "happy",
    mascotLine:
      "Hi! I’m Pixie. People love posting wins online, right? Hiruni designed FailHub in 3 days so professionals can safely share mistakes and grow!",
  },
  {
    id: "problem",
    badge: "02 — THE PROBLEM",
    title: "A Psychological Safety Gap",
    side: "left",
    mood: "thinking",
    mascotLine:
      "Hmm... why do people hide failures? Fear of judgment, zero safe spaces, and generic 'keep going' comments never solve real career blockers.",
  },
  {
    id: "research",
    badge: "03 — RESEARCH & INSIGHTS",
    title: "Listening Before Designing",
    side: "right",
    mood: "curious",
    mascotLine:
      "I flew over to check the research! 1-on-1 interviews uncovered 4 core fears: judgment, exposure, generic advice, and feeling totally alone.",
  },
  {
    id: "personas",
    badge: "04 — PERSONAS",
    title: "Alex & Sarah",
    side: "left",
    mood: "happy",
    mascotLine:
      "Meet the two hearts of FailHub: Alex, a 22-year-old student scared of rookie mistakes, and Sarah, a senior leader ready to mentor openly.",
  },
  {
    id: "process",
    badge: "05 — PROCESS & IA",
    title: "Wireframes & Flow First",
    side: "right",
    mood: "curious",
    mascotLine:
      "Every screen was mapped before visuals! Separating 'Add Failure' (active blockers) from 'Add Experience' (past lessons) keeps things super clear.",
  },
  {
    id: "shipped",
    badge: "06 — SOLUTION & LAWS",
    title: "What Shipped",
    side: "left",
    mood: "excited",
    mascotLine:
      "Woohoo! Click any screen to enlarge it! Check out the design tokens, full 13-screen flow, and UX laws that shaped FailHub!",
  },
  {
    id: "prototype",
    badge: "07 — PROTOTYPE & TAKEAWAYS",
    title: "Try the Full Flow",
    side: "right",
    mood: "excited",
    mascotLine:
      "Your turn! Test the live Figma prototype right here, answer the quick usability check, and see Hiruni’s biggest design takeaways!",
  },
];

const HERO_GALLERY = [
  {
    id: "without-login",
    label: "Public Feed",
    src: "/images/failhub/without-login.jpg",
    caption:
      "Public landing feed letting visitors preview real failure stories and mentors before creating an account.",
  },
  {
    id: "home",
    label: "Home Feed",
    src: "/images/failhub/home-feed.jpg",
    caption:
      "Logged-in community feed with quick posting, activity updates, and mentor discovery.",
  },
  {
    id: "mentors",
    label: "Mentors Directory",
    src: "/images/failhub/mentors.jpg",
    caption:
      "Trust-first mentor directory highlighting mentors' own past failure quotes and helped counts.",
  },
  {
    id: "booking",
    label: "Mentor Booking",
    src: "/images/failhub/book-meeting.jpg",
    caption:
      "Calendar and time-slot booking flow where users can ask for guidance safely.",
  },
];

const PERSONAS = [
  {
    id: "alex",
    tag: "Persona 01 • The Aspiring Professional",
    name: "Alex — 22, Business Administration Undergraduate",
    image: "/images/failhub/persona-alex.png",
    caption:
      "Alex wants honest real-world examples of workplace setbacks and practical guidance from experienced mentors.",
  },
  {
    id: "sarah",
    tag: "Persona 02 • The Experienced Mentor",
    name: "Sarah — 45, Senior Marketing Manager",
    image: "/images/failhub/persona-sarah.png",
    caption:
      "Sarah brings 20+ years of leadership experience and wants a stigma-free space to help younger professionals grow.",
  },
];

const STYLE_GUIDE = {
  colors: [
    {
      name: "Primary Accent",
      hex: "#F97316",
      usage: "CTAs & Safety Highlights",
    },
    {
      name: "Primary Ink",
      hex: "#000000",
      usage: "Headings & Body Copy",
    },
    {
      name: "Muted Slate",
      hex: "#6B7280",
      usage: "Metadata & Captions",
    },
    {
      name: "Surface White",
      hex: "#FFFFFF",
      usage: "Cards & Clean Canvas",
      border: true,
    },
  ],
  typography: [
    {
      font: "Manrope",
      role: "Display & Headings",
      sampleClass: "font-sans tracking-tight font-bold",
      weights: "SemiBold 600 • Bold 700",
    },
    {
      font: "Poppins",
      role: "Body & UI Controls",
      sampleClass: "font-sans font-semibold",
      weights: "Regular 400 • Medium 500 • SemiBold 600",
    },
  ],
};

const FINAL_SCREENS = [
  {
    title: "01 — Public Feed (Without Login)",
    src: "/images/failhub/without-login.jpg",
    desc: "Entry view letting new visitors explore failure stories, lessons, and mentors before signing up.",
  },
  {
    title: "02 — Log In",
    src: "/images/failhub/login.jpg",
    desc: "Simple, welcoming sign-in screen with email, Google, and Facebook options.",
  },
  {
    title: "03 — Create Account (Real vs. Anonymous)",
    src: "/images/failhub/signup.jpg",
    desc: "Identity-first onboarding letting users choose a Real Profile or an Anonymous Alias (Quiet Finch #412).",
  },
  {
    title: "04 — Home Feed (Logged In)",
    src: "/images/failhub/home-feed.jpg",
    desc: "Central community hub with post creation, Activity updates, and quick Mentor booking.",
  },
  {
    title: "05 — Create Post: Add Failure",
    src: "/images/failhub/add-failure.jpg",
    desc: "Red-accented 'Where I'm Stuck?' flow with guided prompts and an anonymous posting toggle.",
  },
  {
    title: "06 — Create Post: Add Experience",
    src: "/images/failhub/add-experience.jpg",
    desc: "Green-accented 'Lessons Learned?' reflection flow for sharing past setbacks safely.",
  },
  {
    title: "07 — Mentors & Community Leaders",
    src: "/images/failhub/mentors.jpg",
    desc: "Category filters, mentor past-failure quotes, helped counts, and direct 'Ask for Guidance' buttons.",
  },
  {
    title: "08 — Mentor Profile: Overview",
    src: "/images/failhub/mentor-overview.jpg",
    desc: "Highlights the mentor's biggest failure, key lessons, session format, and upcoming availability.",
  },
  {
    title: "09 — Mentor Profile: Failures & Lessons",
    src: "/images/failhub/mentor-posts.jpg",
    desc: "Dedicated tab showcasing the mentor's own 'Where I'm Stuck' and 'Lessons' posts.",
  },
  {
    title: "10 — Mentor Profile: Reviews",
    src: "/images/failhub/mentor-reviews.jpg",
    desc: "Peer and mentee feedback including anonymous reflections confirming a safe experience.",
  },
  {
    title: "11 — Book Meeting & Availability",
    src: "/images/failhub/book-meeting.jpg",
    desc: "Interactive calendar highlighting open dates, time slot pills, and a 'Where I'm Stuck?' prompt.",
  },
  {
    title: "12 — Guidance Request Sent",
    src: "/images/failhub/guidance-sent.jpg",
    desc: "Clear confirmation modal displaying the requested session date and time.",
  },
  {
    title: "13 — Messages / Chat",
    src: "/images/failhub/messages.jpg",
    desc: "Clean 1-on-1 messaging interface for safe, direct follow-ups with mentors.",
  },
];

const UX_LAWS = [
  {
    law: "Hick's Law",
    principle: "More choices, longer decisions.",
    detail:
      "Split post creation into two clear modes — 'Add Failure' for active blockers and 'Add Experience' for past lessons — with guided prompts so users never face a blank page.",
  },
  {
    law: "Fitts's Law",
    principle: "Targets closer and larger are faster to reach.",
    detail:
      "Placed 'Ask for Guidance' and quick mentor discovery directly alongside feed stories so help is always within one click.",
  },
  {
    law: "Peak-End Rule",
    principle: "People judge experiences by the most intense and final moments.",
    detail:
      "Designed explicit privacy controls ('Anonymous' vs 'Mentors Only') right before publishing so users end the posting flow feeling protected.",
  },
];

const USABILITY_QUESTIONS = [
  {
    question:
      "Were you able to share a failure story anonymously without getting lost?",
    options: [
      "First try, no issues",
      "Took a second to figure out",
      "Got confused midway",
      "Couldn't complete it",
    ],
  },
  {
    question:
      "How clear was the difference between 'Add Failure' and 'Add Experience'?",
    options: [
      "Crystal clear immediately",
      "Clear after reading prompts",
      "Slightly overlapping",
      "Needs clearer labels",
    ],
  },
  {
    question:
      "Did seeing mentors' past failure quotes make you feel more comfortable asking for guidance?",
    options: [
      "Yes, definitely builds trust",
      "Somewhat helpful",
      "Neutral",
      "Prefer credentials first",
    ],
  },
];

interface ZoomedAsset {
  src: string;
  alt: string;
  caption?: string;
}

/** Clean Photo/UI Frame with Click-to-Enlarge Lightbox, Full-Height Support & Automatic Fallback */
function CaseStudyAsset({
  src,
  alt,
  aspectClass = "",
  placeholderLabel,
  caption,
  fitMode = "auto",
  onZoom,
}: {
  src: string;
  alt: string;
  aspectClass?: string;
  placeholderLabel?: string;
  caption?: string;
  fitMode?: "auto" | "cover" | "contain";
  onZoom?: (asset: ZoomedAsset) => void;
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const isAuto = fitMode === "auto";

  return (
    <div
      onClick={() => {
        if (!hasError && onZoom) {
          onZoom({ src, alt, caption });
        }
      }}
      className={`group relative w-full ${
        isAuto ? "h-auto" : aspectClass
      } rounded-2xl border border-gray-200/90 ${
        fitMode === "contain" || isAuto ? "bg-white" : "bg-[#F8FAFC]"
      } overflow-hidden shadow-[0_8px_30px_rgba(0,51,102,0.04)] ${
        !hasError && onZoom ? "cursor-zoom-in" : ""
      }`}
    >
      {!hasError ? (
        <>
          <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className={`w-full transition-transform duration-500 group-hover:scale-[1.01] ${
              isAuto
                ? "h-auto block"
                : fitMode === "contain"
                ? "h-full object-contain p-2"
                : "h-full object-cover object-top"
            }`}
          />
          {onZoom && (
            <div className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-full bg-[#003366]/85 text-white text-[10px] font-semibold flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm backdrop-blur-xs">
              <Maximize2 className="w-3 h-3" />
              <span>Click to enlarge</span>
            </div>
          )}
        </>
      ) : (
        <div
          className={`w-full ${
            isAuto ? "min-h-[260px]" : "h-full"
          } flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#F8FAFC] to-gray-100/80`}
        >
          <div className="w-10 h-10 rounded-xl bg-[#003366]/10 text-[#003366] flex items-center justify-center mb-2.5">
            <ImageIcon className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-[#003366]">{alt}</p>
          <p className="mt-1 text-[11px] font-mono text-gray-500">
            public{src}
          </p>
          {placeholderLabel && (
            <span className="mt-2 px-2.5 py-0.5 rounded-full bg-white border border-gray-200 text-[10px] text-gray-500">
              Recommended: {placeholderLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/** Animated Navy & White Mascot Guide (Pixie) */
function PixieGuideCharacter({
  mood = "happy",
  side = "right",
  onClick,
}: {
  mood?: "happy" | "thinking" | "curious" | "excited";
  side?: "left" | "right";
  onClick?: () => void;
}) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 160);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      title="Click Pixie to replay voice"
      animate={{
        y: mood === "excited" ? [0, -8, 0] : [0, -4, 0],
        rotate:
          mood === "thinking"
            ? [-4, -2, -4]
            : side === "left"
            ? [2, 5, 2]
            : [-2, -5, -2],
      }}
      transition={{
        repeat: Infinity,
        duration: mood === "excited" ? 1.5 : 3,
        ease: "easeInOut",
      }}
      className="relative w-20 h-20 select-none shrink-0 cursor-pointer"
    >
      <AnimatePresence mode="wait">
        {mood === "thinking" && (
          <motion.span
            key="think-bubble"
            initial={{ opacity: 0, scale: 0.6, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="absolute -top-2 -right-1 w-6 h-6 rounded-full bg-[#003366] text-white text-xs font-extrabold flex items-center justify-center shadow-sm z-20"
          >
            ?
          </motion.span>
        )}
        {mood === "excited" && (
          <motion.span
            key="excite-bubble"
            initial={{ opacity: 0, scale: 0.6, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="absolute -top-2 -right-1 w-6 h-6 rounded-full bg-[#003366] text-white text-xs font-extrabold flex items-center justify-center shadow-sm z-20"
          >
            !
          </motion.span>
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <path d="M60 12C54 22 55 30 60 34C65 30 66 22 60 12Z" fill="#003366" />
        <path d="M49 18C46 25 49 32 54 35C54 29 53 23 49 18Z" fill="#1E40AF" />
        <path d="M71 18C74 25 71 32 66 35C66 29 67 23 71 18Z" fill="#1E40AF" />

        <motion.path
          d="M28 64C15 58 14 74 27 81C32 83 36 80 37 75"
          fill="#002244"
          animate={{
            rotate: mood === "excited" ? [-16, 12, -16] : [-4, 4, -4],
          }}
          style={{ originX: "36px", originY: "70px" }}
          transition={{
            repeat: Infinity,
            duration: mood === "excited" ? 0.55 : 2.2,
          }}
        />

        <motion.path
          d="M92 64C105 58 106 74 93 81C88 83 84 80 83 75"
          fill="#002244"
          animate={{
            rotate: mood === "excited" ? [16, -12, 16] : [4, -4, 4],
          }}
          style={{ originX: "84px", originY: "70px" }}
          transition={{
            repeat: Infinity,
            duration: mood === "excited" ? 0.55 : 2.2,
          }}
        />

        <ellipse cx="60" cy="68" rx="28" ry="30" fill="#003366" />
        <ellipse cx="60" cy="76" rx="18" ry="18" fill="#F1F5F9" />
        <circle cx="41" cy="63" r="3.8" fill="#93C5FD" opacity="0.55" />
        <circle cx="79" cy="63" r="3.8" fill="#93C5FD" opacity="0.55" />

        {blink ? (
          <path
            d="M44 55C46 53 50 53 52 55"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <g>
            <circle cx="48" cy="54" r="5.5" fill="#FFFFFF" />
            <circle
              cx={
                mood === "thinking"
                  ? "49.5"
                  : side === "left"
                  ? "50"
                  : "46.5"
              }
              cy={mood === "thinking" ? "51.8" : "54"}
              r="3.1"
              fill="#0F172A"
            />
            <circle cx="49.5" cy="52.5" r="1.1" fill="#FFFFFF" />
          </g>
        )}

        {blink ? (
          <path
            d="M68 55C70 53 74 53 76 55"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <g>
            <circle cx="72" cy="54" r="5.5" fill="#FFFFFF" />
            <circle
              cx={
                mood === "thinking"
                  ? "73.5"
                  : side === "left"
                  ? "74"
                  : "70.5"
              }
              cy={mood === "thinking" ? "51.8" : "54"}
              r="3.1"
              fill="#0F172A"
            />
            <circle cx="73.5" cy="52.5" r="1.1" fill="#FFFFFF" />
          </g>
        )}

        {mood === "thinking" && (
          <path
            d="M66 45L76 47.5"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}

        <motion.path
          d="M55 60L65 60L60 67Z"
          fill="#FBBF24"
          stroke="#B45309"
          strokeWidth="1.2"
          strokeLinejoin="round"
          animate={{ scaleY: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 0.45 }}
        />

        <path
          d="M49 97L46 103M52 97L52 103M68 97L68 103M71 97L74 103"
          stroke="#003366"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

const FIGMA_PROTOTYPE_URL =
  "https://www.figma.com/proto/0bF2jPsTtAtuLNC5lXd4A1/Failhub-New-Version?node-id=1-12&t=RppudulH1sqgh2u9-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A12";

const FIGMA_DESIGN_URL =
  "https://www.figma.com/design/0bF2jPsTtAtuLNC5lXd4A1/Failhub-New-Version?node-id=0-1&t=uqg4anDOprb585p0-1";

// Modern Figma Embed URL format (scales down 1440x1024 cleanly without clipping bottom elements)
const FIGMA_EMBED_SRC =
  "https://embed.figma.com/proto/0bF2jPsTtAtuLNC5lXd4A1/Failhub-New-Version?node-id=1-12&starting-point-node-id=1%3A12&scaling=scale-down&page-id=0%3A1&embed-host=share&hide-ui=1";

export default function FailHubCaseStudy() {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [selectedHeroIdx, setSelectedHeroIdx] = useState(0);
  const [heroAutoPlay, setHeroAutoPlay] = useState(true);
  const [personaIdx, setPersonaIdx] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [zoomedAsset, setZoomedAsset] = useState<ZoomedAsset | null>(null);
  const [preferredVoice, setPreferredVoice] =
    useState<SpeechSynthesisVoice | null>(null);

  // Usability Poll State
  const [pollStep, setPollStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, string>
  >({});

  const activeStep = STORY_STEPS[currentStepIdx];
  const activeHero = HERO_GALLERY[selectedHeroIdx];
  const activePersona = PERSONAS[personaIdx];
  const currentPoll = USABILITY_QUESTIONS[pollStep];

  // Select a sweet, clear, natural female voice for Pixie
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const pickCuteVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;

      const preferredNames = [
        "Google UK English Female",
        "Microsoft Aria Online (Natural)",
        "Microsoft Jenny Online (Natural)",
        "Samantha",
        "Karen",
        "Victoria",
        "Google US English",
        "Female",
      ];

      let chosen: SpeechSynthesisVoice | undefined;
      for (const name of preferredNames) {
        chosen = voices.find(
          (v) =>
            v.lang.startsWith("en") &&
            v.name.toLowerCase().includes(name.toLowerCase())
        );
        if (chosen) break;
      }

      if (!chosen) {
        chosen = voices.find((v) => v.lang.startsWith("en"));
      }

      if (chosen) setPreferredVoice(chosen);
    };

    pickCuteVoice();
    window.speechSynthesis.onvoiceschanged = pickCuteVoice;
  }, []);

  // Close Lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedAsset(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Auto-cycle the top hero showcase screens every 4 seconds until user picks one manually
  useEffect(() => {
    if (!heroAutoPlay) return;
    const timer = setInterval(() => {
      setSelectedHeroIdx((prev) => (prev + 1) % HERO_GALLERY.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [heroAutoPlay]);

  const speakStep = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !soundEnabled) return;

      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const now = ctx.currentTime;

          const playChirp = (
            start: number,
            f1: number,
            f2: number,
            dur: number
          ) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(f1, start);
            osc.frequency.exponentialRampToValueAtTime(f2, start + dur * 0.65);
            osc.frequency.exponentialRampToValueAtTime(f1 * 1.15, start + dur);

            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(0.075, start + dur * 0.25);
            gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(start);
            osc.stop(start + dur);
          };

          playChirp(now, 2300, 3400, 0.08);
          playChirp(now + 0.1, 2600, 3900, 0.1);
        }
      } catch {
        // Ignore audio restrictions
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }
        utterance.rate = 1.02;
        utterance.pitch = 1.24;
        utterance.volume = 0.95;

        setTimeout(() => {
          window.speechSynthesis.speak(utterance);
        }, 160);
      }
    },
    [soundEnabled, preferredVoice]
  );

  useEffect(() => {
    if (soundEnabled) {
      speakStep(activeStep.mascotLine);
    } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [currentStepIdx, soundEnabled, activeStep.mascotLine, speakStep]);

  useEffect(() => {
    const unlockAudio = () => {
      if (soundEnabled) {
        speakStep(activeStep.mascotLine);
      }
      window.removeEventListener("pointerdown", unlockAudio);
    };

    window.addEventListener("pointerdown", unlockAudio);
    return () => window.removeEventListener("pointerdown", unlockAudio);
  }, [soundEnabled, activeStep.mascotLine, speakStep]);

  const jumpToStep = (idx: number) => {
    setCurrentStepIdx(idx);
    const target = document.getElementById(STORY_STEPS[idx].id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#111111] pb-48 relative">
      {/* Top Navigation */}
      <div className="max-w-3xl mx-auto px-6 pt-10 pb-6 flex items-center justify-between">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#003366] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Selected Work
        </Link>

        <div className="flex items-center gap-4">
          <a
            href={FIGMA_DESIGN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-[#003366] transition-colors"
          >
            <span>Figma File</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={FIGMA_PROTOTYPE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#003366] hover:underline"
          >
            <span>Figma Prototype</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Editorial Hero Header */}
      <header className="max-w-3xl mx-auto px-6 pt-2 pb-14">
        <div className="space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.15]">
              Designing an emotionally safe space to{" "}
              <span className="text-[#003366]">share failures</span> and grow.
            </h1>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 rounded-full bg-[#003366] text-white text-xs font-semibold">
                FailHub Web App
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F8FAFC] border border-gray-200 text-gray-700 text-xs font-medium">
                Zero to Prototype in 3 Days
              </span>
            </div>
          </div>

          {/* Big Visual Showcase + Auto-Rotating Thumbnails (Full Image Visible) */}
          <div className="space-y-3">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeHero.id}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.3 }}
              >
                <CaseStudyAsset
                  src={activeHero.src}
                  alt={activeHero.label}
                  fitMode="auto"
                  placeholderLabel="1600 × 1000 px"
                  caption={activeHero.caption}
                  onZoom={setZoomedAsset}
                />
              </motion.div>
            </AnimatePresence>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-2.5">
              {HERO_GALLERY.map((item, idx) => {
                const isSelected = selectedHeroIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setHeroAutoPlay(false);
                      setSelectedHeroIdx(idx);
                    }}
                    className={`relative overflow-hidden p-2 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#003366] bg-[#003366]/5 ring-1 ring-[#003366]"
                        : "border-gray-200 bg-white hover:border-gray-400"
                    }`}
                  >
                    <p className="text-[11px] font-bold text-[#111111] truncate">
                      {item.label}
                    </p>
                    <p className="text-[9.5px] text-gray-400 truncate mt-0.5">
                      0{idx + 1}
                    </p>
                    {isSelected && heroAutoPlay && (
                      <motion.div
                        key={`progress-${idx}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4, ease: "linear" }}
                        className="absolute bottom-0 left-0 h-[2px] bg-[#003366]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="pl-3.5 border-l-2 border-[#003366] text-xs text-gray-500 leading-relaxed">
                {activeHero.caption}
              </p>
              {!heroAutoPlay && (
                <button
                  type="button"
                  onClick={() => setHeroAutoPlay(true)}
                  className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#003366] hover:underline cursor-pointer"
                >
                  Auto-play
                </button>
              )}
            </div>
          </div>

          {/* 4-Column Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200/80">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                CLIENT / TYPE
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">
                Self-Initiated Concept
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                ROLE
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">
                UI/UX Designer
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                TIMELINE
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">3 Days</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                TOOLS
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">
                Figma, FigJam
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Single-Column Editorial Story Flow */}
      <div className="max-w-3xl mx-auto px-6 space-y-24">
        {/* 01. Introduction */}
        <motion.section
          id="overview"
          onViewportEnter={() => setCurrentStepIdx(0)}
          viewport={{ amount: 0.35 }}
          className="scroll-mt-24 space-y-5"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
            — 01. INTRODUCTION
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Three days. Full process. Emotional safety first.
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Professional growth is not always a linear journey of success.
            Mistakes, setbacks, and challenges are part of every career — yet
            most professionals hesitate to share these experiences because they
            fear judgment, embarrassment, or damage to their reputation.
          </p>
          <p className="text-gray-600 leading-relaxed">
            <strong>FailHub</strong> is a concept platform designed to transform
            professional failures into shared learning opportunities — allowing
            users to post anonymously, reflect with guided prompts, and connect
            with mentors who provide practical guidance.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200/80">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                TIMELINE
              </p>
              <p className="mt-1 text-sm font-bold text-[#111111]">
                3 Days Sprint
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-gray-200/80">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                OUTCOME
              </p>
              <p className="mt-1 text-sm font-bold text-[#111111]">
                Interactive Prototype, Modular Components & Safe-Sharing Flows
              </p>
            </div>
          </div>
        </motion.section>

        {/* 02. The Problem */}
        <motion.section
          id="problem"
          onViewportEnter={() => setCurrentStepIdx(1)}
          viewport={{ amount: 0.25 }}
          className="scroll-mt-24 space-y-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
            — 02. PROBLEM
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            A psychological safety problem disguised as a networking one
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Existing professional platforms highlight polished achievements and
            promotions. People weren&apos;t staying silent because they had
            nothing to learn — they stayed silent because public platforms feel
            unsafe for vulnerability.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl border border-gray-200/80 bg-white">
              <h3 className="font-bold text-sm text-[#111111]">
                Fear of Judgment
              </h3>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                Professionals worry colleagues, managers, or recruiters may
                judge them for admitting a mistake.
              </p>
            </div>
            <div className="p-5 rounded-2xl border border-gray-200/80 bg-white">
              <h3 className="font-bold text-sm text-[#111111]">
                Lack of a Safe Space
              </h3>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                Achievement-driven feeds leave no room for honest conversations
                about setbacks and blockers.
              </p>
            </div>
            <div className="p-5 rounded-2xl border border-gray-200/80 bg-white">
              <h3 className="font-bold text-sm text-[#111111]">
                Lack of Helpful Advice
              </h3>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                Generic comments like &ldquo;Keep going&rdquo; do not unblock
                real workplace challenges.
              </p>
            </div>
          </div>

          <blockquote className="pl-4 border-l-2 border-[#003366] text-sm italic text-gray-700 leading-relaxed">
            How might we create a supportive environment where professionals
            feel comfortable sharing failures and receiving meaningful guidance?
          </blockquote>

          {/* Storyboard Visuals (Full Height & Click to Enlarge) */}
          <div className="space-y-6 pt-2">
            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                BIG PICTURE STORYBOARD
              </p>
              <CaseStudyAsset
                src="/images/failhub/storyboard-big-picture.png"
                alt="Big Picture Storyboard"
                fitMode="auto"
                placeholderLabel="1400 × 750 px"
                caption="Mapping how a professional experiences a workplace setback and hesitates before finding FailHub."
                onZoom={setZoomedAsset}
              />
              <p className="pl-3.5 border-l-2 border-gray-300 text-xs text-gray-500">
                Mapping how a professional experiences a workplace setback and
                hesitates before finding FailHub.
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                CLOSE-UP STORYBOARD
              </p>
              <CaseStudyAsset
                src="/images/failhub/storyboard-closeup.png"
                alt="Close-up Storyboard"
                fitMode="auto"
                placeholderLabel="1400 × 750 px"
                caption="Step-by-step interaction flow showing anonymous posting and receiving actionable mentor feedback."
                onZoom={setZoomedAsset}
              />
              <p className="pl-3.5 border-l-2 border-gray-300 text-xs text-gray-500">
                Step-by-step interaction flow showing anonymous posting and
                receiving actionable mentor feedback.
              </p>
            </div>
          </div>
        </motion.section>

        {/* 03. Research & Insights */}
        <motion.section
          id="research"
          onViewportEnter={() => setCurrentStepIdx(2)}
          viewport={{ amount: 0.35 }}
          className="scroll-mt-24 space-y-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
            — 03. RESEARCH & INSIGHTS
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Empathy first, not guessing
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Due to the 3-day project timeline, I conducted qualitative
            one-on-one user interviews to explore people&apos;s fears,
            hesitations, and support needs in greater emotional depth. Four
            clear pain points emerged:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                num: "01",
                title: "Fear of Judgment",
                desc: "Users worry about how peers perceive them after admitting a mistake.",
              },
              {
                num: "02",
                title: "No Safe Space",
                desc: "People need an environment to discuss struggles without feeling exposed.",
              },
              {
                num: "03",
                title: "No Helpful Advice",
                desc: "Users need specific, actionable guidance rather than generic encouragement.",
              },
              {
                num: "04",
                title: "Feeling Alone",
                desc: "Seeing only success stories makes beginners feel they are the only ones failing.",
              },
            ].map((pain) => (
              <div
                key={pain.num}
                className="p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200/70 flex gap-3.5"
              >
                <span className="text-xs font-extrabold text-[#003366]">
                  {pain.num}
                </span>
                <div>
                  <h3 className="font-bold text-sm text-[#111111]">
                    {pain.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-600 leading-relaxed">
                    {pain.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pl-4 border-l-2 border-[#003366] py-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#003366]">
              Core Design Principles
            </p>
            <p className="mt-1 text-xs sm:text-sm text-gray-700">
              <strong>Privacy & Control</strong> •{" "}
              <strong>Guided Storytelling</strong> •{" "}
              <strong>Supportive Engagement</strong> •{" "}
              <strong>Accessible Mentorship</strong>
            </p>
          </div>
        </motion.section>

        {/* 04. Interactive Persona Image Showcase (Clean Tabs Only) */}
        <motion.section
          id="personas"
          onViewportEnter={() => setCurrentStepIdx(3)}
          viewport={{ amount: 0.35 }}
          className="scroll-mt-24 space-y-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
                — 04. USER PERSONAS
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                Two sides of the community
              </h2>
            </div>

            {/* Clean Alex / Sarah Switch Tabs */}
            <div className="inline-flex p-1 rounded-full bg-[#F8FAFC] border border-gray-200">
              {PERSONAS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPersonaIdx(idx)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    personaIdx === idx
                      ? "bg-[#003366] text-white shadow-xs"
                      : "text-gray-600 hover:text-[#003366]"
                  }`}
                >
                  {p.id === "alex" ? "01. Alex" : "02. Sarah"}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activePersona.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#003366]">
                  {activePersona.tag}
                </span>
                <span className="text-[11px] text-gray-400">
                  {personaIdx + 1} / {PERSONAS.length}
                </span>
              </div>

              <CaseStudyAsset
                src={activePersona.image}
                alt={activePersona.name}
                fitMode="auto"
                placeholderLabel="1400 × 900 px"
                caption={activePersona.caption}
                onZoom={setZoomedAsset}
              />

              <p className="pl-3.5 border-l-2 border-[#003366] text-xs text-gray-500 leading-relaxed">
                {activePersona.caption}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.section>

        {/* 05. Process, Journey & Information Architecture */}
        <motion.section
          id="process"
          onViewportEnter={() => setCurrentStepIdx(4)}
          viewport={{ amount: 0.25 }}
          className="scroll-mt-24 space-y-8"
        >
          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
              — 05. PROCESS & ARCHITECTURE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Flows first, visuals second
            </h2>
            <p className="text-gray-600 leading-relaxed">
              The journey map revealed a critical gap: people move from
              experiencing failure directly into silence. I structured the
              sitemap around two clear actions — sharing experiences and
              discovering mentorship — without unnecessary navigation layers.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              USER JOURNEY MAP
            </p>
            <CaseStudyAsset
              src="/images/failhub/user-journey-map.png"
              alt="User Journey Map"
              fitMode="auto"
              placeholderLabel="1400 × 650 px"
              caption="Five-stage journey across Discover & Auth, Explore Home, Create Post, Mentor Discovery, and Guidance & Chat."
              onZoom={setZoomedAsset}
            />
            <p className="pl-3.5 border-l-2 border-gray-300 text-xs text-gray-500">
              Five-stage journey across Discover & Auth, Explore Home, Create
              Post, Mentor Discovery, and Guidance & Chat.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              SITE MAP & INFORMATION ARCHITECTURE
            </p>
            <CaseStudyAsset
              src="/images/failhub/sitemap.png"
              alt="FailHub Site Map"
              fitMode="auto"
              placeholderLabel="1200 × 700 px"
              caption="Streamlined navigation separating Add Failure (active blockers) from Add Experience (past lessons)."
              onZoom={setZoomedAsset}
            />
            <p className="pl-3.5 border-l-2 border-gray-300 text-xs text-gray-500">
              Streamlined navigation separating Add Failure (active blockers)
              from Add Experience (past lessons).
            </p>
          </div>
        </motion.section>

        {/* 06. Solution & Refinement */}
        <motion.section
          id="shipped"
          onViewportEnter={() => setCurrentStepIdx(5)}
          viewport={{ amount: 0.1 }}
          className="scroll-mt-24 space-y-12"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
              — 06. SOLUTION & REFINEMENT
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              What shipped
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Every UI component was built around psychological safety — high
              contrast typography, clear icon + text labels, and guided form
              placeholders to eliminate blank-page anxiety.{" "}
              <span className="text-[#003366] font-medium">
                Click any screen below to inspect it in full size.
              </span>
            </p>
          </div>

          {/* Visual Identity & Design System */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                VISUAL SYSTEM • COLOR & TYPOGRAPHY
              </p>
              <span className="text-[10px] font-semibold text-[#003366]">
                FailHub UI Tokens
              </span>
            </div>

            <div className="p-5 sm:p-6 rounded-3xl border border-gray-200/90 bg-[#F8FAFC]/80 space-y-6">
              {/* Color Palette Swatches */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STYLE_GUIDE.colors.map((c) => (
                  <div
                    key={c.hex}
                    className="p-3 rounded-2xl bg-white border border-gray-200/80 space-y-2.5"
                  >
                    <div
                      className={`w-full h-14 rounded-xl ${
                        c.border ? "border border-gray-200" : ""
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                    <div>
                      <p className="text-xs font-bold text-[#111111] font-mono">
                        {c.hex}
                      </p>
                      <p className="text-[11px] font-semibold text-[#003366] mt-0.5">
                        {c.name}
                      </p>
                      <p className="text-[10px] text-gray-500 leading-tight mt-0.5">
                        {c.usage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Typography Specimen */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-gray-200/70">
                {STYLE_GUIDE.typography.map((t) => (
                  <div
                    key={t.font}
                    className="p-4 rounded-2xl bg-white border border-gray-200/80 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`text-3xl sm:text-4xl text-[#111111] select-none ${t.sampleClass}`}
                      >
                        Aa
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#111111]">
                          {t.font}
                        </p>
                        <p className="text-[11px] font-semibold text-[#003366]">
                          {t.role}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-0.5">
                          {t.weights}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Core Screens Full-Height Editorial Grid (No Cropping) */}
          <div className="space-y-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              CORE SCREENS (FULL HEIGHT • CLICK TO ENLARGE)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
              {FINAL_SCREENS.map((screen) => (
                <div key={screen.title} className="space-y-2.5">
                  <CaseStudyAsset
                    src={screen.src}
                    alt={screen.title}
                    fitMode="auto"
                    placeholderLabel="1440 × 900 px"
                    caption={screen.desc}
                    onZoom={setZoomedAsset}
                  />
                  <div>
                    <h3 className="text-xs font-bold text-[#111111]">
                      {screen.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-gray-500 leading-relaxed">
                      {screen.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Three UX Laws That Shaped Specific Decisions */}
          <div className="space-y-4 pt-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#F97316]">
              REFINEMENT • THREE LAWS THAT SHAPED DECISIONS
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {UX_LAWS.map((item) => (
                <div
                  key={item.law}
                  className="p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200/80 space-y-2"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#003366] text-white text-[10px] font-bold">
                    {item.law}
                  </span>
                  <h3 className="text-xs font-bold text-[#111111]">
                    {item.principle}
                  </h3>
                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 07. Interactive Prototype (Auto-Loaded) + Usability Poll + Takeaways */}
        <motion.section
          id="prototype"
          onViewportEnter={() => setCurrentStepIdx(6)}
          viewport={{ amount: 0.15 }}
          className="scroll-mt-24 space-y-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
                — 07. PROTOTYPE
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Try the full flow
              </h2>
            </div>

            <a
              href={FIGMA_PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#003366]/25 text-xs font-bold text-[#003366] hover:bg-[#003366] hover:text-white transition-colors"
            >
              <span>Open in Figma</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-gray-600 leading-relaxed">
            The prototype is interactive. Explore the home feed, toggle anonymous
            posting, reflect on past experiences, and browse mentors directly
            below.
          </p>

          {/* Auto-Loaded Interactive Figma Prototype Frame (1440 x 1024 exact ratio) */}
          <div className="rounded-3xl overflow-hidden border border-gray-200/90 bg-white shadow-[0_20px_50px_rgba(0,51,102,0.12)]">
            <div className="w-full aspect-[1440/1024] min-h-[580px] sm:min-h-[680px] bg-white">
              <iframe
                title="FailHub Interactive Figma Prototype"
                className="w-full h-full border-0 block"
                src={FIGMA_EMBED_SRC}
                allowFullScreen
              />
            </div>
          </div>

          {/* Multi-Step Usability Feedback Questionnaire */}
          <div className="p-6 sm:p-7 rounded-3xl border border-gray-200/90 bg-white shadow-2xs space-y-5">
            <div className="flex items-center gap-2">
              {USABILITY_QUESTIONS.map((_, idx) => (
                <div key={idx} className="flex items-center flex-1 last:flex-none">
                  <button
                    type="button"
                    onClick={() => setPollStep(idx)}
                    aria-label={`Question ${idx + 1}`}
                    className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                      idx === pollStep
                        ? "bg-[#003366] ring-4 ring-[#003366]/15"
                        : selectedAnswers[idx]
                        ? "bg-[#003366]"
                        : "bg-gray-200"
                    }`}
                  />
                  {idx < USABILITY_QUESTIONS.length - 1 && (
                    <div
                      className={`h-[1.5px] flex-1 mx-1.5 ${
                        selectedAnswers[idx] ? "bg-[#003366]/40" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base font-bold text-[#111111]">
                {currentPoll.question}
              </p>
              <div className="flex flex-wrap gap-2">
                {currentPoll.options.map((opt) => {
                  const isPicked = selectedAnswers[pollStep] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [pollStep]: opt,
                        }))
                      }
                      className={`px-4 py-2 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                        isPicked
                          ? "bg-[#003366] text-white border-[#003366]"
                          : "bg-white text-gray-700 border-gray-200 hover:border-[#003366]"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-[11px] font-medium text-gray-400">
                {pollStep + 1} / {USABILITY_QUESTIONS.length}
                {selectedAnswers[pollStep] ? " • Response recorded" : ""}
              </span>
              <button
                type="button"
                onClick={() =>
                  setPollStep((prev) =>
                    prev < USABILITY_QUESTIONS.length - 1 ? prev + 1 : 0
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#003366] text-white text-xs font-bold hover:bg-[#002244] transition-colors cursor-pointer"
              >
                <span>
                  {pollStep < USABILITY_QUESTIONS.length - 1
                    ? "Next"
                    : "Done"}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Reflection & Takeaways */}
          <div className="space-y-5 pt-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
              — REFLECTION & TAKEAWAYS
            </p>
            <div className="p-7 sm:p-9 rounded-3xl bg-[#003366] text-white space-y-5">
              <div className="flex items-center gap-2 text-blue-200 font-bold text-xs uppercase tracking-wider">
                <Lightbulb className="w-4 h-4" />
                <span>What I Learned</span>
              </div>
              <p className="text-xl sm:text-2xl font-semibold leading-snug">
                Good UX is not only about making a product easy to use. It is
                also about making people feel understood, supported, and
                confident.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/15 text-xs text-blue-100/90 leading-relaxed">
                <div>
                  <p className="font-bold text-white mb-1">
                    Emotional safety lives in micro-decisions.
                  </p>
                  <p>
                    Anonymous toggles, guided prompts, and supportive language
                    shape how brave users feel when sharing setbacks.
                  </p>
                </div>
                <div>
                  <p className="font-bold text-white mb-1">
                    Tight sprints reward clear constraints.
                  </p>
                  <p>
                    Focusing on two core actions — sharing experiences and
                    discovering mentors — kept the 3-day build sharp.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Next Project Footer */}
          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            <Link
              href="/#work"
              className="text-sm font-semibold text-gray-500 hover:text-[#111111] transition-colors"
            >
              ← Back to All Projects
            </Link>
            <Link
              href="/work/skynova"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003366] hover:underline transition-colors"
            >
              Next Project: SkyNova Drone
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.section>
      </div>

      {/* Fullscreen Lightbox Modal when user clicks any screen/photo */}
      <AnimatePresence>
        {zoomedAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedAsset(null)}
            className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20 cursor-default"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 bg-white">
                <div>
                  <h3 className="text-sm font-bold text-[#003366]">
                    {zoomedAsset.alt}
                  </h3>
                  {zoomedAsset.caption && (
                    <p className="text-xs text-gray-500 mt-0.5">
                      {zoomedAsset.caption}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedAsset(null)}
                  aria-label="Close Preview"
                  className="w-9 h-9 rounded-full bg-[#F8FAFC] hover:bg-[#003366] text-gray-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-[78vh] overflow-auto bg-[#F8FAFC] flex items-center justify-center p-4">
                <img
                  src={zoomedAsset.src}
                  alt={zoomedAsset.alt}
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Flying Character Guide (Pixie) */}
      <motion.div
        layout
        transition={{
          type: "spring",
          stiffness: 140,
          damping: 20,
        }}
        className={`fixed bottom-24 z-40 max-w-[330px] sm:max-w-[385px] flex items-end gap-3 px-4 pointer-events-none ${
          activeStep.side === "left"
            ? "left-2 sm:left-8 flex-row"
            : "right-2 sm:right-28 flex-row-reverse"
        }`}
      >
        <div className="pointer-events-auto">
          <PixieGuideCharacter
            mood={activeStep.mood}
            side={activeStep.side}
            onClick={() => speakStep(activeStep.mascotLine)}
          />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeStep.id}
            initial={{
              opacity: 0,
              scale: 0.9,
              x: activeStep.side === "left" ? -14 : 14,
            }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{
              opacity: 0,
              scale: 0.9,
              x: activeStep.side === "left" ? -10 : 10,
            }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#003366]/20 shadow-[0_14px_34px_rgba(0,51,102,0.14)]"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#003366]">
                {activeStep.badge}
              </span>
              <button
                type="button"
                onClick={() => setSoundEnabled((prev) => !prev)}
                title={soundEnabled ? "Mute Pixie" : "Unmute Pixie"}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F8FAFC] border border-gray-200 text-[10px] font-semibold text-[#003366] hover:bg-[#003366] hover:text-white transition-colors cursor-pointer"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-3 h-3" />
                    <span>Mute</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3 h-3" />
                    <span>Unmute</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-[12.5px] text-gray-700 leading-snug">
              {activeStep.mascotLine}
            </p>

            <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center justify-between">
              <div className="flex gap-1">
                {STORY_STEPS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpToStep(i)}
                    aria-label={`Go to ${s.badge}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === currentStepIdx
                        ? "w-4 bg-[#003366]"
                        : "w-1.5 bg-gray-200 hover:bg-gray-300"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  jumpToStep(
                    currentStepIdx < STORY_STEPS.length - 1
                      ? currentStepIdx + 1
                      : 0
                  )
                }
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#003366] hover:underline cursor-pointer"
              >
                <span>
                  {currentStepIdx < STORY_STEPS.length - 1 ? "Next" : "Replay"}
                </span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </main>
  );
}