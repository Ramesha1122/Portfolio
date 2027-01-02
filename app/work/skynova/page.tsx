"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Volume2,
  VolumeX,
  Image as ImageIcon,
  Maximize2,
  X,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

interface StoryStep {
  id: string;
  badge: string;
  title: string;
  side: "left" | "right";
  mood: "happy" | "scanning" | "excited" | "celebrating";
  mascotLine: string;
}

const STORY_STEPS: StoryStep[] = [
  {
    id: "overview",
    badge: "01 — OVERVIEW",
    title: "Smart Self-Flying Drones",
    side: "right",
    mood: "happy",
    mascotLine:
      "Bzz-whirr! Hi, I’m Aero! Welcome to SkyNova — Hiruni’s smart drone website that makes flying work easier and safer!",
  },
  {
    id: "problem",
    badge: "02 — PROBLEM & IDEA",
    title: "Problem, Idea & 6 Questions",
    side: "left",
    mood: "scanning",
    mascotLine:
      "Checking other drone websites... beep! Too many hard words and messy menus! Hiruni wrote down the main problem, her idea, and 6 helpful questions.",
  },
  {
    id: "research",
    badge: "03 — RESEARCH & USERS",
    title: "David Miller & Emily Carter",
    side: "right",
    mood: "happy",
    mascotLine:
      "Meet our main users! Click between David Miller and Emily Carter’s cards — and see what four business workers need!",
  },
  {
    id: "journey",
    badge: "04 — USER FEELINGS & STEPS",
    title: "Empathy Map & User Steps",
    side: "left",
    mood: "scanning",
    mascotLine:
      "Look at the Empathy Map, User Stories, and the 5 steps a user takes from first visit to booking a demo!",
  },
  {
    id: "competitors",
    badge: "05 — OTHER COMPANIES",
    title: "DJI & Parrot",
    side: "right",
    mood: "scanning",
    mascotLine:
      "I checked DJI and Parrot! Watch their cards change or click any button to read about them!",
  },
  {
    id: "design-system",
    badge: "06 — COLORS, FONTS & STYLE",
    title: "Lime Green, Black & White",
    side: "left",
    mood: "excited",
    mascotLine:
      "Look at these nice colors! Bright #C0FF00 Lime Green, #000000 Black, and #FFFFFF White with Poppins and Alfa Slab One fonts!",
  },
  {
    id: "solutions",
    badge: "07 — SOLUTIONS & SCREENS",
    title: "4 Solutions & Final Screens",
    side: "right",
    mood: "excited",
    mascotLine:
      "See the 4 main design solutions and click any screen — Home, Features, About Us, or Contact — to view it big!",
  },
  {
    id: "principles",
    badge: "08 — DESIGN RULES & EASY USE",
    title: "8 Design Rules & 6 Easy-Use Checks",
    side: "left",
    mood: "happy",
    mascotLine:
      "Eight design rules and six easy-use checks make SkyNova clean, modern, and simple for everyone!",
  },
  {
    id: "prototype",
    badge: "09 — LIVE PROTOTYPE",
    title: "Try the SkyNova App",
    side: "right",
    mood: "celebrating",
    mascotLine:
      "Ready to fly! Try Hiruni’s live Figma prototype below and tell us what you think!",
  },
];

const HERO_SHOWCASE = [
  {
    id: "landing",
    label: "01. Home Page",
    src: "/images/skynova/landing-page.jpg",
    caption:
      "Smart Self-Flying Drones — showing a 99.8% safety score, 10K+ flights, 500km distance, and drone choices.",
  },
  {
    id: "features",
    label: "02. Features",
    src: "/images/skynova/features.jpg",
    caption:
      "Simple grid showing AI flying, 8K camera, obstacle sensors, strong GPS, and 4 easy flight steps.",
  },
  {
    id: "about",
    label: "03. About Us",
    src: "/images/skynova/about-us.jpg",
    caption:
      "Building the Future of Smart Drones — 2020–2026 company story, main values, and team leaders.",
  },
  {
    id: "contact",
    label: "04. Contact & Book Demo",
    src: "/images/skynova/contact.jpg",
    caption:
      "Easy demo booking page with direct team contact options and SkyNova office details.",
  },
];

const COMPETITOR_SHOWCASE = [
  {
    id: "dji",
    label: "01. DJI Review",
    sub: "Top Global Brand",
    src: "/images/skynova/competitor-dji.jpg",
    caption:
      "DJI — Famous brand with great drones, but the website has too much text, hard menus, and too many choices.",
  },
  {
    id: "parrot",
    label: "02. Parrot Review",
    sub: "Enterprise Security",
    src: "/images/skynova/competitor-parrot.jpg",
    caption:
      "Parrot — Safe and trusted business drones, but the website looks old and is less fun to use.",
  },
];

const PERSONA_SHEETS = [
  {
    id: "david",
    name: "David Miller",
    role: "Operations Manager • Age 35",
    src: "/images/skynova/persona-david-card.jpg",
    caption:
      'David Miller (Operations Manager, Chicago) — "I want to catch costly site-check mistakes and safety gaps before my team flies a drone over a live job site."',
  },
  {
    id: "emily",
    name: "Emily Carter",
    role: "Survey Engineer • Age 40",
    src: "/images/skynova/persona-emily-card.jpg",
    caption:
      'Emily Carter (Survey Engineer, New York) — "I want to spot mapping and data mistakes early before I rely on drone surveys for real engineering plans."',
  },
];

const RESPONSIBILITIES = [
  "User Research",
  "Competitor Review",
  "Page Structure",
  "User Flow",
  "Wireframes",
  "UI Design",
  "Design System",
  "Mobile & Web Layout",
  "Prototyping",
  "Easy-Access Design",
];

const HMW_QUESTIONS = [
  "How can we explain hard drone tech in simple and interesting words?",
  "How can we build user trust with a clean and modern website?",
  "How can we help users book a free demo in just a few clicks?",
  "How can we show tech details without confusing the user?",
  "How can we make SkyNova stand out from other drone companies?",
  "How can we make the website easy to read and use on both phones and computers?",
];

const RESEARCH_GOALS = [
  "Learn how people search for and check smart drones.",
  "Find out what details users need before booking a demo.",
  "Spot the problems users face on other drone websites.",
  "See how good page layout helps people understand faster.",
  "Find the most useful drone features for business buyers.",
  "Design a friendly website that makes hard tech simple and increases demo bookings.",
];

