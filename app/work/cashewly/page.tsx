"use client";

import { useState, useEffect, useCallback, useRef } from "react";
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
  PlayCircle,
  ExternalLink,
} from "lucide-react";

interface StoryStep {
  id: string;
  badge: string;
  title: string;
  side: "left" | "right";
  mood: "happy" | "thinking" | "curious" | "excited";
  mascotLine: string;
}

const GITHUB_REPO_URL = "https://github.com/Ramesha1122/Cashewly";
const LIVE_SITE_URL = "https://cashewly.vercel.app/";
const YOUTUBE_DEMO_URL = "https://youtu.be/rQM70-af3ic";
const YOUTUBE_EMBED_URL = "https://www.youtube.com/embed/rQM70-af3ic";
const LIVE_VIDEO_SRC = "/videos/cashewly-live-demo.mp4";

const HERO_SHOWCASE_SLIDES = [
  {
    num: "01",
    label: "Salted Luxury",
    src: "/images/cashewly/page-salted.jpg",
    caption:
      "Cool blue flavor palette showcasing Salted Luxury Cashews with dynamic splash visuals.",
  },
  {
    num: "02",
    label: "Spicy Cashew",
    src: "/images/cashewly/page-spicy.jpg",
    caption:
      "Warm coral hero with Best Seller badge highlighting fiery Sri Lankan chili cashews.",
  },
  {
    num: "03",
    label: "Honey Roasted",
    src: "/images/cashewly/page-honey.jpg",
    caption:
      "Warm golden-cream hero highlighting wild honey glazed cashews with caramelized crunch.",
  },
  {
    num: "04",
    label: "Mixed Cashew",
    src: "/images/cashewly/page-mixed.jpg",
    caption:
      "Soft lavender palette presenting the 4-in-1 medley of honey, spicy, salted, and organic cashews.",
  },
  {
    num: "05",
    label: "Organic Cashew",
    src: "/images/cashewly/page-organic.jpg",
    caption:
      "Fresh botanical green hero highlighting naturally roasted organic whole cashews.",
  },
];

const STORY_STEPS: StoryStep[] = [
  {
    id: "overview",
    badge: "01 — INTRODUCTION",
    title: "Cashew Packet to Full Store",
    side: "right",
    mood: "happy",
    mascotLine:
      "Hi! I’m Cashewly’s packet mascot. Every flavor pouch leads into a clear commerce flow—from tasting notes to My Box checkout.",
  },
  {
    id: "problem",
    badge: "02 — PROBLEM & IDEA",
    title: "Clarity Before Cart",
    side: "left",
    mood: "thinking",
    mascotLine:
      "Snack buyers don’t want cluttered menus or hidden allergens—one honest packet story makes choosing effortless.",
  },
  {
    id: "research",
    badge: "03 — RESEARCH & USERS",
    title: "Three Buyer Mindsets",
    side: "right",
    mood: "curious",
    mascotLine:
      "Everyday snackers, gift senders, and repeat buyers all look for roast notes, gift options, and clear delivery updates.",
  },
  {
    id: "empathy-flow",
    badge: "04 — EMPATHY & FLOW",
    title: "Empathy Map & User Flow",
    side: "left",
    mood: "happy",
    mascotLine:
      "Both the empathy map and end-to-end user flow sit here with short descriptions and click-to-zoom frames.",
  },
  {
    id: "competitors",
    badge: "05 — COMPETITORS",
    title: "Positioning & Benchmarks",
    side: "right",
    mood: "curious",
    mascotLine:
      "Pairing editorial pouch storytelling with fast box building and transparent dispatch alerts.",
  },
  {
    id: "style",
    badge: "06 — COLORS, FONTS & STYLE",
    title: "Bold Botanical System",
    side: "left",
    mood: "excited",
    mascotLine:
      "Generous white space, forest green (#144E04), espresso brown (#2B1F1B), and Anton + Plus Jakarta Sans typography.",
  },
  {
    id: "screens",
    badge: "07 — STORE SCREENS & FLOWS",
    title: "Full Store Pages",
    side: "right",
    mood: "excited",
    mascotLine:
      "Explore all 5 flavor heroes plus Flavours, My Box, Pick a Pack, Gift Note, Notification, and Our Story.",
  },
  {
    id: "stack",
    badge: "08 — LANGUAGES & BUILD",
    title: "Frontend Architecture",
    side: "left",
    mood: "happy",
    mascotLine:
      "Engineered in Next.js, React, TypeScript, Tailwind CSS, and Framer Motion, with source hosted on GitHub.",
  },
  {
    id: "prototype",
    badge: "09 — SITE VIDEO & TAKEAWAYS",
    title: "Live Walkthrough & Takeaways",
    side: "right",
    mood: "excited",
    mascotLine:
      "Watch the live site video, try the quick check, and review the key takeaways.",
  },
];