const PARTICIPANT_ROLES = [
  {
    role: "Construction Manager",
    points: [
      "Needs to watch building sites and track daily work.",
      "Wants exact results and safe flights.",
    ],
  },
  {
    role: "Survey Engineer",
    points: [
      "Needs exact maps and clear land data.",
      "Prefers drones with strong GPS and long battery life.",
    ],
  },
  {
    role: "Farm Advisor",
    points: [
      "Uses drones to check crops and farm fields.",
      "Needs easy controls and simple AI reports.",
    ],
  },
  {
    role: "Security Manager",
    points: [
      "Needs area safety checks and fast emergency help.",
      "Requires self-flying mode and night cameras.",
    ],
  },
];

const CORE_INSIGHTS = [
  "Users want to see clear business benefits before reading tech numbers.",
  "Trust signs like safety scores, user reviews, and awards build confidence.",
  "Big pictures and visual stories help people understand drones faster.",
];

const USER_STORIES = [
  "As a buyer, I want to quickly see what the drone can do so I know if it fits my business.",
  "As a business user, I want to compare key features easily so I can make a smart choice.",
  "As a first-time visitor, I want to book a product demo easily so I can learn more.",
];

const DESIGN_DIRECTION = [
  "Modern Tech Brand",
  "Future-Ready Style",
  "Dark Mode Screen",
  "Clean & Simple Layout",
  "Clear Text Order",
  "User-First Design",
  "Large Drone Photos",
  "Soft Glass Cards",
  "Same Style Everywhere",
  "Works on All Screens",
  "Easy for Everyone",
  "Built for Demo Bookings",
  "Clean Modern Fonts",
  "Soft Glow Accents",
  "Simple Menu",
];

const DESIGN_SOLUTIONS = [
  {
    num: "01",
    title: "Simple Top Menu",
    solution:
      "Used only four main pages (Home, Features, About Us, Contact) with one clear Book Demo button.",
    impact:
      "Stops confusion and helps users find what they need right away.",
  },
  {
    num: "02",
    title: "Visual Storytelling",
    solution:
      "Used big drone photos and real sky pictures instead of long blocks of text.",
    impact:
      "Helps users understand the product fast and enjoy looking at the page.",
  },
  {
    num: "03",
    title: "Step-by-Step Information",
    solution:
      "Put information in a clear order: Intro → Features → Speed & Safety → How It Works → Reviews → Book Demo.",
    impact:
      "Users learn about the drone step by step without feeling tired.",
  },
  {
    num: "04",
    title: "Clear Demo Buttons",
    solution:
      "Placed the Book Demo button in several helpful spots across the website.",
    impact:
      "Makes it easy for users to book a demo from anywhere on the page.",
  },
];

const DESIGN_PRINCIPLES = [
  {
    num: "01",
    title: "Visual Order",
    where:
      "Big main title on the home page, bright green buttons, bold numbers, and clear section titles.",
    why: "Guides the user’s eyes to the most important parts first.",
  },
  {
    num: "02",
    title: "Color Contrast",
    where:
      "White text on a dark background, with bright lime green (#C0FF00) for buttons and key numbers.",
    why: "Makes text easy to read and highlights main buttons.",
  },
  {
    num: "03",
    title: "Consistency",
    where:
      "Same menu on every page, matching button shapes, and the same colors and fonts throughout.",
    why: "Makes the whole website feel connected and easy to trust.",
  },
  {
    num: "04",
    title: "Grouping",
    where:
      "Feature titles stay close to their short text, and contact details are grouped in neat cards.",
    why: "Helps users understand related details quickly.",
  },
  {
    num: "05",
    title: "Neat Alignment",
    where:
      "Clean grid rows, even side spaces, and lined-up cards on every page.",
    why: "Gives the website a tidy and professional look.",
  },
  {
    num: "06",
    title: "Open Space",
    where: "Extra breathing room around titles, feature cards, and banners.",
    why: "Makes reading comfortable and keeps the screen uncluttered.",
  },
  {
    num: "07",
    title: "Repetition",
    where:
      "Rounded cards, lime green highlights, and matching button styles used again and again.",
    why: "Helps users learn how the site works very quickly.",
  },
  {
    num: "08",
    title: "Visual Balance",
    where:
      "Text on one side and drone images on the other, plus a balanced two-column Contact page.",
    why: "Makes every page look steady, clean, and well-planned.",
  },
];

const ACCESSIBILITY_ITEMS = [
  {
    num: "01",
    title: "High Color Contrast",
    detail:
      "White words on dark screens, with bright lime green used only for key buttons.",
    benefit: "Helps people with weak eyesight read easily.",
  },
  {
    num: "02",
    title: "Easy-to-Read Fonts",
    detail: "Big headings, clear body text, and good line spacing.",
    benefit: "Makes reading smooth on both computers and phones.",
  },
  {
    num: "03",
    title: "Clear Clickable Buttons",
    detail:
      "Main buttons use bright lime green and look the same on all pages.",
    benefit: "Users immediately see where to click.",
  },
  {
    num: "04",
    title: "Fits All Screen Sizes",
    detail:
      "Cards adjust to any screen and stack neatly on mobile phones.",
    benefit: "Works well on phones, tablets, and laptops.",
  },
  {
    num: "05",
    title: "Same Menu Everywhere",
    detail:
      "The top menu and Book Demo button stay in the same place on every page.",
    benefit: "Users never get lost while browsing.",
  },
  {
    num: "06",
    title: "Big Tap & Click Areas",
    detail:
      "Buttons and form boxes are large with plenty of space around them.",
    benefit: "Easy to tap with a finger or click with a mouse.",
  },
];

const IMPACT_POINTS = [
  "Turned hard drone technology into a simple and clear website experience.",
  "Made it much easier for users to find product features.",
  "Built a modern, trustworthy, and future-ready brand look.",
  "Increased demo clicks by placing clear buttons across the pages.",
  "Created a clean design that works smoothly for all users on any device.",
];

const PRODUCT_SCREENS = [
  {
    title: "01 — Home Page",
    src: "/images/skynova/landing-page.jpg",
    desc: "Main banner, safety numbers, 360° sensor view, and Falcon, Horizon, and Sentinel drone cards.",
  },
  {
    title: "02 — Platform Features",
    src: "/images/skynova/features.jpg",
    desc: "Clean grid showing AI flying, 8K camera, obstacle sensors, strong GPS, and 4 flight steps.",
  },
  {
    title: "03 — About Us",
    src: "/images/skynova/about-us.jpg",
    desc: "Company goals, 2020–2026 growth timeline, core values, and leadership team.",
  },
  {
    title: "04 — Contact & Book Demo",
    src: "/images/skynova/contact.jpg",
    desc: "Simple demo booking form with SkyNova office address, email, and phone cards.",
  },
];