const SIX_QUESTIONS = [
  { num: "01", q: "How does one cashew packet immediately communicate roast, texture, and value?" },
  { num: "02", q: "How do we keep generous white space without losing momentum?" },
  { num: "03", q: "How can shoppers attach a gift note without interrupting box selection?" },
  { num: "04", q: "How should delivery windows and notifications reassure buyers after checkout?" },
  { num: "05", q: "How do Our Story and Reviews build trust before a first-time order?" },
  { num: "06", q: "How do tall pages stay easy to scan on desktop and mobile?" },
];

const STYLE_GUIDE = {
  colors: [
    { name: "Forest Green", hex: "#144E04", usage: "Primary Accent & CTAs" },
    { name: "Espresso Brown", hex: "#2B1F1B", usage: "Warm Dark & Roast Accent" },
    { name: "Pure Black", hex: "#000000", usage: "Headings & High Contrast" },
    { name: "Surface White", hex: "#FFFFFF", usage: "Canvas & Clean Frames", border: true },
  ],
  typography: [
    {
      font: "Anton",
      role: "Display & Hero Headlines",
      sampleClass: "font-normal tracking-wide uppercase",
      weights: "Regular 400",
    },
    {
      font: "Plus Jakarta Sans",
      role: "Body & UI Controls",
      sampleClass: "font-semibold tracking-tight",
      weights: "Regular 400 • Medium 500 • SemiBold 600 • Bold 700",
    },
  ],
};

const STORE_FLOW_PAGES = [
  {
    title: "01 — Salted Luxury Hero",
    route: "/#salted",
    src: "/images/cashewly/page-salted.jpg",
    desc: "Cool blue flavor palette showcasing Salted Luxury Cashews with dynamic splash visuals.",
  },
  {
    title: "02 — Spicy Cashew Hero",
    route: "/#spicy",
    src: "/images/cashewly/page-spicy.jpg",
    desc: "Warm coral hero with Best Seller badge highlighting fiery Sri Lankan chili cashews.",
  },
  {
    title: "03 — Honey Roasted Hero",
    route: "/#honey",
    src: "/images/cashewly/page-honey.jpg",
    desc: "Warm golden-cream hero highlighting wild honey glazed cashews with caramelized crunch.",
  },
  {
    title: "04 — Mixed Cashew Hero",
    route: "/#mixed",
    src: "/images/cashewly/page-mixed.jpg",
    desc: "Soft lavender palette presenting the 4-in-1 medley of honey, spicy, salted, and organic cashews.",
  },
  {
    title: "05 — Organic Cashew Hero",
    route: "/#organic",
    src: "/images/cashewly/page-organic.jpg",
    desc: "Fresh botanical green hero highlighting naturally roasted organic whole cashews.",
  },
  {
    title: "06 — Flavours Drawer",
    route: "/flavors",
    src: "/images/cashewly/page-flavours.jpg",
    desc: "Slide-over flavours drawer comparing Organic, Salted, Spicy, Honey Roasted, and Mixed cashews.",
  },
  {
    title: "07 — My Box Builder",
    route: "/box",
    src: "/images/cashewly/page-my-box.jpg",
    desc: "3-pack, 5-pack, and custom box builder with slot visuals, quantities, and gift note trigger.",
  },
  {
    title: "08 — Pick a Pack Selector",
    route: "/box",
    src: "/images/cashewly/page-pick-a-pack.jpg",
    desc: "Dedicated slot swap flow allowing shoppers to pick a flavour for each box space.",
  },
  {
    title: "09 — Gift Note & Card Preview",
    route: "/gift-note",
    src: "/images/cashewly/page-gift-note.jpg",
    desc: "Optional free gift card selector with live card preview and 120-character message box.",
  },
  {
    title: "10 — Notification & Toast Feedback",
    route: "/notifications",
    src: "/images/cashewly/page-notification.jpg",
    desc: "Instant 'Added to Box' toast notification with Undo and View Box quick actions.",
  },
  {
    title: "11 — Our Story Drawer",
    route: "/our-story",
    src: "/images/cashewly/page-our-story.jpg",
    desc: "Farm-to-packet brand story of Ru & Dev, slow-roasting craft, and Sri Lankan sourcing.",
  },
];

const LANGUAGES_AND_STACK = [
  {
    name: "TypeScript",
    role: "Language & State Contracts",
    detail: "Typed models for flavors, box slots, gift notes, and checkout states.",
  },
  {
    name: "React & Next.js",
    role: "App Router & UI Components",
    detail: "Modular routes, interactive drawers, and responsive storefront views.",
  },
  {
    name: "Tailwind CSS",
    role: "Styling & Spacing System",
    detail: "Consistent editorial rhythm, borders, and mobile-first grids.",
  },
  {
    name: "Framer Motion",
    role: "Motion & Step Sync",
    detail: "Smooth transitions, lightbox modals, and viewport step tracking.",
  },
  {
    name: "HTML5 & CSS3",
    role: "Semantic & Scroll Frames",
    detail: "Accessible structure and tall scrollable page containers.",
  },
  {
    name: "GitHub & Vercel",
    role: "Repo & Deployment",
    detail: "Maintained under Ramesha1122/Cashewly with preview deployments.",
  },
];

const USABILITY_QUESTIONS = [
  {
    question:
      "Did the packet-first overview make choosing flavors and box sizes obvious?",
    options: ["Yes, immediately", "Clear after a moment", "Needs more detail"],
  },
  {
    question:
      "How helpful are the live video and tall frames for inspecting the flow?",
    options: ["Very easy to inspect", "Great flow order", "Looks ready"],
  },
];

interface ZoomedAsset {
  src: string;
  alt: string;
  caption?: string;
}