const DEMO_POLL = [
  {
    question: "How easy was it to understand SkyNova from top to bottom?",
    options: [
      "Very clear right away",
      "Easy to follow",
      "Nice page order",
      "Want more tech details",
    ],
  },
  {
    question:
      "How well do the #C0FF00 Lime Green buttons stand out on the dark background?",
    options: [
      "Easy to see right away",
      "Very modern & clean",
      "Good color balance",
      "Prefer a lighter theme",
    ],
  },
  {
    question: "Which part builds the most trust for drone buyers?",
    options: [
      "99.8% Safety & Flight Stats",
      "Competitor Comparison",
      "2020–2026 Company Timeline",
      "Customer Reviews",
    ],
  },
];

interface ZoomedAsset {
  src: string;
  alt: string;
  caption?: string;
}

/** Polished Editorial User Groups with Staggered Downward Reveal */
function UserGroupsCascade({
  groups,
}: {
  groups: { role: string; points: string[] }[];
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.14,
            delayChildren: 0.06,
          },
        },
      }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
    >
      {groups.map((p, index) => (
        <motion.div
          key={p.role}
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.52,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
          className="group rounded-2xl bg-gradient-to-b from-[#F8FAFC] to-white border border-gray-200/85 hover:border-[#0B3B68]/40 p-5 transition-all duration-300 hover:shadow-[0_10px_28px_rgba(11,59,104,0.06)]"
        >
          <div className="flex items-center gap-3 pb-3 border-b border-gray-200/70">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0B3B68]/10 text-[#0B3B68] text-xs font-extrabold font-mono group-hover:bg-[#0B3B68] group-hover:text-white transition-colors duration-300">
              0{index + 1}
            </span>
            <p className="text-sm font-bold text-[#111111] tracking-tight">
              {p.role}
            </p>
          </div>

          <ul className="mt-3.5 space-y-2 text-xs text-gray-600 leading-relaxed">
            {p.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B3B68] shrink-0 mt-1.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </motion.div>
  );
}

/** Image Frame: Supports Normal Aspect Ratio (Hero) & Full-Page Height (Case Study Assets) */
function SkyNovaAsset({
  src,
  alt,
  aspectClass = "aspect-16/10",
  placeholderLabel,
  caption,
  fullPage = true,
  onZoom,
}: {
  src: string;
  alt: string;
  aspectClass?: string;
  placeholderLabel?: string;
  caption?: string;
  fullPage?: boolean;
  onZoom?: (asset: ZoomedAsset) => void;
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  return (
    <div
      onClick={() => {
        if (!hasError && onZoom) {
          onZoom({ src, alt, caption });
        }
      }}
      className={`group relative w-full ${
        fullPage ? "" : aspectClass
      } rounded-2xl border border-gray-200/90 bg-[#0B0D0F] overflow-hidden shadow-[0_10px_30px_rgba(11,59,104,0.06)] ${
        !hasError && onZoom ? "cursor-zoom-in" : ""
      }`}
    >
      {!hasError ? (
        <>
          <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className={
              fullPage
                ? "w-full h-auto max-w-full block transition-transform duration-500 group-hover:scale-[1.01]"
                : "w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            }
          />
          {onZoom && (
            <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#0B3B68]/90 border border-white/25 text-white text-[10px] font-bold flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md backdrop-blur-xs">
              <Maximize2 className="w-3 h-3" />
              <span>Click to make bigger</span>
            </div>
          )}
        </>
      ) : (
        <div
          className={`w-full ${
            fullPage ? "aspect-16/10" : "h-full"
          } flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#F8FAFC] to-gray-100/80`}
        >
          <div className="w-10 h-10 rounded-xl bg-[#0B3B68]/10 text-[#0B3B68] flex items-center justify-center mb-2.5">
            <ImageIcon className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-[#111111]">{alt}</p>
          <p className="mt-1 text-[11px] font-mono text-gray-500">
            public{src}
          </p>
          {placeholderLabel && (
            <span className="mt-2 px-2.5 py-0.5 rounded-full bg-white border border-gray-200 text-[10px] text-gray-500">
              Best size: {placeholderLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/** Exact Original Super-Cute Chibi Mini-Drone Mascot Character (Green & Lime) */
function AeroCuteDrone({
  mood = "happy",
  side = "right",
  onClick,
}: {
  mood?: "happy" | "scanning" | "excited" | "celebrating";
  side?: "left" | "right";
  onClick?: () => void;
}) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 150);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.09 }}
      whileTap={{ scale: 0.93 }}
      title="Click Aero to hear his voice"
      animate={{
        y:
          mood === "excited" || mood === "celebrating"
            ? [0, -9, 0]
            : [0, -4.5, 0],
        rotate:
          mood === "scanning"
            ? [-5, 5, -5]
            : side === "left"
            ? [4, 8, 4]
            : [-4, -8, -4],
      }}
      transition={{
        repeat: Infinity,
        duration: mood === "excited" ? 1.35 : 2.6,
        ease: "easeInOut",
      }}
      className="relative w-24 h-22 select-none shrink-0 cursor-pointer"
    >
      <AnimatePresence mode="wait">
        {mood === "scanning" && (
          <motion.span
            key="scan-badge"
            initial={{ opacity: 0, scale: 0.6, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="absolute -top-1.5 right-0 px-2 py-0.5 rounded-full bg-[#111111] border border-[#C0FF00] text-[#C0FF00] text-[9px] font-extrabold tracking-wider shadow-sm z-20"
          >
            SCAN
          </motion.span>
        )}
        {(mood === "excited" || mood === "celebrating") && (
          <motion.span
            key="ai-badge"
            initial={{ opacity: 0, scale: 0.6, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="absolute -top-1.5 right-0 w-6 h-6 rounded-full bg-[#C0FF00] border border-[#111111] text-[#111111] text-[10px] font-black flex items-center justify-center shadow-sm z-20"
          >
            ★
          </motion.span>
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 140 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_14px_rgba(21,128,61,0.18)]"
      >
        <path
          d="M70 30C70 22 73 17 77 14"
          stroke="#15803D"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <motion.circle
          cx="78"
          cy="13"
          r="4.5"
          fill="#C0FF00"
          stroke="#15803D"
          strokeWidth="1.6"
          animate={{ scale: [0.9, 1.2, 0.9] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
        />

        <path
          d="M42 54C32 48 25 44 19 42"
          stroke="#15803D"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M98 54C108 48 115 44 121 42"
          stroke="#15803D"
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        <circle cx="19" cy="40" r="5" fill="#15803D" />
        <circle cx="121" cy="40" r="5" fill="#15803D" />

        <motion.ellipse
          cx="19"
          cy="34"
          rx="16"
          ry="3"
          fill="#C0FF00"
          stroke="#15803D"
          strokeWidth="1.3"
          animate={{ scaleX: [1, 0.2, 1] }}
          style={{ originX: "19px", originY: "34px" }}
          transition={{ repeat: Infinity, duration: 0.13, ease: "linear" }}
        />
        <motion.ellipse
          cx="121"
          cy="34"
          rx="16"
          ry="3"
          fill="#C0FF00"
          stroke="#15803D"
          strokeWidth="1.3"
          animate={{ scaleX: [0.2, 1, 0.2] }}
          style={{ originX: "121px", originY: "34px" }}
          transition={{ repeat: Infinity, duration: 0.13, ease: "linear" }}
        />

        <path
          d="M52 86C48 93 45 97 41 98"
          stroke="#15803D"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M88 86C92 93 95 97 99 98"
          stroke="#15803D"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <rect x="35" y="96" width="14" height="4.5" rx="2.25" fill="#15803D" />
        <rect x="91" y="96" width="14" height="4.5" rx="2.25" fill="#15803D" />

        <rect
          x="36"
          y="30"
          width="68"
          height="58"
          rx="28"
          fill="#FFFFFF"
          stroke="#15803D"
          strokeWidth="2.6"
        />

        <path
          d="M44 41C49 33 59 30 70 30C81 30 91 33 96 41"
          stroke="#C0FF00"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <rect
          x="44"
          y="42"
          width="52"
          height="34"
          rx="17"
          fill="#0B0D0F"
        />

        <ellipse cx="51" cy="65" rx="4.2" ry="2.4" fill="#FF7B9C" opacity="0.65" />
        <ellipse cx="89" cy="65" rx="4.2" ry="2.4" fill="#FF7B9C" opacity="0.65" />

        {blink ? (
          <>
            <path
              d="M52 58C54.5 55.5 58.5 55.5 61 58"
              stroke="#C0FF00"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M79 58C81.5 55.5 85.5 55.5 88 58"
              stroke="#C0FF00"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <g>
              <circle
                cx={side === "left" ? "58" : "56"}
                cy="57"
                r="6.2"
                fill="#FFFFFF"
              />
              <circle
                cx={side === "left" ? "59" : "56.5"}
                cy="57"
                r="3.6"
                fill="#0B0D0F"
              />
              <circle
                cx={side === "left" ? "60.2" : "57.8"}
                cy="55.2"
                r="1.6"
                fill="#C0FF00"
              />
              <circle
                cx={side === "left" ? "57.5" : "55"}
                cy="58.5"
                r="0.9"
                fill="#FFFFFF"
              />
            </g>

            <g>
              <circle
                cx={side === "left" ? "84" : "82"}
                cy="57"
                r="6.2"
                fill="#FFFFFF"
              />
              <circle
                cx={side === "left" ? "85" : "82.5"}
                cy="57"
                r="3.6"
                fill="#0B0D0F"
              />
              <circle
                cx={side === "left" ? "86.2" : "83.8"}
                cy="55.2"
                r="1.6"
                fill="#C0FF00"
              />
              <circle
                cx={side === "left" ? "83.5" : "81"}
                cy="58.5"
                r="0.9"
                fill="#FFFFFF"
              />
            </g>
          </>
        )}

        <path
          d="M66 64.5C67.5 67 69.5 67 70 65.2C70.5 67 72.5 67 74 64.5"
          stroke="#C0FF00"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <circle
          cx="70"
          cy="83"
          r="4.2"
          fill="#15803D"
          stroke="#C0FF00"
          strokeWidth="1.2"
        />
        <circle cx="70" cy="83" r="1.6" fill="#C0FF00" />
      </svg>
    </motion.div>
  );
}

const SKY_NOVA_DESIGN_URL =
  "https://www.figma.com/design/W2GG9V5QBTJ9OsTlpaZRLK/SkyNova?node-id=3-4&t=uqg4anDOprb585p0-1";

const SKY_NOVA_PROTOTYPE_URL =
  "https://www.figma.com/proto/W2GG9V5QBTJ9OsTlpaZRLK/SkyNova?node-id=105-13&t=rCF1N33nDfnFi1f3-1&scaling=scale-down&content-scaling=fixed&page-id=3%3A4&starting-point-node-id=55%3A490";

const SKY_NOVA_EMBED_SRC =
  "https://embed.figma.com/proto/W2GG9V5QBTJ9OsTlpaZRLK/SkyNova?node-id=105-13&starting-point-node-id=55%3A490&scaling=scale-down-width&content-scaling=fixed&embed-host=share";

export default function SkyNovaCaseStudy() {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [selectedHeroIdx, setSelectedHeroIdx] = useState(0);
  const [heroAutoPlay, setHeroAutoPlay] = useState(true);

  const [selectedCompIdx, setSelectedCompIdx] = useState(0);
  const [compAutoPlay, setCompAutoPlay] = useState(true);

  const [personaIdx, setPersonaIdx] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [zoomedAsset, setZoomedAsset] = useState<ZoomedAsset | null>(null);
  const [maleVoice, setMaleVoice] = useState<SpeechSynthesisVoice | null>(
    null
  );

  const [pollStep, setPollStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, string>
  >({});

  const activeStep = STORY_STEPS[currentStepIdx];
  const activeHero = HERO_SHOWCASE[selectedHeroIdx];
  const activeComp = COMPETITOR_SHOWCASE[selectedCompIdx];
  const activePersona = PERSONA_SHEETS[personaIdx];
  const currentPoll = DEMO_POLL[pollStep];

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const pickCuteMaleVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;

      const preferredMaleNames = [
        "Microsoft Guy Online (Natural)",
        "Microsoft Christopher Online (Natural)",
        "Microsoft Eric Online (Natural)",
        "Microsoft Ryan Online (Natural)",
        "Google UK English Male",
        "Daniel",
        "Alex",
        "Arthur",
        "Matthew",
        "Male",
      ];

      let chosen: SpeechSynthesisVoice | undefined;
      for (const name of preferredMaleNames) {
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

      if (chosen) setMaleVoice(chosen);
    };

    pickCuteMaleVoice();
    window.speechSynthesis.onvoiceschanged = pickCuteMaleVoice;
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedAsset(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!heroAutoPlay) return;
    const timer = setInterval(() => {
      setSelectedHeroIdx((prev) => (prev + 1) % HERO_SHOWCASE.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroAutoPlay]);

  useEffect(() => {
    if (!compAutoPlay) return;
    const timer = setInterval(() => {
      setSelectedCompIdx((prev) => (prev + 1) % COMPETITOR_SHOWCASE.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [compAutoPlay]);

  const speakDroneStep = useCallback(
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

          const rotorOsc = ctx.createOscillator();
          const rotorGain = ctx.createGain();
          const filter = ctx.createBiquadFilter();

          rotorOsc.type = "triangle";
          rotorOsc.frequency.setValueAtTime(175, now);
          rotorOsc.frequency.exponentialRampToValueAtTime(350, now + 0.16);
          rotorOsc.frequency.exponentialRampToValueAtTime(220, now + 0.34);

          filter.type = "lowpass";
          filter.frequency.setValueAtTime(680, now);

          rotorGain.gain.setValueAtTime(0.001, now);
          rotorGain.gain.exponentialRampToValueAtTime(0.085, now + 0.12);
          rotorGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

          rotorOsc.connect(filter);
          filter.connect(rotorGain);
          rotorGain.connect(ctx.destination);

          rotorOsc.start(now);
          rotorOsc.stop(now + 0.36);

          const playBeep = (start: number, freq: number) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, start);
            osc.frequency.exponentialRampToValueAtTime(
              freq * 1.25,
              start + 0.06
            );

            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(0.06, start + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.065);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(start);
            osc.stop(start + 0.07);
          };

          playBeep(now + 0.18, 1500);
          playBeep(now + 0.26, 1920);
        }
      } catch {
        // Ignore audio restrictions
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        if (maleVoice) {
          utterance.voice = maleVoice;
        }
        utterance.rate = 1.05;
        utterance.pitch = 1.16;
        utterance.volume = 0.95;

        setTimeout(() => {
          window.speechSynthesis.speak(utterance);
        }, 280);
      }
    },
    [soundEnabled, maleVoice]
  );

  useEffect(() => {
    if (soundEnabled) {
      speakDroneStep(activeStep.mascotLine);
    } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [currentStepIdx, soundEnabled, activeStep.mascotLine, speakDroneStep]);

  useEffect(() => {
    const unlockAudio = () => {
      if (soundEnabled) {
        speakDroneStep(activeStep.mascotLine);
      }
      window.removeEventListener("pointerdown", unlockAudio);
    };
    window.addEventListener("pointerdown", unlockAudio);
    return () => window.removeEventListener("pointerdown", unlockAudio);
  }, [soundEnabled, activeStep.mascotLine, speakDroneStep]);

  const jumpToStep = (idx: number) => {
    setCurrentStepIdx(idx);
    const target = document.getElementById(STORY_STEPS[idx].id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="min-h-screen bg-white text-[#111111] pb-48 relative">
      <div className="max-w-3xl mx-auto px-6 pt-10 pb-6 flex items-center justify-between">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#0B3B68] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Selected Work
        </Link>

        <div className="flex items-center gap-4">
          <a
            href={SKY_NOVA_DESIGN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0B3B68] hover:underline"
          >
            <span>Figma Design</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={SKY_NOVA_PROTOTYPE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0B3B68] hover:underline"
          >
            <span>Figma Prototype</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <header className="max-w-3xl mx-auto px-6 pt-2 pb-14">
        <div className="space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.15]">
              <span className="text-[#0B3B68]">Sky Nova</span> — Designing the
              Future of Smart Self-Flying Drones
            </h1>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3.5 py-1 rounded-full bg-[#0B3B68] text-white text-xs font-semibold">
                SkyNova Web Platform
              </span>
              <span className="px-3.5 py-1 rounded-full bg-white border border-gray-200 text-[#111111] text-xs font-medium">
                Smart AI Drone UI/UX Design
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200/80">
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
                YEAR
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">2026</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                COMPANY
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">
                Self - Initiated
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                TOOLS
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">
                Figma, Canva
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeHero.id}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.3 }}
              >
                <SkyNovaAsset
                  src={activeHero.src}
                  alt={activeHero.label}
                  aspectClass="aspect-16/10"
                  fullPage={false}
                  placeholderLabel="1600 × 1000 px"
                  caption={activeHero.caption}
                  onZoom={setZoomedAsset}
                />
              </motion.div>
            </AnimatePresence>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {HERO_SHOWCASE.map((item, idx) => {
                const isSelected = selectedHeroIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setHeroAutoPlay(false);
                      setSelectedHeroIdx(idx);
                    }}
                    className={`relative overflow-hidden p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#0B3B68] bg-[#0B3B68]/5 ring-1 ring-[#0B3B68]"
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
                        transition={{ duration: 4.5, ease: "linear" }}
                        className="absolute bottom-0 left-0 h-[2.5px] bg-[#0B3B68]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="pl-3.5 border-l-2 border-[#0B3B68] text-xs text-gray-500 leading-relaxed">
                {activeHero.caption}
              </p>
              {!heroAutoPlay && (
                <button
                  type="button"
                  onClick={() => setHeroAutoPlay(true)}
                  className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#0B3B68] hover:underline cursor-pointer"
                >
                  Auto-play
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 space-y-24">
        {/* 01. Overview & Responsibility */}
        <motion.section
          id="overview"
          onViewportEnter={() => setCurrentStepIdx(0)}
          viewport={{ amount: 0.35 }}
          className="scroll-mt-24 space-y-5"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#15803D]">
            — 01. OVERVIEW
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Project Overview &amp; My Work
          </h2>
          <p className="text-gray-600 leading-relaxed">
            SkyNova is a concept website for smart self-flying drones. It uses
            AI and safe flight tools to help companies and workers finish sky
            tasks faster and more safely.
          </p>
          <p className="text-gray-600 leading-relaxed">
            This project builds a clean, modern, and easy-to-use website that
            explains AI flying and business drone tools in a simple way.
          </p>

          <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-gray-200/80 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0B3B68]">
              My Work
            </p>
            <div className="flex flex-wrap gap-2">
              {RESPONSIBILITIES.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-medium text-gray-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 02. Defining the Problem & Opportunity */}
        <motion.section
          id="problem"
          onViewportEnter={() => setCurrentStepIdx(1)}
          viewport={{ amount: 0.25 }}
          className="scroll-mt-24 space-y-6"
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#15803D]">
              — 02. PROBLEM &amp; NEW IDEA
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              Finding main user problems and new ideas
            </h2>
          </div>

          <div className="pl-5 border-l-4 border-[#0B3B68] py-1 space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
              The Problem
            </h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              Companies looking for smart drones want to quickly understand what
              the drone can do, compare features, and book a demo. However, many
              drone websites have too much hard tech text, poor page order, and
              confusing menus, so visitors leave early.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
            <div className="border-t-2 border-[#0B3B68] pt-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
                My Idea
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                I believe showing AI drone tech on a clean, friendly website
                will help users understand faster, build trust, and increase demo
                bookings.
              </p>
            </div>

            <div className="border-t-2 border-gray-300 pt-4 space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
                Main Value
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                SkyNova helps businesses make hard sky work simple with smart
                self-flying drones, turning site checks and land mapping into
                faster, safer daily tasks.
              </p>
            </div>
          </div>

          <div className="pt-2 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
              6 Key Questions
            </h3>
            <div className="divide-y divide-gray-100 border-y border-gray-100">
              {HMW_QUESTIONS.map((q, idx) => (
                <div
                  key={idx}
                  className="py-3 flex items-start gap-3.5 text-xs sm:text-sm text-gray-700 leading-relaxed"
                >
                  <span className="text-xs font-bold font-mono text-[#0B3B68] shrink-0 pt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{q}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 03. Research & User Personas */}
        <motion.section
          id="research"
          onViewportEnter={() => setCurrentStepIdx(2)}
          viewport={{ amount: 0.2 }}
          className="scroll-mt-24 space-y-10"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#15803D]">
              — 03. RESEARCH &amp; USERS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Learning how businesses choose smart drones
            </h2>
            <p className="text-gray-600 leading-relaxed">
              I studied what business users need, how they make buying choices,
              and how they use websites across four job roles:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-1">
            <div className="border-t-2 border-[#0B3B68] pt-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
                Research Goals
              </h3>
              <ol className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
                {RESEARCH_GOALS.map((g, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[11px] font-bold font-mono text-[#0B3B68] shrink-0 mt-0.5">
                      0{i + 1}
                    </span>
                    <span>{g}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t-2 border-[#0B3B68] pt-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
                  Main Findings
                </h3>
                <ul className="space-y-3.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {CORE_INSIGHTS.map((ins, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0B3B68] shrink-0 mt-0.5" />
                      <span>{ins}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pl-4 border-l-2 border-[#0B3B68] py-1 text-xs text-gray-700 leading-relaxed">
                <strong className="text-[#0B3B68] block mb-0.5">
                  Key Lesson
                </strong>
                Clear pictures and real business results work much better than
                long tech numbers at first glance.
              </div>
            </div>
          </div>

          {/* Polished User Groups with Staggered Downward Reveal */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
              User Groups
            </h3>
            <UserGroupsCascade groups={PARTICIPANT_ROLES} />
          </div>

          {/* User Personas */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#111111]">
                  User Profiles (Click Image to Make Bigger)
                </h3>
                <p className="text-xs text-gray-500">
                  Switch between our two main user profile cards
                </p>
              </div>

              <div className="inline-flex p-1 rounded-full bg-[#F8FAFC] border border-gray-200">
                {PERSONA_SHEETS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPersonaIdx(idx)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      personaIdx === idx
                        ? "bg-[#0B3B68] text-white shadow-xs"
                        : "text-gray-600 hover:text-[#0B3B68]"
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activePersona.id}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.25 }}
                className="space-y-2.5"
              >
                <SkyNovaAsset
                  src={activePersona.src}
                  alt={`${activePersona.name} — User Profile`}
                  fullPage
                  placeholderLabel="1600 × 1000 px"
                  caption={activePersona.caption}
                  onZoom={setZoomedAsset}
                />
                <p className="pl-3.5 border-l-2 border-[#0B3B68] text-xs text-gray-500 leading-relaxed">
                  {activePersona.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>

        {/* 04. Empathy Map, User Stories & User Journey Map */}
        <motion.section
          id="journey"
          onViewportEnter={() => setCurrentStepIdx(3)}
          viewport={{ amount: 0.2 }}
          className="scroll-mt-24 space-y-10"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#15803D]">
              — 04. EMPATHY MAP, USER STORIES &amp; USER STEPS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Following user feelings from first visit to booking a demo
            </h2>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
                Empathy Map
              </h3>
              <span className="text-[10px] font-semibold text-gray-400">
                Click image to view big
              </span>
            </div>
            <SkyNovaAsset
              src="/images/skynova/empathy-map.jpg"
              alt="SkyNova Empathy Map (Says, Thinks, Does, Feels)"
              fullPage
              placeholderLabel="1600 × 1000 px"
              caption="Empathy Map showing what business drone buyers Say, Think, Do, and Feel."
              onZoom={setZoomedAsset}
            />
          </div>

          <div className="border-t-2 border-[#0B3B68] pt-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
              User Stories
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
              {USER_STORIES.map((story, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[#0B3B68] font-bold">•</span>
                  <span>{story}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
                User Journey Map
              </h3>
              <span className="text-[10px] font-semibold text-gray-400">
                Click image to view big
              </span>
            </div>
            <SkyNovaAsset
              src="/images/skynova/user-journey-map.jpg"
              alt="SkyNova 5-Step User Journey Map (First Visit to Final Choice)"
              fullPage
              placeholderLabel="1600 × 1000 px"
              caption="5-Step User Journey Map from First Visit, Checking Features, Comparing Drones, Contacting Us, to Final Choice."
              onZoom={setZoomedAsset}
            />
          </div>
        </motion.section>

        {/* 05. Competitor Analysis (DJI & Parrot) */}
        <motion.section
          id="competitors"
          onViewportEnter={() => setCurrentStepIdx(4)}
          viewport={{ amount: 0.25 }}
          className="scroll-mt-24 space-y-6"
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#15803D]">
              — 05. OTHER DRONE COMPANIES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              Reviewing DJI and Parrot
            </h2>
            <p className="mt-2 text-gray-600 leading-relaxed">
              To see how drone brands show their products and design their
              websites, I checked DJI and Parrot:
            </p>
          </div>

          <div className="space-y-3">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeComp.id}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.3 }}
              >
                <SkyNovaAsset
                  src={activeComp.src}
                  alt={activeComp.label}
                  fullPage
                  placeholderLabel="1600 × 1000 px"
                  caption={activeComp.caption}
                  onZoom={setZoomedAsset}
                />
              </motion.div>
            </AnimatePresence>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {COMPETITOR_SHOWCASE.map((item, idx) => {
                const isSelected = selectedCompIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCompAutoPlay(false);
                      setSelectedCompIdx(idx);
                    }}
                    className={`relative overflow-hidden p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#0B3B68] bg-[#0B3B68]/5 ring-1 ring-[#0B3B68]"
                        : "border-gray-200 bg-white hover:border-gray-400"
                    }`}
                  >
                    <p className="text-xs font-bold text-[#111111] truncate">
                      {item.label}
                    </p>
                    <p className="text-[10px] text-gray-400 truncate mt-0.5">
                      {item.sub}
                    </p>
                    {isSelected && compAutoPlay && (
                      <motion.div
                        key={`comp-progress-${idx}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4.5, ease: "linear" }}
                        className="absolute bottom-0 left-0 h-[2.5px] bg-[#0B3B68]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="pl-3.5 border-l-2 border-[#0B3B68] text-xs text-gray-500 leading-relaxed">
                {activeComp.caption}
              </p>
              {!compAutoPlay && (
                <button
                  type="button"
                  onClick={() => setCompAutoPlay(true)}
                  className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#0B3B68] hover:underline cursor-pointer"
                >
                  Auto-play
                </button>
              )}
            </div>
          </div>

          <div className="pl-5 border-l-4 border-[#0B3B68] py-1 space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
              Main Design Goal
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#111111] leading-relaxed">
              Build a clean, modern website that clearly explains SkyNova’s
              smart AI drones, earns user trust, and helps visitors book a
              free product demo easily.
            </p>
          </div>
        </motion.section>

        {/* 06. Color Palette, Typography & Design Direction */}
        <motion.section
          id="design-system"
          onViewportEnter={() => setCurrentStepIdx(5)}
          viewport={{ amount: 0.25 }}
          className="scroll-mt-24 space-y-6"
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#15803D]">
              — 06. COLORS, FONTS &amp; STYLE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
              Colors, Fonts &amp; Design Style
            </h2>
          </div>

          <div className="p-5 sm:p-6 rounded-3xl border border-gray-200/90 bg-[#F8FAFC] space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3.5 rounded-2xl bg-white border border-gray-200/80 space-y-2.5">
                <div
                  className="w-full h-24 rounded-xl"
                  style={{ backgroundColor: "#C0FF00" }}
                />
                <div>
                  <p className="text-xs font-bold font-mono text-[#111111]">
                    #C0FF00
                  </p>
                  <p className="text-[11px] font-semibold text-[#0B3B68]">
                    Bright Lime Green
                  </p>
                  <p className="text-[10px] text-gray-500">
                    Main buttons, highlights &amp; key flight numbers
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-gray-200/80 space-y-2.5">
                <div
                  className="w-full h-24 rounded-xl"
                  style={{ backgroundColor: "#000000" }}
                />
                <div>
                  <p className="text-xs font-bold font-mono text-[#111111]">
                    #000000
                  </p>
                  <p className="text-[11px] font-semibold text-[#0B3B68]">
                    Deep Black
                  </p>
                  <p className="text-[10px] text-gray-500">
                    Modern dark screen background
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white border border-gray-200/80 space-y-2.5">
                <div
                  className="w-full h-24 rounded-xl border border-gray-200"
                  style={{ backgroundColor: "#FFFFFF" }}
                />
                <div>
                  <p className="text-xs font-bold font-mono text-[#111111]">
                    #FFFFFF
                  </p>
                  <p className="text-[11px] font-semibold text-[#0B3B68]">
                    Clean White
                  </p>
                  <p className="text-[10px] text-gray-500">
                    Clear titles &amp; easy reading on dark screens
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-200/70">
              <div className="p-4 rounded-2xl bg-white border border-gray-200/80 flex items-center gap-4">
                <span className="text-3xl sm:text-4xl font-sans font-bold text-[#111111] select-none">
                  Aa
                </span>
                <div>
                  <p className="text-sm font-bold text-[#111111]">Poppins</p>
                  <p className="text-[11px] font-semibold text-[#0B3B68]">
                    Main Headings &amp; Body Font
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    Bold • SemiBold • Medium • Regular
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-gray-200/80 flex items-center gap-4">
                <span className="text-3xl sm:text-4xl font-serif font-black text-[#111111] select-none">
                  Aa
                </span>
                <div>
                  <p className="text-sm font-bold text-[#111111]">
                    Alfa Slab One
                  </p>
                  <p className="text-[11px] font-semibold text-[#0B3B68]">
                    Bold Display Accent Font
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    Strong Geometric Title Font
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
              Design Style Words
            </h3>
            <div className="flex flex-wrap gap-2">
              {DESIGN_DIRECTION.map((dir) => (
                <span
                  key={dir}
                  className="px-3 py-1 rounded-full bg-[#F8FAFC] border border-gray-200 text-xs font-medium text-gray-700"
                >
                  {dir}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 07. Design Solutions & Final Product Screens */}
        <motion.section
          id="solutions"
          onViewportEnter={() => setCurrentStepIdx(6)}
          viewport={{ amount: 0.15 }}
          className="scroll-mt-24 space-y-10"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#15803D]">
              — 07. SOLUTIONS &amp; FINAL SCREENS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Four main solutions &amp; final screens
            </h2>
          </div>

          <div className="divide-y divide-gray-200/80 border-t border-b border-gray-200/80">
            {DESIGN_SOLUTIONS.map((sol) => (
              <div
                key={sol.num}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
              >
                <div className="sm:col-span-4 flex items-center gap-3">
                  <span className="text-xs font-bold font-mono text-[#0B3B68]">
                    {sol.num}
                  </span>
                  <h3 className="text-sm font-bold text-[#111111]">
                    {sol.title}
                  </h3>
                </div>
                <div className="sm:col-span-8 space-y-1.5">
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    <strong className="text-[#111111] font-semibold">
                      Solution:
                    </strong>{" "}
                    {sol.solution}
                  </p>
                  <p className="text-xs text-[#0B3B68] font-medium leading-relaxed">
                    <strong>Result:</strong> {sol.impact}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              FINAL PRODUCT SCREENS (CLICK TO MAKE BIGGER)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
              {PRODUCT_SCREENS.map((screen) => (
                <div key={screen.title} className="space-y-2.5">
                  <SkyNovaAsset
                    src={screen.src}
                    alt={screen.title}
                    fullPage
                    placeholderLabel="1440 px full page"
                    caption={screen.desc}
                    onZoom={setZoomedAsset}
                  />
                  <div className="text-center pt-1">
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
        </motion.section>

        {/* 08. Design Principles, Accessibility Considerations & Impact */}
        <motion.section
          id="principles"
          onViewportEnter={() => setCurrentStepIdx(7)}
          viewport={{ amount: 0.2 }}
          className="scroll-mt-24 space-y-12"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#15803D]">
              — 08. DESIGN RULES &amp; EASY USE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Eight Design Rules &amp; Six Easy-Use Checks
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t-2 border-[#0B3B68] pt-6">
            {DESIGN_PRINCIPLES.map((p) => (
              <div
                key={p.num}
                className="pb-5 border-b border-gray-100 space-y-2"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-bold font-mono text-[#0B3B68]">
                    {p.num}
                  </span>
                  <h3 className="text-sm font-bold text-[#111111]">{p.title}</h3>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  <strong className="text-[#111111] font-semibold">
                    Where Used:
                  </strong>{" "}
                  {p.where}
                </p>
                <p className="text-xs text-[#0B3B68] font-medium leading-relaxed">
                  <strong>Why:</strong> {p.why}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B3B68]">
              Easy-Use &amp; Accessibility Checks
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 border-t border-gray-200 pt-5">
              {ACCESSIBILITY_ITEMS.map((item) => (
                <div
                  key={item.num}
                  className="pl-3.5 border-l-2 border-[#0B3B68]/35 space-y-1.5"
                >
                  <p className="text-xs sm:text-sm font-bold text-[#111111]">
                    <span className="font-mono text-[#0B3B68] mr-1.5">
                      {item.num}
                    </span>
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.detail}
                  </p>
                  <p className="text-xs font-medium text-[#0B3B68]">
                    Benefit: {item.benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-7 sm:p-8 rounded-3xl bg-[#0B3B68] text-white space-y-4">
            <div className="flex items-center gap-2 text-sky-200 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Project Results</span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-blue-50">
              {IMPACT_POINTS.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* 09. Interactive Prototype + Usability Poll */}
        <motion.section
          id="prototype"
          onViewportEnter={() => setCurrentStepIdx(8)}
          viewport={{ amount: 0.15 }}
          className="scroll-mt-24 space-y-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#15803D]">
                — 09. LIVE PROTOTYPE
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Try the live SkyNova app
              </h2>
            </div>

            <a
              href={SKY_NOVA_PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B3B68] text-white text-xs font-bold hover:opacity-90 transition-opacity"
            >
              <span>Open in Figma</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-3xl overflow-hidden border border-gray-200/90 bg-[#0B0D0F] shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
            <div className="aspect-16/10 w-full bg-[#0B0D0F]">
              <iframe
                title="SkyNova Interactive Figma Prototype"
                className="w-full h-full border-0"
                src={SKY_NOVA_EMBED_SRC}
                allowFullScreen
              />
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-3xl bg-[#F8FAFC] border border-gray-200/90 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0B3B68]">
                  QUICK DESIGN FEEDBACK ({pollStep + 1} / {DEMO_POLL.length})
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#111111] mt-1">
                  {currentPoll.question}
                </h3>
              </div>

              <div className="flex items-center gap-1.5">
                {DEMO_POLL.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPollStep(i)}
                    aria-label={`Poll question ${i + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      pollStep === i
                        ? "w-6 bg-[#0B3B68]"
                        : selectedAnswers[i]
                        ? "w-2 bg-[#0B3B68]/50"
                        : "w-2 bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentPoll.options.map((option) => {
                const isChosen = selectedAnswers[pollStep] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setSelectedAnswers((prev) => ({
                        ...prev,
                        [pollStep]: option,
                      }));
                      if (pollStep < DEMO_POLL.length - 1) {
                        setTimeout(() => setPollStep((s) => s + 1), 350);
                      }
                    }}
                    className={`p-3.5 rounded-2xl border text-left text-xs font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isChosen
                        ? "border-[#0B3B68] bg-[#0B3B68] text-white shadow-xs"
                        : "border-gray-200 bg-white text-[#111111] hover:border-[#0B3B68]"
                    }`}
                  >
                    <span>{option}</span>
                    {isChosen && (
                      <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {Object.keys(selectedAnswers).length === DEMO_POLL.length && (
              <div className="p-3.5 rounded-2xl bg-[#0B3B68]/10 border border-[#0B3B68]/25 text-xs font-medium text-[#0B3B68] flex items-center justify-between gap-3">
                <span>
                  Thank you for checking the SkyNova project! Your feedback is
                  saved.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAnswers({});
                    setPollStep(0);
                  }}
                  className="text-[11px] font-bold underline shrink-0 cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}
          </div>
        </motion.section>
      </div>

      {/* Floating Aero Drone Walkthrough */}
      <div className="fixed bottom-6 inset-x-0 z-40 pointer-events-none px-5 sm:px-10">
        <div className="w-full flex items-end">
          <motion.div
            layout
            transition={{
              layout: { type: "spring", stiffness: 90, damping: 18 },
            }}
            className={`flex items-end gap-3 ${
              activeStep.side === "left" ? "mr-auto" : "ml-auto"
            }`}
          >
            {activeStep.side === "left" && (
              <motion.div
                initial={{ x: -30, rotate: -15 }}
                animate={{ x: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className="pointer-events-auto shrink-0 mb-1 scale-90 origin-bottom"
              >
                <AeroCuteDrone
                  mood={activeStep.mood}
                  side="left"
                  onClick={() => speakDroneStep(activeStep.mascotLine)}
                />
              </motion.div>
            )}

            <motion.div
              layout
              className="pointer-events-auto w-[285px] sm:w-[300px] rounded-2xl bg-white/95 backdrop-blur-md border border-gray-200/90 shadow-[0_12px_32px_rgba(15,23,42,0.08)] px-4 py-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-[#15803D] truncate">
                  {activeStep.badge}
                </span>

                <button
                  type="button"
                  onClick={() => setSoundEnabled((s) => !s)}
                  aria-label={
                    soundEnabled ? "Mute Aero voice" : "Unmute Aero voice"
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-gray-200 bg-white hover:border-[#15803D]/40 text-[10.5px] font-semibold text-[#15803D] transition-colors cursor-pointer shrink-0"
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

              <AnimatePresence mode="wait">
                <motion.p
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="mt-2 text-[12px] text-slate-600 leading-[1.55]"
                >
                  {activeStep.mascotLine}
                </motion.p>
              </AnimatePresence>

              <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {STORY_STEPS.map((st, idx) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => jumpToStep(idx)}
                      aria-label={`Jump to ${st.title}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        currentStepIdx === idx
                          ? "w-3.5 bg-[#15803D]"
                          : "w-1.5 bg-gray-200 hover:bg-[#15803D]/40"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center shrink-0">
                  <button
                    type="button"
                    disabled={currentStepIdx === STORY_STEPS.length - 1}
                    onClick={() =>
                      jumpToStep(
                        Math.min(STORY_STEPS.length - 1, currentStepIdx + 1)
                      )
                    }
                    className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#15803D] disabled:opacity-35 hover:text-[#166534] transition-colors cursor-pointer"
                  >
                    <span>
                      {currentStepIdx === STORY_STEPS.length - 1
                        ? "Done"
                        : "Next"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>

            {activeStep.side === "right" && (
              <motion.div
                initial={{ x: 30, rotate: 15 }}
                animate={{ x: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className="pointer-events-auto shrink-0 mb-1 scale-90 origin-bottom"
              >
                <AeroCuteDrone
                  mood={activeStep.mood}
                  side="right"
                  onClick={() => speakDroneStep(activeStep.mascotLine)}
                />
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {zoomedAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedAsset(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-3xl bg-[#111111] border border-white/15 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
                <div>
                  <p className="text-xs font-bold text-sky-300">
                    {zoomedAsset.alt}
                  </p>
                  {zoomedAsset.caption && (
                    <p className="text-[11px] text-gray-400 line-clamp-1">
                      {zoomedAsset.caption}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedAsset(null)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-[82vh] overflow-y-auto bg-[#0B0D0F]">
                <img
                  src={zoomedAsset.src}
                  alt={zoomedAsset.alt}
                  className="w-full h-auto block"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}