function CaseStudyAsset({
  src,
  alt,
  placeholderLabel,
  caption,
  scrollableTall = false,
  onZoom,
}: {
  src: string;
  alt: string;
  placeholderLabel?: string;
  caption?: string;
  scrollableTall?: boolean;
  onZoom?: (asset: ZoomedAsset) => void;
}) {
  const [errorSrc, setErrorSrc] = useState<string | null>(null);
  const hasError = errorSrc === src;

  return (
    <div
      role={!hasError && onZoom ? "button" : undefined}
      tabIndex={!hasError && onZoom ? 0 : undefined}
      onClick={(e) => {
        if (!hasError && onZoom) {
          e.stopPropagation();
          onZoom({ src, alt, caption });
        }
      }}
      onKeyDown={(e) => {
        if (!hasError && onZoom && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onZoom({ src, alt, caption });
        }
      }}
      className={`group relative w-full ${
        scrollableTall ? "h-[520px] overflow-y-auto" : "h-auto overflow-hidden"
      } rounded-2xl border border-gray-200/90 bg-[#F8FAFC] shadow-[0_8px_30px_rgba(0,0,0,0.04)] ${
        !hasError && onZoom ? "cursor-zoom-in" : ""
      }`}
    >
      {!hasError ? (
        <>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setErrorSrc(src)}
            className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.01]"
          />
          {onZoom && (
            <div className="sticky bottom-3 float-right mr-3 px-2.5 py-1.5 rounded-full bg-[#144E04]/90 text-white text-[10px] font-semibold flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
              <Maximize2 className="w-3 h-3" />
              <span>Click to enlarge</span>
            </div>
          )}
        </>
      ) : (
        <div className="w-full min-h-[260px] h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#F8FAFC] to-gray-100/80">
          <div className="w-10 h-10 rounded-xl bg-[#144E04]/10 text-[#144E04] flex items-center justify-center mb-2.5">
            <ImageIcon className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-[#000000]">{alt}</p>
          <p className="mt-1 text-[11px] font-mono text-gray-500">public{src}</p>
          {placeholderLabel && (
            <span className="mt-2 px-2.5 py-0.5 rounded-full bg-white border border-gray-200 text-[10px] text-gray-500">
              {placeholderLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/** Cashew Packet Floating Mascot */
function CashewPacketMascot({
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
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setBlink(true);
      timeoutId = setTimeout(() => setBlink(false), 160);
    }, 3500);
    return () => {
      clearInterval(interval);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      title="Click to replay voice"
      aria-label="Replay Cashewly packet mascot narration"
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
      className="relative w-20 h-24 select-none shrink-0 cursor-pointer bg-transparent border-0 p-0 drop-shadow-md"
    >
      <svg viewBox="0 0 120 144" fill="none" className="w-full h-full">
        <rect x="22" y="10" width="76" height="12" rx="3" fill="#2B1F1B" />
        <rect x="22" y="122" width="76" height="12" rx="3" fill="#2B1F1B" />
        <rect x="25" y="20" width="70" height="104" rx="12" fill="#144E04" />
        <rect x="33" y="34" width="54" height="72" rx="10" fill="#FFFFFF" />
        {blink ? (
          <>
            <path
              d="M43 63C45 61 49 61 51 63"
              stroke="#000000"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M69 63C71 61 75 61 77 63"
              stroke="#000000"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="47" cy="62" r="5" fill="#000000" />
            <circle cx="48.5" cy="60.4" r="1.7" fill="#FFFFFF" />
            <circle cx="73" cy="62" r="5" fill="#000000" />
            <circle cx="74.5" cy="60.4" r="1.7" fill="#FFFFFF" />
          </>
        )}
        {mood === "thinking" ? (
          <circle cx="65" cy="78" r="3.5" fill="#144E04" />
        ) : mood === "excited" ? (
          <path d="M51 73C54 84 66 84 69 73Z" fill="#144E04" />
        ) : (
          <path
            d="M52 74C56 80 64 80 68 74"
            stroke="#144E04"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
        <path
          d="M52 93C52 89 57 87 62 89C66 91 68 95 65 98C62 101 56 100 53 97C52 96 52 94 52 93Z"
          fill="#2B1F1B"
        />
      </svg>
    </motion.button>
  );
}

export default function CashewlyCaseStudy() {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [heroTab, setHeroTab] = useState<"heroes" | "video">("heroes");
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [videoMode, setVideoMode] = useState<"youtube" | "local">("youtube");
  const [localVideoError, setLocalVideoError] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [zoomedAsset, setZoomedAsset] = useState<ZoomedAsset | null>(null);
  const [preferredVoice, setPreferredVoice] =
    useState<SpeechSynthesisVoice | null>(null);
  const [pollStep, setPollStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, string>
  >({});

  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const activeStep = STORY_STEPS[currentStepIdx];
  const currentPoll = USABILITY_QUESTIONS[pollStep];
  const currentHero = HERO_SHOWCASE_SLIDES[activeHeroSlide];

  useEffect(() => {
    if (heroTab !== "heroes") return;
    const timer = setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % HERO_SHOWCASE_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroTab]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const chosen =
        voices.find(
          (v) => v.lang.startsWith("en") && v.name.toLowerCase().includes("female")
        ) || voices.find((v) => v.lang.startsWith("en"));
      if (chosen) setPreferredVoice(chosen);
    };
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (!zoomedAsset) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedAsset(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomedAsset]);

  const speakStep = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !soundEnabledRef.current) return;
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        if (preferredVoice) utterance.voice = preferredVoice;
        utterance.rate = 1.02;
        utterance.pitch = 1.15;
        window.speechSynthesis.speak(utterance);
      }
    },
    [preferredVoice]
  );

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (!next && typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      return next;
    });
  };

  const jumpToStep = (idx: number) => {
    const safeIdx =
      ((idx % STORY_STEPS.length) + STORY_STEPS.length) % STORY_STEPS.length;
    setCurrentStepIdx(safeIdx);
    const el = document.getElementById(STORY_STEPS[safeIdx].id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#000000] pb-48 relative">
      {/* Top Navigation */}
      <div className="max-w-3xl mx-auto px-6 pt-10 pb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#2B1F1B] hover:text-[#144E04] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Selected Work
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#000000] hover:text-[#144E04]"
          >
            <span>GitHub Repo</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={YOUTUBE_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#000000] hover:text-[#144E04]"
          >
            <span>YouTube</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={LIVE_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#144E04] text-[#FFFFFF] hover:bg-[#2B1F1B] transition-colors"
          >
            <span>Open Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Hero Header */}
      <header className="max-w-3xl mx-auto px-6 pt-2 pb-14 space-y-6">
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#000000] leading-[1.15]">
            Cashewly — Turning a{" "}
            <span className="text-[#144E04]">cashew packet</span> into a full
            commerce flow.
          </h1>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#144E04] text-[#FFFFFF] text-xs font-semibold">
                Cashewly Web App
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F8FAFC] border border-gray-200 text-[#2B1F1B] text-xs font-medium">
                Packet-Led UX + Next.js
              </span>
            </div>

            <div className="inline-flex items-center gap-1 rounded-full border border-gray-200 p-1 bg-[#F8FAFC] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setHeroTab("heroes")}
                className={`px-3.5 py-1 rounded-full cursor-pointer transition-colors ${
                  heroTab === "heroes"
                    ? "bg-[#144E04] text-[#FFFFFF]"
                    : "text-[#2B1F1B] hover:text-[#000000]"
                }`}
              >
                Hero Pages
              </button>
              <button
                type="button"
                onClick={() => setHeroTab("video")}
                className={`inline-flex items-center gap-1 px-3.5 py-1 rounded-full cursor-pointer transition-colors ${
                  heroTab === "video"
                    ? "bg-[#144E04] text-[#FFFFFF]"
                    : "text-[#2B1F1B] hover:text-[#000000]"
                }`}
              >
                <PlayCircle className="w-3.5 h-3.5" />
                <span>Video</span>
              </button>
              <a
                href={LIVE_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full text-[#2B1F1B] hover:text-[#144E04] transition-colors"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {heroTab === "heroes" ? (
          <div className="space-y-4">
            <div className="rounded-3xl overflow-hidden border border-gray-200/90 bg-[#FFFFFF] shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHero.src}
                  initial={{ opacity: 0.4, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35 }}
                >
                  <CaseStudyAsset
                    src={currentHero.src}
                    alt={`${currentHero.label} Hero`}
                    caption={currentHero.caption}
                    onZoom={setZoomedAsset}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {HERO_SHOWCASE_SLIDES.map((slide, idx) => {
                const isActive = idx === activeHeroSlide;
                return (
                  <button
                    key={slide.num}
                    type="button"
                    onClick={() => setActiveHeroSlide(idx)}
                    className={`relative overflow-hidden text-left px-3.5 py-3 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? "border-[#144E04] bg-[#FFFFFF] shadow-sm"
                        : "border-gray-200/80 bg-[#F8FAFC] hover:border-gray-300"
                    }`}
                  >
                    <p
                      className={`text-xs font-bold leading-tight ${
                        isActive ? "text-[#000000]" : "text-[#2B1F1B]"
                      }`}
                    >
                      {slide.label}
                    </p>
                    <p className="mt-1 text-[10px] font-medium text-gray-400">
                      {slide.num}
                    </p>
                    {isActive && (
                      <motion.div
                        key={`bar-${activeHeroSlide}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4.5, ease: "linear" }}
                        className="absolute bottom-0 left-0 h-[3px] bg-[#144E04]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="pl-3.5 border-l-2 border-[#144E04] text-xs text-[#2B1F1B] leading-relaxed">
              {currentHero.caption}
            </p>
          </div>
        ) : (
          <div className="rounded-3xl overflow-hidden border border-gray-200/90 bg-[#000000] shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
            <div className="w-full aspect-[1440/1024] min-h-[380px]">
              <iframe
                title="Cashewly Live Site Video"
                className="w-full h-full border-0 block"
                src={YOUTUBE_EMBED_URL}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* 4-Column Metadata Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200/80">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              CLIENT / TYPE
            </p>
            <p className="mt-1 text-xs font-bold text-[#000000]">
              Self-Initiated Concept
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              ROLE
            </p>
            <p className="mt-1 text-xs font-bold text-[#000000]">
              UI/UX &amp; Frontend
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              TIMELINE
            </p>
            <p className="mt-1 text-xs font-bold text-[#000000]">2026–2027</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              TOOLS
            </p>
            <p className="mt-1 text-xs font-bold text-[#000000]">
              Figma, Next.js, TS
            </p>
          </div>
        </div>
      </header>

      {/* Single-Column Editorial Story Flow */}
      <div className="max-w-3xl mx-auto px-6 space-y-24">
        {/* 01. Introduction */}
        <motion.section
          id="overview"
          onViewportEnter={() => setCurrentStepIdx(0)}
          viewport={{ amount: "some" }}
          className="scroll-mt-24 space-y-5"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#144E04]">
            — 01. INTRODUCTION
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#000000]">
            Starting with the cashew packet as the core story
          </h2>
          <p className="text-[#2B1F1B] leading-relaxed">
            <strong>Cashewly</strong> treats every flavor pouch as the anchor of
            the shopping experience—connecting roast profiles, allergen clarity,
            custom gift notes, delivery scheduling, and order notifications in
            one cohesive journey.
          </p>
        </motion.section>

        {/* 02. Problem & Idea */}
        <motion.section
          id="problem"
          onViewportEnter={() => setCurrentStepIdx(1)}
          viewport={{ amount: "some" }}
          className="scroll-mt-24 space-y-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#144E04]">
            — 02. PROBLEM &amp; IDEA
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#000000]">
            Six questions behind the storefront structure
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SIX_QUESTIONS.map((item) => (
              <div
                key={item.num}
                className="p-5 rounded-2xl border border-gray-200/80 bg-[#FFFFFF] flex gap-3.5"
              >
                <span className="text-xs font-extrabold text-[#144E04]">
                  {item.num}
                </span>
                <p className="text-xs text-[#2B1F1B] leading-relaxed">{item.q}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 03. Research & Users */}
        <motion.section
          id="research"
          onViewportEnter={() => setCurrentStepIdx(2)}
          viewport={{ amount: "some" }}
          className="scroll-mt-24 space-y-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#144E04]">
            — 03. RESEARCH &amp; USERS
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#000000]">
            How different buyers shop
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200/70">
              <h3 className="font-bold text-sm text-[#000000]">Snack Buyers</h3>
              <p className="mt-1.5 text-xs text-[#2B1F1B] leading-relaxed">
                Compare roast levels, ingredients, and prices at a glance.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200/70">
              <h3 className="font-bold text-sm text-[#000000]">Gift Senders</h3>
              <p className="mt-1.5 text-xs text-[#2B1F1B] leading-relaxed">
                Build multi-pack boxes and attach personal gift notes smoothly.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200/70">
              <h3 className="font-bold text-sm text-[#000000]">Repeat Buyers</h3>
              <p className="mt-1.5 text-xs text-[#2B1F1B] leading-relaxed">
                Rely on delivery tracking, alerts, and verified flavor reviews.
              </p>
            </div>
          </div>
        </motion.section>

        {/* 04. Empathy Map & User Flow */}
        <motion.section
          id="empathy-flow"
          onViewportEnter={() => setCurrentStepIdx(3)}
          viewport={{ amount: "some" }}
          className="scroll-mt-24 space-y-8"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#144E04]">
              — 04. EMPATHY MAP &amp; USER FLOW
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#000000]">
              Empathy map and end-to-end flow
            </h2>
          </div>

          <div className="space-y-8">
            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                EMPATHY MAP
              </p>
              <CaseStudyAsset
                src="/images/cashewly/empathy-map.png"
                alt="Cashewly Empathy Map"
                placeholderLabel="public/images/cashewly/empathy-map.png"
                caption="Says, thinks, feels, and does across flavor discovery and gifting."
                onZoom={setZoomedAsset}
              />
              <p className="text-xs sm:text-sm text-[#2B1F1B] leading-relaxed">
                Maps what Cashewly buyers think, feel, hear, and see when
                comparing flavors—highlighting key pain points like hidden fees
                and unclear spice levels, and gains like easy box building and
                fast alerts.
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                USER FLOW
              </p>
              <CaseStudyAsset
                src="/images/cashewly/user-flow.png"
                alt="Cashewly User Flow"
                placeholderLabel="public/images/cashewly/user-flow.png"
                caption="Flavor → Gift Note → My Box → Delivery → Notification → Reviews."
                onZoom={setZoomedAsset}
              />
              <p className="text-xs sm:text-sm text-[#2B1F1B] leading-relaxed">
                Shows the step-by-step shopping journey from browsing flavors
                and choosing a 3- or 5-pack box to adding a personal gift note,
                checking out, and receiving an instant toast alert.
              </p>
            </div>
          </div>
        </motion.section>

        {/* 05. Competitors */}
        <motion.section
          id="competitors"
          onViewportEnter={() => setCurrentStepIdx(4)}
          viewport={{ amount: "some" }}
          className="scroll-mt-24 space-y-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#144E04]">
            — 05. COMPETITORS
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#000000]">
            Benchmarks &amp; positioning
          </h2>
          <p className="text-[#2B1F1B] leading-relaxed">
            Editorial snack brands often showcase strong packaging without
            flexible gift notes, while local gift stores sometimes lack clear
            order notifications and structured flavor comparisons.
          </p>
        </motion.section>

        {/* 06. Colors, Fonts & Style */}
        <motion.section
          id="style"
          onViewportEnter={() => setCurrentStepIdx(5)}
          viewport={{ amount: "some" }}
          className="scroll-mt-24 space-y-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#144E04]">
            — 06. COLORS, FONTS &amp; STYLE
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#000000]">
            Visual system &amp; tokens
          </h2>

          <div className="p-5 sm:p-6 rounded-3xl border border-gray-200/90 bg-[#F8FAFC]/80 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STYLE_GUIDE.colors.map((c) => (
                <div
                  key={c.hex}
                  className="p-3 rounded-2xl bg-[#FFFFFF] border border-gray-200/80 space-y-2.5"
                >
                  <div
                    className={`w-full h-14 rounded-xl ${
                      c.border ? "border border-gray-200" : ""
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                  <div>
                    <p className="text-xs font-bold text-[#000000] font-mono">
                      {c.hex}
                    </p>
                    <p className="text-[11px] font-semibold text-[#144E04] mt-0.5">
                      {c.name}
                    </p>
                    <p className="text-[10px] text-[#2B1F1B] mt-0.5">{c.usage}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-gray-200/70">
              {STYLE_GUIDE.typography.map((t) => (
                <div
                  key={t.font}
                  className="p-4 rounded-2xl bg-[#FFFFFF] border border-gray-200/80 flex items-center gap-3.5"
                >
                  <span
                    className={`text-3xl sm:text-4xl text-[#000000] select-none ${t.sampleClass}`}
                  >
                    Aa
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#000000]">{t.font}</p>
                    <p className="text-[11px] font-semibold text-[#144E04]">
                      {t.role}
                    </p>
                    <p className="text-[10px] text-[#2B1F1B]/70 mt-0.5">
                      {t.weights}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 07. Store Screens & Flows */}
        <motion.section
          id="screens"
          onViewportEnter={() => setCurrentStepIdx(6)}
          viewport={{ amount: "some" }}
          className="scroll-mt-24 space-y-8"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#144E04]">
              — 07. STORE SCREENS &amp; FLOWS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#000000]">
              5 Flavor Heroes, Flavours, My Box, Pick a Pack, Gift Note,
              Notification &amp; Our Story
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            {STORE_FLOW_PAGES.map((pg) => (
              <div key={pg.title} className="space-y-2.5">
                <CaseStudyAsset
                  src={pg.src}
                  alt={pg.title}
                  placeholderLabel={pg.route}
                  caption={pg.desc}
                  onZoom={setZoomedAsset}
                />
                <div>
                  <h3 className="text-xs font-bold text-[#000000]">{pg.title}</h3>
                  <p className="mt-0.5 text-[11px] text-[#2B1F1B] leading-relaxed">
                    {pg.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 08. Languages & Build Image */}
        <motion.section
          id="stack"
          onViewportEnter={() => setCurrentStepIdx(7)}
          viewport={{ amount: "some" }}
          className="scroll-mt-24 space-y-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#144E04]">
            — 08. LANGUAGES &amp; BUILD
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#000000]">
            Languages &amp; engineering stack
          </h2>

          <CaseStudyAsset
            src="/images/cashewly/stack-architecture.png"
            alt="Cashewly Languages & Build Stack"
            placeholderLabel="public/images/cashewly/stack-architecture.png"
            caption="Next.js App Router, TypeScript state contracts, Tailwind CSS, and Framer Motion."
            onZoom={setZoomedAsset}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LANGUAGES_AND_STACK.map((t) => (
              <div
                key={t.name}
                className="p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200/80 space-y-1"
              >
                <p className="text-sm font-bold text-[#000000]">{t.name}</p>
                <p className="text-[11px] font-semibold text-[#144E04]">
                  {t.role}
                </p>
                <p className="text-xs text-[#2B1F1B] leading-relaxed">
                  {t.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 09. Site Video & Takeaways */}
        <motion.section
          id="prototype"
          onViewportEnter={() => setCurrentStepIdx(8)}
          viewport={{ amount: "some" }}
          className="scroll-mt-24 space-y-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#144E04]">
                — 09. SITE VIDEO &amp; TAKEAWAYS
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#000000]">
                Live site walkthrough &amp; takeaways
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-gray-200 p-1 bg-[#F8FAFC] text-xs font-semibold">
              <button
                type="button"
                aria-pressed={videoMode === "youtube"}
                onClick={() => setVideoMode("youtube")}
                className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                  videoMode === "youtube"
                    ? "bg-[#144E04] text-[#FFFFFF]"
                    : "text-[#2B1F1B] hover:text-[#000000]"
                }`}
              >
                YouTube
              </button>
              <button
                type="button"
                aria-pressed={videoMode === "local"}
                onClick={() => {
                  setLocalVideoError(false);
                  setVideoMode("local");
                }}
                className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                  videoMode === "local"
                    ? "bg-[#144E04] text-[#FFFFFF]"
                    : "text-[#2B1F1B] hover:text-[#000000]"
                }`}
              >
                Local MP4
              </button>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-gray-200/90 bg-[#FFFFFF] shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
            {videoMode === "youtube" ? (
              <div className="w-full aspect-[1440/1024] min-h-[420px] bg-[#000000]">
                <iframe
                  title="Cashewly Live Site Video"
                  className="w-full h-full border-0 block"
                  src={YOUTUBE_EMBED_URL}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : !localVideoError ? (
              <video
                src={LIVE_VIDEO_SRC}
                controls
                playsInline
                onError={() => setLocalVideoError(true)}
                className="w-full h-auto block bg-[#000000]"
              />
            ) : (
              <div className="p-10 text-center space-y-3 bg-[#F8FAFC]">
                <PlayCircle className="w-6 h-6 text-[#144E04] mx-auto" />
                <p className="text-sm font-bold text-[#000000]">
                  Local video not found
                </p>
                <p className="text-xs font-mono text-gray-500">
                  public{LIVE_VIDEO_SRC}
                </p>
              </div>
            )}
          </div>

          <div className="p-6 rounded-3xl border border-gray-200/90 bg-[#FFFFFF] space-y-4">
            <p className="text-sm font-bold text-[#000000]">
              {currentPoll.question}
            </p>
            <div className="flex flex-wrap gap-2">
              {currentPoll.options.map((opt) => {
                const picked = selectedAnswers[pollStep] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={picked}
                    onClick={() =>
                      setSelectedAnswers((prev) => ({ ...prev, [pollStep]: opt }))
                    }
                    className={`px-4 py-2 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                      picked
                        ? "bg-[#144E04] text-[#FFFFFF] border-[#144E04]"
                        : "bg-[#FFFFFF] text-[#2B1F1B] border-gray-200 hover:border-[#144E04]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setPollStep((prev) => (prev + 1) % USABILITY_QUESTIONS.length)
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#144E04] text-[#FFFFFF] text-xs font-bold cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-7 sm:p-9 rounded-3xl bg-[#144E04] text-[#FFFFFF] space-y-3">
            <div className="flex items-center gap-2 text-green-100 font-bold text-xs uppercase tracking-wider">
              <Lightbulb className="w-4 h-4" />
              <span>What I Learned</span>
            </div>
            <p className="text-xl sm:text-2xl font-semibold leading-snug">
              When a physical packet anchors the story, gift notes, delivery
              slots, and reviews feel like one natural conversation.
            </p>
          </div>
        </motion.section>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {zoomedAsset && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={zoomedAsset.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedAsset(null)}
            className="fixed inset-0 z-50 bg-[#000000]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full bg-[#FFFFFF] rounded-3xl overflow-hidden shadow-2xl cursor-default"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
                <div>
                  <h3 className="text-sm font-bold text-[#000000]">
                    {zoomedAsset.alt}
                  </h3>
                  {zoomedAsset.caption && (
                    <p className="text-xs text-[#2B1F1B]">{zoomedAsset.caption}</p>
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Close enlarged view"
                  onClick={() => setZoomedAsset(null)}
                  className="w-9 h-9 rounded-full bg-[#F8FAFC] hover:bg-[#144E04] text-[#2B1F1B] hover:text-[#FFFFFF] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-h-[78vh] overflow-auto bg-[#F8FAFC] p-4 flex justify-center">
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

      {/* Floating Cashew Packet Mascot */}
      <motion.div
        layout
        className={`fixed bottom-24 z-40 max-w-[330px] sm:max-w-[385px] flex items-end gap-3 px-4 pointer-events-none ${
          activeStep.side === "left"
            ? "left-2 sm:left-8 flex-row"
            : "right-2 sm:right-28 flex-row-reverse"
        }`}
      >
        <div className="pointer-events-auto">
          <CashewPacketMascot
            mood={activeStep.mood}
            side={activeStep.side}
            onClick={() => speakStep(activeStep.mascotLine)}
          />
        </div>

        <div className="pointer-events-auto p-3.5 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-md border border-[#144E04]/20 shadow-[0_14px_34px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#144E04]">
              {activeStep.badge}
            </span>
            <button
              type="button"
              aria-pressed={!soundEnabled}
              onClick={toggleSound}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F8FAFC] border border-gray-200 text-[10px] font-semibold text-[#000000] cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-3 h-3" />
              ) : (
                <VolumeX className="w-3 h-3" />
              )}
              <span>{soundEnabled ? "Mute" : "Unmute"}</span>
            </button>
          </div>
          <p className="text-[12.5px] text-[#2B1F1B] leading-snug">
            {activeStep.mascotLine}
          </p>
          <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => speakStep(activeStep.mascotLine)}
              className="text-[11px] font-semibold text-[#2B1F1B] hover:text-[#000000] cursor-pointer"
            >
              Replay
            </button>
            <button
              type="button"
              onClick={() => jumpToStep(currentStepIdx + 1)}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#144E04] hover:underline cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </motion.div>
    </main>
  );
}