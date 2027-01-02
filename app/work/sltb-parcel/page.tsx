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
  CheckCircle2,
  Award,
  Smartphone,
  Bus,
  Store,
  ChevronDown,
  ChevronUp,
  Layers,
  Video,
  MailCheck,
} from "lucide-react";

function GitHubIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function FigmaMark({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 38 57"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z"
        fill="#1ABCFE"
      />
      <path
        d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z"
        fill="#0ACF83"
      />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path
        d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z"
        fill="#F24E1E"
      />
      <path
        d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z"
        fill="#A259FF"
      />
    </svg>
  );
}

/** Converts any normal Figma share link into an interactive embed URL automatically */
function getFigmaEmbedUrl(shareUrl: string): string | null {
  if (!shareUrl || shareUrl === "https://www.figma.com") return null;
  if (shareUrl.includes("figma.com/embed")) return shareUrl;
  return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(
    shareUrl
  )}&hide-ui=1`;
}

const FIGMA_DESIGN_URL =
  "https://www.figma.com/design/6LbFI3kR6irl7wV2lowF0c/SLTB-Cargo?m=auto&t=Idp13kaj9zmAMCLA-6";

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
    id: "introduction",
    badge: "01 — INTRODUCTION & EXISTING PROCESS",
    title: "SLTB Bus Network & Manual Workflow",
    side: "right",
    mood: "happy",
    mascotLine:
      "Beep-beep! I’m RedBus! SLTB moves parcels across Sri Lanka every day. Let’s look at how the manual paper process worked—and why it needed a UX overhaul!",
  },
  {
    id: "personas-ux",
    badge: "02 — PERSONAS & DESIGN SYSTEM",
    title: "3 Personas, Color Tokens & UX Laws",
    side: "left",
    mood: "thinking",
    mascotLine:
      "Switch between our 3 personas—Customer, Bus Conductor, and Counter Officer! Plus check out the SLTB maroon design tokens and UX laws crafted for moving buses!",
  },
  {
    id: "complete-process",
    badge: "03 — COMPLETE PARCEL PROCESS",
    title: "7-Step Delivery & 10-Step Return Flow",
    side: "right",
    mood: "excited",
    mascotLine:
      "Before exploring the mobile apps, look at this complete parcel journey! Follow the 7-step normal delivery path—and the 10-step return flow if the receiver is unavailable!",
  },
  {
    id: "customer-app",
    badge: "04 — 01. CUSTOMER MOBILE APP",
    title: "Features, All Screens & Figma Prototype",
    side: "left",
    mood: "happy",
    mascotLine:
      "First up: the Customer Mobile App! Check its features, click 'See All Screens' to inspect every screen, and interact directly with the embedded Figma prototype!",
  },
  {
    id: "conductor-app",
    badge: "05 — 02. BUS CONDUCTOR MOBILE APP",
    title: "Features, All Screens & Figma Prototype",
    side: "right",
    mood: "excited",
    mascotLine:
      "Next: the Bus Conductor Mobile App! Built for one-handed QR scanning at busy stops. Expand 'See All Screens' and test the live Figma prototype!",
  },
  {
    id: "counter-app",
    badge: "06 — 03. COUNTER STAFF MOBILE APP",
    title: "Features, All Screens & Figma Prototype",
    side: "left",
    mood: "curious",
    mascotLine:
      "Third: the Counter Staff Mobile App! Depot intake, rack storage, receiver pickup, and 3-day return handling—explore all screens and the Figma prototype!",
  },
  {
    id: "development-validation",
    badge: "07 — ARCHITECTURE, GITHUB, VIDEO & SLTB VALIDATION",
    title: "Full-Stack Build, Demo Video & Head Office Validation",
    side: "right",
    mood: "excited",
    mascotLine:
      "Check out the React Native + Node.js architecture, GitHub repo, live development video, and official SLTB Head Office validation invitation!",
  },
];

// Only the 3-Role Home Dashboards for the Hero Section
const HERO_HOME_PHONES = [
  {
    role: "CUSTOMER APP",
    label: "CUSTOMER HOME",
    src: "/images/sltb/customer-home.jpg",
    accent: "#7F1D1D",
  },
  {
    role: "CONDUCTOR APP",
    label: "CONDUCTOR HOME",
    src: "/images/sltb/conductor-home.png",
    accent: "#5C1515",
  },
  {
    role: "COUNTER STAFF APP",
    label: "COUNTER HOME",
    src: "/images/sltb/counter-dashboard.png",
    accent: "#450A0A",
  },
];

const PERSONAS = [
  {
    id: "customer",
    tabLabel: "01. Customer",
    tag: "Persona 01 • Everyday Sender & Receiver",
    name: "Nimal Perera — Intercity Parcel Sender",
    image: "/images/sltb/persona-customer.png",
    caption:
      "Needs instant fare estimates, a digital QR receipt instead of handwritten slips, and live visibility of when his parcel reaches the destination depot.",
  },
  {
    id: "conductor",
    tabLabel: "02. Conductor",
    tag: "Persona 02 • On-Bus Transit Operator",
    name: "Sunil Bandara — SLTB Bus Conductor",
    image: "/images/sltb/persona-conductor.png",
    caption:
      "Operates under tight bus stand schedules and needs a 1-tap QR scanner with large thumb-friendly buttons to load and unload parcels in seconds.",
  },
  {
    id: "counter",
    tabLabel: "03. Counter Staff",
    tag: "Persona 03 • Depot Storage & Return Officer",
    name: "Kamani Silva — SLTB Depot Counter Staff",
    image: "/images/sltb/persona-counter.png",
    caption:
      "Manages high daily parcel turnover at bus depots and needs structured rack tagging, receiver QR verification, and automated 3-day unclaimed return alerts.",
  },
];

const STYLE_GUIDE = {
  colors: [
    {
      name: "SLTB Maroon",
      hex: "#7F1D1D",
      usage: "Primary CTAs & Headers",
    },
    {
      name: "Deep Maroon",
      hex: "#4A0B0B",
      usage: "Conductor & Active Tabs",
    },
    {
      name: "Crest Navy",
      hex: "#1E3A8A",
      usage: "Normal Delivery Badges",
    },
    {
      name: "Warm Canvas",
      hex: "#FAF7F7",
      usage: "Glare-Free Card Surfaces",
      border: true,
    },
  ],
  typography: [
    {
      font: "Plus Jakarta Sans",
      role: "Display & Parcel IDs",
      sampleClass: "font-sans tracking-tight font-bold",
      weights: "SemiBold 600 • Bold 700 • ExtraBold 800",
    },
    {
      font: "Inter",
      role: "Body, Forms & Timelines",
      sampleClass: "font-sans font-semibold",
      weights: "Regular 400 • Medium 500 • SemiBold 600",
    },
  ],
};

const UX_LAWS = [
  {
    law: "Hick's Law",
    principle: "More choices, longer decisions.",
    detail:
      "Conductors work under tight bus stand schedules. Stripped the Conductor screen down to a single primary 'Scan Parcel QR' action per stop.",
  },
  {
    law: "Fitts's Law",
    principle: "Targets closer and larger are faster to reach.",
    detail:
      "Designed full-width bottom pill buttons (48px+ height) for effortless one-handed thumb reach inside moving SLTB buses.",
  },
  {
    law: "Jakob's Law",
    principle: "Users prefer familiar mental models.",
    detail:
      "Modeled the booking progress bar and 7-stage status stepper after familiar delivery apps so passengers need zero training.",
  },
];

const MANUAL_PROBLEMS = [
  {
    num: "01",
    title: "Paper Slips & Disputes",
    desc: "Handwritten receipts can fade, get lost, or cause handover disagreements.",
  },
  {
    num: "02",
    title: "Zero Live Visibility",
    desc: "Senders and receivers cannot see if a parcel is loaded, in transit, or delayed.",
  },
  {
    num: "03",
    title: "Depot Storage Bottlenecks",
    desc: "Unorganized racks slow down counter lookup during peak bus stand hours.",
  },
  {
    num: "04",
    title: "Manual Return Tracking",
    desc: "Unclaimed parcels after 3 days lack automated return-bus coordination.",
  },
];

interface AppScreenItem {
  shortLabel: string;
  title: string;
  src: string;
  desc: string;
}

interface RoleAppData {
  badge: string;
  title: string;
  figmaFileName: string;
  figmaDesignUrl: string;
  /** Paste your Figma Prototype Share URL here — it will auto-embed directly! */
  figmaUrl: string;
  subtitle: string;
  uxGoal: string;
  features: { num: string; title: string; desc: string }[];
  screens: AppScreenItem[];
}

// 1. CUSTOMER APP DATA (Exact 4-per-row order + Live Figma Prototype Link)
const CUSTOMER_APP: RoleAppData = {
  badge: "APP 01 — CUSTOMER MOBILE APPLICATION",
  title: "Customer Mobile Application",
  figmaFileName: "SLTB Parcel — Customer App",
  figmaDesignUrl: FIGMA_DESIGN_URL,
  figmaUrl:
    "https://www.figma.com/proto/6LbFI3kR6irl7wV2lowF0c/SLTB-Cargo?node-id=552-1011&t=Z00lHKxbZGoo4Fc7-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=552%3A1011",
  subtitle:
    "Empowers senders and receivers to book parcels digitally, calculate fares, generate tamper-proof QR passes, and track every transit milestone without waiting in depot queues.",
  uxGoal:
    "UX Goal: Reduce booking time under 60 seconds with clear step-by-step forms, high-contrast QR passes, and a familiar 7-stage visual tracking timeline.",
  features: [
    {
      num: "01",
      title: "Registration & Secure Login",
      desc: "Fast onboarding with role-based JWT authentication and saved sender/receiver profiles.",
    },
    {
      num: "02",
      title: "Digital Parcel Booking",
      desc: "Select origin & destination SLTB depots, enter parcel weight/category, and add receiver contact details.",
    },
    {
      num: "03",
      title: "Fare Estimation & Payment",
      desc: "Automated distance-and-weight fare calculation with instant digital payment confirmation.",
    },
    {
      num: "04",
      title: "Unique QR Code Generation",
      desc: "Generates a unique Parcel ID (e.g., TR123456) and scannable QR code for conductor handover.",
    },
    {
      num: "05",
      title: "Live Status Tracking & History",
      desc: "Real-time 7-stage status updates from Booking → Loaded → In Transit → Arrived → Delivered.",
    },
    {
      num: "06",
      title: "Receiver Alerts & Return Visibility",
      desc: "Instant notifications when a parcel reaches the destination counter or enters the 3-day return window.",
    },
  ],
  screens: [
    {
      shortLabel: "Splash Screen",
      title: "01 — Splash Screen",
      src: "/images/sltb/screen-splash.jpg",
      desc: "SLTB Parcel branded splash screen in deep maroon and crest gold.",
    },
    {
      shortLabel: "Welcome Page",
      title: "02 — Welcome Screen",
      src: "/images/sltb/screen-welcome.jpg",
      desc: "Introductory screen showcasing SLTB buses with a Get Started call to action.",
    },
    {
      shortLabel: "Login",
      title: "03 — Customer Login",
      src: "/images/sltb/customer-login-form.jpg",
      desc: "Clean authentication screen routing passengers straight into their parcel dashboard.",
    },
    {
      shortLabel: "Onboard / Home",
      title: "04 — Customer Home Dashboard",
      src: "/images/sltb/customer-home.jpg",
      desc: "Live tracking highlight card, Book/Track shortcuts, and quick status summary.",
    },
    {
      shortLabel: "Parcel Detail",
      title: "05 — Parcel Details & Booking",
      src: "/images/sltb/customer-booking-form.jpg",
      desc: "Step-by-step sender/receiver details, route picker, remaining bus capacity bar, and weight/size inputs.",
    },
    {
      shortLabel: "Payment (Card)",
      title: "06 — Payment & Card Details",
      src: "/images/sltb/customer-payment.jpg",
      desc: "Transparent fare breakdown (Rs. 250.00) with Online card payment form.",
    },
    {
      shortLabel: "Payment (Cash)",
      title: "07 — Fare Estimation & Cash",
      src: "/images/sltb/customer-fare-estimate.jpg",
      desc: "Detailed fare estimate view with Cash on Delivery payment option.",
    },
    {
      shortLabel: "Track",
      title: "08 — Live Track Parcel Timeline",
      src: "/images/sltb/customer-track.jpg",
      desc: "Real-time delivery timeline from Booked to Delivered, including Unclaimed and Returned states.",
    },
    {
      shortLabel: "Confirmation",
      title: "09 — Booking Confirmed & QR",
      src: "/images/sltb/screen-booking-qr.jpg",
      desc: "Displays Parcel ID TR123456, scannable QR pass, booking summary, and PDF download.",
    },
    {
      shortLabel: "Profile",
      title: "10 — Account & Settings",
      src: "/images/sltb/customer-settings.jpg",
      desc: "Quick access to transaction history, notifications, language, help, and profile editing.",
    },
    {
      shortLabel: "Edit Profile",
      title: "11 — Edit Profile Info",
      src: "/images/sltb/customer-edit-profile.jpg",
      desc: "Update profile picture, full name, phone number, and email address.",
    },
    {
      shortLabel: "My Booking",
      title: "12 — Active & Past Bookings",
      src: "/images/sltb/customer-history.jpg",
      desc: "Tabbed overview of active and past deliveries with live tracking and Call Driver actions.",
    },
    {
      shortLabel: "Log out",
      title: "13 — Logout Confirmation",
      src: "/images/sltb/customer-logout-modal.jpg",
      desc: "Clear confirmation dialog preventing accidental sign-outs.",
    },
  ],
};

// 2. CONDUCTOR APP DATA (9 Screens in Logical User Flow Order)
const CONDUCTOR_APP: RoleAppData = {
  badge: "APP 02 — BUS CONDUCTOR MOBILE APPLICATION",
  title: "Bus Conductor Mobile Application",
  figmaFileName: "SLTB Parcel — Bus Conductor App",
  figmaDesignUrl: FIGMA_DESIGN_URL,
  figmaUrl:
    "https://www.figma.com/proto/6LbFI3kR6irl7wV2lowF0c/SLTB-Cargo?node-id=608-831&t=67qfZipnwwb4wvwv-1&scaling=scale-down&content-scaling=fixed&page-id=23%3A1433&starting-point-node-id=608%3A831&show-proto-sidebar=1",
  subtitle:
    "Engineered for fast, one-handed operation during busy bus stops—allowing conductors to scan, load, transport, and hand over parcels with zero paperwork.",
  uxGoal:
    "UX Goal: Enable sub-1.5-second QR scans inside moving or crowded buses using high-contrast buttons, haptic feedback, and stop-grouped parcel manifests.",
  features: [
    {
      num: "01",
      title: "Route & Parcel Management",
      desc: "View assigned intercity bus routes, scheduled stops, and incoming parcel manifests per trip.",
    },
    {
      num: "02",
      title: "1-Tap Camera QR Scanning",
      desc: "Instant QR verification (< 1.5s) when receiving parcels from customers at boarding stops.",
    },
    {
      num: "03",
      title: "Parcel Loading Verification",
      desc: "Confirms physical loading onto the SLTB bus and automatically notifies both sender and receiver.",
    },
    {
      num: "04",
      title: "Trip & Transit Status Updates",
      desc: "Real-time trip progression updating parcel status across 'Loaded into Bus', 'In Transit', and 'Arrived'.",
    },
    {
      num: "05",
      title: "Direct Receiver Delivery",
      desc: "Verify receiver QR/ID at destination stops for immediate roadside handover.",
    },
    {
      num: "06",
      title: "Depot Counter Handover & Returns",
      desc: "Transfer uncollected parcels to destination counter staff or accept return parcels back to origin.",
    },
  ],
  screens: [
    {
      shortLabel: "Splash Screen",
      title: "01 — Splash Screen",
      src: "/images/sltb/conductor-splash.jpg",
      desc: "SLTB Parcel branded splash screen in maroon and crest gold.",
    },
    {
      shortLabel: "Welcome Page",
      title: "02 — Welcome Screen",
      src: "/images/sltb/conductor-welcome.jpg",
      desc: "Introductory screen showcasing SLTB buses with a Get Started button.",
    },
    {
      shortLabel: "Login",
      title: "03 — Conductor Login",
      src: "/images/sltb/conductor-login.jpg",
      desc: "Secure authentication screen for SLTB bus conductors.",
    },
    {
      shortLabel: "Home Dashboard",
      title: "04 — Conductor Home Dashboard",
      src: "/images/sltb/conductor-home.png",
      desc: "Live route progress (Colombo → Matara), loaded parcel bar (8/12), Scan Now action, and quick shortcuts.",
    },
    {
      shortLabel: "Load Parcels (Scan)",
      title: "05 — Scan & Load Parcels",
      src: "/images/sltb/conductor-load-scan.jpg",
      desc: "1-tap QR scanner with manual Parcel ID fallback, loading progress bar, and instant success alerts.",
    },
    {
      shortLabel: "All Parcels",
      title: "06 — All Parcels Manifest",
      src: "/images/sltb/conductor-all-parcels.png",
      desc: "Filterable Today, Upcoming, and Past parcel lists showing Loaded/Pending status, Fragile tags, and Call actions.",
    },
    {
      shortLabel: "Assigned Shifts",
      title: "07 — Today's Assigned Shifts",
      src: "/images/sltb/conductor-route.png",
      desc: "Displays assigned bus shifts, Route Journey Tracking timeline, and assigned/delivered/not-delivered counts.",
    },
    {
      shortLabel: "Deliver Scan",
      title: "08 — Scan Parcel for Delivery",
      src: "/images/sltb/conductor-delivery-scan.png",
      desc: "QR scanner for delivery handover with Simulate Scan and Enter Delivery PIN options.",
    },
    {
      shortLabel: "Delivery Details",
      title: "09 — Delivery & COD Verification",
      src: "/images/sltb/conductor-delivery-details.png",
      desc: "Shows receiver details, Cash on Delivery payment verification (Mark as Paid), Call, and Receiver Absent buttons.",
    },
  ],
};

// 3. COUNTER STAFF APP DATA (12 Screens + Live Figma Prototype Link with scaling=scale-down)
const COUNTER_APP: RoleAppData = {
  badge: "APP 03 — COUNTER STAFF MOBILE APPLICATION",
  title: "Counter Staff Mobile Application",
  figmaFileName: "SLTB Parcel — Counter Staff App",
  figmaDesignUrl: FIGMA_DESIGN_URL,
  figmaUrl:
    "https://www.figma.com/proto/6LbFI3kR6irl7wV2lowF0c/SLTB-Cargo?node-id=655-1064&t=Zfyi537BA1rPJSQk-1&scaling=scale-down&content-scaling=fixed&page-id=198%3A428&starting-point-node-id=655%3A1064&show-proto-sidebar=1",
  subtitle:
    "Transforms SLTB depot counters into organized digital logistics hubs—handling parcel intake, rack storage, receiver verification, and 3-day return workflows.",
  uxGoal:
    "UX Goal: Eliminate lost depot parcels with structured rack tagging, instant QR lookup, and automated 3-day unclaimed countdown badges.",
  features: [
    {
      num: "01",
      title: "Depot Parcel Intake & QR Verification",
      desc: "Scan incoming parcels handed over by bus conductors to verify arrival at the destination depot.",
    },
    {
      num: "02",
      title: "Structured Depot Storage",
      desc: "Assign rack/shelf locations digitally so counter staff can locate any stored parcel in seconds.",
    },
    {
      num: "03",
      title: "Receiver Identity & QR Collection",
      desc: "Verify receiver Parcel ID/QR code at the counter before releasing the parcel and marking 'Delivered'.",
    },
    {
      num: "04",
      title: "Unclaimed Parcel Monitoring (3-Day Timer)",
      desc: "Tracks waiting duration automatically and flags parcels unclaimed after 3 days.",
    },
    {
      num: "05",
      title: "Automated Return Bus Assignment",
      desc: "Assigns unclaimed parcels to a return SLTB bus back to the origin counter for sender collection.",
    },
    {
      num: "06",
      title: "Origin Counter Return Intake & Release",
      desc: "Logs returned parcels at the origin depot and verifies the original sender upon collection.",
    },
  ],
  screens: [
    {
      shortLabel: "Splash Screen",
      title: "01 — Splash Screen",
      src: "/images/sltb/counter-splash.jpg",
      desc: "SLTB Parcel branded splash screen in deep maroon and crest gold.",
    },
    {
      shortLabel: "Welcome Page",
      title: "02 — Welcome Screen",
      src: "/images/sltb/counter-welcome.jpg",
      desc: "Introductory screen showcasing SLTB buses with a Get Started button.",
    },
    {
      shortLabel: "Login",
      title: "03 — Counter Staff Login",
      src: "/images/sltb/counter-login.jpg",
      desc: "Secure login screen for SLTB depot counter officers.",
    },
    {
      shortLabel: "Counter Home",
      title: "04 — Depot Counter Dashboard",
      src: "/images/sltb/counter-dashboard.png",
      desc: "Matara Counter dashboard showing Today's Activity (24 received, 12 ready, 8 unclaimed, 3 returning), Quick Actions, and Return Parcel alerts.",
    },
    {
      shortLabel: "Receive Parcels",
      title: "05 — Incoming Parcel QR Intake",
      src: "/images/sltb/counter-receive-scan.jpg",
      desc: "Scan incoming parcels from conductors with live intake progress (8/12) and manual ID fallback.",
    },
    {
      shortLabel: "All Parcels",
      title: "06 — Ready for Pickup Queue",
      src: "/images/sltb/counter-all-parcels.jpg",
      desc: "Manage Pickup, Collected, and Unclaimed parcels with Waiting duration badges and Call actions.",
    },
    {
      shortLabel: "Unclaimed (72h)",
      title: "07 — 72-Hour Unclaimed Rule",
      src: "/images/sltb/counter-unclaimed.jpg",
      desc: "Highlights the 72-hour collection limit before parcels are scheduled for return to sender.",
    },
    {
      shortLabel: "Delivery Scan",
      title: "08 — Scan Parcel for Delivery",
      src: "/images/sltb/counter-delivery-scan.png",
      desc: "QR scanner for receiver collection at the counter with manual Parcel ID input.",
    },
    {
      shortLabel: "COD Verification",
      title: "09 — Cash on Delivery Check",
      src: "/images/sltb/counter-delivery-unpaid.jpg",
      desc: "Verifies receiver details and requires cash collection (Rs. 250.00) before unlocking delivery.",
    },
    {
      shortLabel: "Complete Delivery",
      title: "10 — Complete Delivery",
      src: "/images/sltb/counter-delivery-complete.jpg",
      desc: "Final confirmation screen to complete handover after payment verification.",
    },
    {
      shortLabel: "Assign Return Bus",
      title: "11 — Return to Sender Bus Assignment",
      src: "/images/sltb/counter-return.png",
      desc: "Assign unclaimed parcels (Matara → Colombo) onto scheduled return SLTB buses (ND-123, ND-456, ND-789).",
    },
    {
      shortLabel: "Return Confirmed",
      title: "12 — Return Scheduled Summary",
      src: "/images/sltb/counter-return-confirmed.jpg",
      desc: "Confirms return bus number, parcel ID, return route, fee paid, and next handover steps.",
    },
  ],
};

const NORMAL_DELIVERY_STEPS = [
  { num: "01", title: "Booking", desc: "Customer books parcel & gets QR pass" },
  { num: "02", title: "Handover to Conductor", desc: "Conductor scans QR at boarding" },
  { num: "03", title: "Loaded into Bus", desc: "Parcel verified on assigned SLTB bus" },
  { num: "04", title: "In Transit", desc: "Live status visible to sender & receiver" },
  { num: "05", title: "Arrived at Destination", desc: "Bus reaches destination stand" },
  { num: "06", title: "Handover to Receiver", desc: "Receiver verified at destination" },
  { num: "07", title: "Delivered", desc: "Lifecycle completed digitally" },
];

const RETURN_PROCESS_STEPS = [
  { num: "01", title: "Handover to Counter", desc: "Conductor hands over to depot" },
  { num: "02", title: "Counter Scans Parcel", desc: "QR intake logged at counter" },
  { num: "03", title: "Receiver Verification", desc: "Pickup notification & ID check" },
  { num: "04", title: "Waiting (3 Days)", desc: "3-day collection window tracked" },
  { num: "05", title: "Unclaimed Flagged", desc: "Marked unclaimed after 3 days" },
  { num: "06", title: "Assign Return Bus", desc: "Scheduled on return SLTB bus" },
  { num: "07", title: "Handover to Bus", desc: "Return conductor scans & loads" },
  { num: "08", title: "Return to Origin", desc: "Arrives at origin depot counter" },
  { num: "09", title: "Scan Return Parcel", desc: "Origin counter logs return intake" },
  { num: "10", title: "Sender Collects", desc: "Original sender reclaims parcel" },
];

const USABILITY_QUESTIONS = [
  {
    question:
      "Did viewing the Complete Parcel Process diagram first make the 3 mobile apps easier to understand?",
    options: [
      "Yes, much clearer!",
      "Very helpful overview",
      "Somewhat helpful",
      "Already familiar",
    ],
  },
  {
    question:
      "How clear is the mobile phone prototype experience across Customer, Conductor, and Counter apps?",
    options: [
      "Crystal clear for each role",
      "Very intuitive mobile flow",
      "Needs minor tooltips",
      "Slightly overlapping",
    ],
  },
  {
    question:
      "Which future enhancement should be prioritized first for SLTB pilot testing?",
    options: [
      "Live Bus GPS Tracking",
      "Sinhala & Tamil Languages",
      "Digital Proof of Delivery",
      "Web Admin Dashboard",
    ],
  },
];

// GitHub Repositories
const GITHUB_FRONTEND_URL =
  "https://github.com/Ramesha1122/sltb-parcel-app_frontend";
const GITHUB_BACKEND_URL =
  "https://github.com/Ramesha1122/sltb_parcel_app-Backend-";

interface ZoomedAsset {
  src: string;
  alt: string;
  caption?: string;
}

/** Clean Photo/UI Frame with Click-to-Enlarge Lightbox & Automatic Fallback */
function CaseStudyAsset({
  src,
  alt,
  aspectClass = "aspect-[16/10]",
  placeholderLabel,
  caption,
  fitMode = "cover",
  onZoom,
}: {
  src: string;
  alt: string;
  aspectClass?: string;
  placeholderLabel?: string;
  caption?: string;
  fitMode?: "cover" | "contain";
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
      className={`group relative w-full ${aspectClass} rounded-2xl border border-[#E8DCDC] ${
        fitMode === "contain" ? "bg-white" : "bg-[#FAF7F7]"
      } overflow-hidden shadow-[0_8px_30px_rgba(127,29,29,0.04)] ${
        !hasError && onZoom ? "cursor-zoom-in" : ""
      }`}
    >
      {!hasError ? (
        <>
          <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.02] ${
              fitMode === "contain"
                ? "object-contain p-3 sm:p-4"
                : "object-cover object-center"
            }`}
          />
          {onZoom && (
            <div className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-full bg-[#7F1D1D]/90 text-white text-[10px] font-semibold flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm backdrop-blur-sm">
              <Maximize2 className="w-3 h-3" />
              <span>Click to enlarge</span>
            </div>
          )}
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-b from-[#FAF5F5] to-[#F3ECEC]">
          <div className="w-10 h-10 rounded-xl bg-[#7F1D1D]/10 text-[#7F1D1D] flex items-center justify-center mb-2">
            <ImageIcon className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-[#7F1D1D]">{alt}</p>
          <p className="mt-1 text-[10.5px] font-mono text-gray-500 break-all">
            public{src}
          </p>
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

/** 3-Phone Staggered Hero Mockup (Customer Home, Conductor Home, Counter Home) */
function HeroThreePhoneShowcase({
  onZoom,
}: {
  onZoom: (asset: ZoomedAsset) => void;
}) {
  return (
    <div className="w-full rounded-3xl bg-gradient-to-b from-[#FAF7F5] to-[#F5EFEF] border border-[#E8DCDC] px-4 sm:px-8 pt-8 pb-7 shadow-[0_14px_40px_rgba(127,29,29,0.06)]">
      <div className="grid grid-cols-3 gap-3 sm:gap-6 items-end max-w-2xl mx-auto">
        {HERO_HOME_PHONES.map((phone, idx) => (
          <HeroSinglePhone
            key={phone.role}
            phone={phone}
            isCenter={idx === 1}
            onZoom={onZoom}
          />
        ))}
      </div>
    </div>
  );
}

function HeroSinglePhone({
  phone,
  isCenter,
  onZoom,
}: {
  phone: { role: string; label: string; src: string; accent: string };
  isCenter: boolean;
  onZoom: (asset: ZoomedAsset) => void;
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [phone.src]);

  return (
    <div
      className={`flex flex-col items-center transition-transform duration-500 ${
        isCenter ? "-translate-y-3 sm:-translate-y-5" : ""
      }`}
    >
      <div
        onClick={() => {
          if (!hasError) {
            onZoom({
              src: phone.src,
              alt: `${phone.role} — ${phone.label}`,
            });
          }
        }}
        className={`group relative w-full max-w-[185px] rounded-[22px] sm:rounded-[30px] bg-[#161212] p-[5px] sm:p-[7px] shadow-[0_18px_36px_rgba(17,17,17,0.16)] ring-1 ring-black/15 ${
          !hasError ? "cursor-zoom-in" : ""
        }`}
      >
        <div className="w-full aspect-[9/19.2] rounded-[18px] sm:rounded-[24px] bg-white overflow-hidden flex flex-col">
          <div className="relative flex-1 w-full bg-[#FAF7F7] overflow-hidden">
            {!hasError ? (
              <img
                src={phone.src}
                alt={phone.label}
                onError={() => setHasError(true)}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center bg-gradient-to-b from-[#FAF5F5] to-[#F2E9E9]">
                <div
                  className="w-7 h-7 rounded-xl text-white flex items-center justify-center mb-1.5"
                  style={{ backgroundColor: phone.accent }}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </div>
                <p className="text-[8px] sm:text-[9.5px] font-extrabold text-[#111111] leading-tight">
                  {phone.role}
                </p>
                <p className="mt-1 text-[7px] font-mono text-gray-400 break-all">
                  {phone.src}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="mt-3 text-[9px] sm:text-[10.5px] font-bold uppercase tracking-[0.16em] text-gray-600 text-center">
        {phone.label}
      </p>
    </div>
  );
}

/** Top-Aligned Full-Length Mobile Screen Card (Exact match to Figma board layout) */
function TallMobileScreenCard({
  screen,
  accentColor,
  onZoom,
}: {
  screen: AppScreenItem;
  accentColor: string;
  onZoom: (asset: ZoomedAsset) => void;
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [screen.src]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col items-start w-full"
    >
      <p className="mb-2 text-[11px] font-medium text-gray-400 group-hover:text-[#7F1D1D] transition-colors">
        {screen.shortLabel}
      </p>

      <div
        onClick={() => {
          if (!hasError) {
            onZoom({
              src: screen.src,
              alt: screen.title,
              caption: screen.desc,
            });
          }
        }}
        className={`relative w-full ${
          hasError ? "aspect-[9/19.5]" : "h-auto"
        } rounded-[6px] bg-white border border-gray-200/80 overflow-hidden transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_14px_28px_rgba(127,29,29,0.12)] ${
          !hasError ? "cursor-zoom-in" : ""
        }`}
        style={{
          boxShadow: "0 4px 14px rgba(0,0,0,0.04)",
        }}
      >
        {!hasError ? (
          <img
            src={screen.src}
            alt={screen.title}
            onError={() => setHasError(true)}
            className="w-full h-auto block"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-gradient-to-b from-[#FAF7F7] to-[#F3ECEC]">
            <div
              className="w-8 h-8 rounded-xl text-white flex items-center justify-center mb-2"
              style={{ backgroundColor: accentColor }}
            >
              <Smartphone className="w-4 h-4" />
            </div>
            <p className="text-[11px] font-bold text-[#111111]">
              {screen.title}
            </p>
            <p className="mt-1 text-[9px] font-mono text-gray-400 break-all">
              public{screen.src}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/** Real Interactive Figma Prototype Embed (Enlarged Height) */
function FigmaPrototypeEmbed({
  figmaFileName,
  figmaDesignUrl,
  figmaUrl,
}: {
  figmaFileName: string;
  figmaDesignUrl: string;
  figmaUrl: string;
}) {
  const embedUrl = getFigmaEmbedUrl(figmaUrl);

  return (
    <div className="w-full rounded-2xl border border-gray-200 overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.08)] bg-white">
      {embedUrl ? (
        <div className="w-full h-[680px] sm:h-[820px] bg-[#0A0A0A]">
          <iframe
            src={embedUrl}
            title={figmaFileName}
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
      ) : (
        <div className="w-full h-[400px] bg-[#0B0B0D] px-6 py-10 flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-4">
            <FigmaMark className="w-5 h-6" />
          </div>
          <p className="text-sm font-bold text-white">{figmaFileName}</p>
          <p className="mt-1.5 text-xs text-gray-400 max-w-md leading-relaxed">
            Paste your Figma prototype share link into{" "}
            <code className="px-1.5 py-0.5 rounded bg-white/10 text-amber-300 font-mono text-[11px]">
              figmaUrl
            </code>{" "}
            to load the live interactive Figma prototype directly here.
          </p>
        </div>
      )}

      {/* Figma Footer Bar */}
      <div className="px-4 py-3 bg-white border-t border-gray-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <FigmaMark className="w-3.5 h-4 shrink-0" />
          <span className="text-xs font-semibold text-gray-800 truncate">
            {figmaFileName}
          </span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href={figmaDesignUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-gray-500 hover:text-[#7F1D1D] transition-colors"
          >
            Design File ↗
          </a>
          <a
            href={figmaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#7F1D1D] hover:underline transition-colors"
          >
            Open Prototype ↗
          </a>
        </div>
      </div>
    </div>
  );
}

/** Role App Showcase Block */
function RoleAppShowcaseSection({
  id,
  stepIndex,
  onEnter,
  accentColor,
  icon: Icon,
  data,
  onZoom,
}: {
  id: string;
  stepIndex: number;
  onEnter: (idx: number) => void;
  accentColor: string;
  icon: React.ElementType;
  data: RoleAppData;
  onZoom: (asset: ZoomedAsset) => void;
}) {
  const [showAllScreens, setShowAllScreens] = useState(true);

  const visibleScreens = showAllScreens
    ? data.screens
    : data.screens.slice(0, 4);

  return (
    <motion.section
      id={id}
      onViewportEnter={() => onEnter(stepIndex)}
      viewport={{ amount: 0.1 }}
      className="scroll-mt-24 space-y-10 pt-8 border-t border-[#F0E6E6]"
    >
      {/* Role Header & UX Goal */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2">
          <span
            className="w-6 h-6 rounded-lg text-white flex items-center justify-center"
            style={{ backgroundColor: accentColor }}
          >
            <Icon className="w-3.5 h-3.5" />
          </span>
          <p
            className="text-[11px] font-bold uppercase tracking-widest"
            style={{ color: accentColor }}
          >
            — {data.badge}
          </p>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
          {data.title}
        </h2>
        <p className="text-gray-600 leading-relaxed">{data.subtitle}</p>
        <p
          className="pl-3.5 border-l-2 text-xs font-medium text-gray-700 leading-relaxed"
          style={{ borderColor: accentColor }}
        >
          {data.uxGoal}
        </p>
      </div>

      {/* SUB-TOPIC 01: KEY APPLICATION FEATURES */}
      <div className="space-y-3">
        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
          SUB-TOPIC 01 • KEY APPLICATION FEATURES
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {data.features.map((feat) => (
            <div
              key={feat.num}
              className="p-4 rounded-2xl bg-[#FAF7F7] border border-[#E8DCDC] flex items-start gap-3"
            >
              <span
                className="px-2 py-0.5 rounded-md text-white text-[10px] font-bold shrink-0 mt-0.5"
                style={{ backgroundColor: accentColor }}
              >
                {feat.num}
              </span>
              <div>
                <h3 className="text-xs font-bold text-[#111111]">
                  {feat.title}
                </h3>
                <p className="mt-1 text-[11.5px] text-gray-600 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SUB-TOPIC 02: MOBILE INTERFACE SCREENS + "SEE ALL SCREENS" BUTTON */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
            SUB-TOPIC 02 • MOBILE INTERFACE SCREENS (CLICK TO ENLARGE)
          </p>
          <span
            className="text-[10px] font-bold"
            style={{ color: accentColor }}
          >
            Showing {visibleScreens.length} of {data.screens.length} Screens
          </span>
        </div>

        {/* 4-Column Top-Aligned Full-Length Grid (Rows of 4) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-10 items-start">
          {visibleScreens.map((screen) => (
            <TallMobileScreenCard
              key={screen.title}
              screen={screen}
              accentColor={accentColor}
              onZoom={onZoom}
            />
          ))}
        </div>

        {data.screens.length > 4 && (
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllScreens((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-bold transition-all cursor-pointer shadow-sm hover:shadow-md"
              style={{
                borderColor: accentColor,
                color: showAllScreens ? "#FFFFFF" : accentColor,
                backgroundColor: showAllScreens ? accentColor : "#FFFFFF",
              }}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>
                {showAllScreens
                  ? "Show Less Screens"
                  : `See All Screens (${data.screens.length} Total)`}
              </span>
              {showAllScreens ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* SUB-TOPIC 03: LIVE INTERACTIVE FIGMA PROTOTYPE */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              SUB-TOPIC 03 • INTERACTIVE PROTOTYPE
            </p>
            <h3 className="text-lg font-bold text-[#111111] mt-0.5">
              Try the live Figma prototype
            </h3>
          </div>

          <a
            href={data.figmaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-gray-300 bg-white text-xs font-bold text-[#111111] hover:border-[#7F1D1D] transition-colors"
          >
            <span>Open in Figma</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <FigmaPrototypeEmbed
          figmaFileName={data.figmaFileName}
          figmaDesignUrl={data.figmaDesignUrl}
          figmaUrl={data.figmaUrl}
        />
      </div>
    </motion.section>
  );
}

/** Animated Cute Maroon SLTB Bus Character Guide */
function CuteRedBusCharacter({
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
    }, 3400);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      title="Click RedBus to replay voice"
      animate={{
        y: mood === "excited" ? [0, -7, 0] : [0, -3, 0],
        rotate:
          mood === "thinking"
            ? [-3, -1, -3]
            : side === "left"
            ? [1.5, 3.5, 1.5]
            : [-1.5, -3.5, -1.5],
      }}
      transition={{
        repeat: Infinity,
        duration: mood === "excited" ? 1.2 : 2.6,
        ease: "easeInOut",
      }}
      className="relative w-24 h-20 select-none shrink-0 cursor-pointer"
    >
      <AnimatePresence mode="wait">
        {mood === "thinking" && (
          <motion.span
            key="think-bubble"
            initial={{ opacity: 0, scale: 0.6, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="absolute -top-2 -right-1 w-6 h-6 rounded-full bg-[#5C0F0F] text-[#FACC15] text-xs font-extrabold flex items-center justify-center shadow-sm z-20"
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
            className="absolute -top-2 -right-1 w-6 h-6 rounded-full bg-[#5C0F0F] text-[#FACC15] text-xs font-extrabold flex items-center justify-center shadow-sm z-20"
          >
            !
          </motion.span>
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 140 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_8px_16px_rgba(92,15,15,0.22)]"
      >
        <ellipse cx="70" cy="100" rx="54" ry="5" fill="#CBD5E1" opacity="0.6" />
        <rect x="34" y="15" width="68" height="4" rx="2" fill="#4A0B0B" />
        <rect
          x="46"
          y="5"
          width="22"
          height="11"
          rx="2.5"
          fill="#D97706"
          stroke="#78350F"
          strokeWidth="1.2"
        />
        <line
          x1="57"
          y1="5"
          x2="57"
          y2="16"
          stroke="#FEF3C7"
          strokeWidth="2"
        />
        <rect
          x="72"
          y="7"
          width="16"
          height="9"
          rx="2"
          fill="#B45309"
          stroke="#78350F"
          strokeWidth="1.2"
        />
        <rect x="16" y="21" width="108" height="64" rx="16" fill="#7F1D1D" />
        <path
          d="M32 23H108C113 23 118 26 120 30H20C22 26 27 23 32 23Z"
          fill="#991B1B"
        />
        <rect x="16" y="57" width="108" height="5" fill="#F59E0B" />
        <rect x="16" y="62" width="108" height="3.5" fill="#4A0B0B" />
        <rect x="26" y="34" width="22" height="18" rx="4" fill="#E0F2FE" />
        <rect x="53" y="34" width="22" height="18" rx="4" fill="#E0F2FE" />
        <path
          d="M80 34H111C115 34 118 37 118 41V52H80V34Z"
          fill="#BAE6FD"
        />
        <line
          x1="88"
          y1="37"
          x2="96"
          y2="49"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
        <ellipse cx="48" cy="73" rx="10" ry="5.5" fill="#1E3A8A" />
        <circle cx="48" cy="73" r="2.5" fill="#FACC15" />

        {blink ? (
          <>
            <path
              d="M95 71C97 69 100 69 102 71"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M107 71C109 69 112 69 114 71"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="98" cy="71" r="3.4" fill="#FFFFFF" />
            <circle
              cx={side === "left" ? "97.2" : "98.8"}
              cy={mood === "thinking" ? "69.8" : "71"}
              r="2"
              fill="#111827"
            />
            <circle cx="99.3" cy="70" r="0.8" fill="#FFFFFF" />

            <circle cx="110" cy="71" r="3.4" fill="#FFFFFF" />
            <circle
              cx={side === "left" ? "109.2" : "110.8"}
              cy={mood === "thinking" ? "69.8" : "71"}
              r="2"
              fill="#111827"
            />
            <circle cx="111.3" cy="70" r="0.8" fill="#FFFFFF" />
          </>
        )}

        <ellipse cx="93" cy="76" rx="3" ry="1.6" fill="#F9A8D4" opacity="0.85" />
        <path
          d="M101 76C103 78.5 106 78.5 108 76"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <rect x="120" y="69" width="5" height="8" rx="2.5" fill="#FDE68A" />
        <rect x="13" y="81" width="114" height="5" rx="2.5" fill="#1F2937" />
        <circle cx="40" cy="88" r="11" fill="#111827" />
        <circle cx="40" cy="88" r="5.5" fill="#9CA3AF" />
        <circle cx="40" cy="88" r="2.5" fill="#7F1D1D" />
        <circle cx="100" cy="88" r="11" fill="#111827" />
        <circle cx="100" cy="88" r="5.5" fill="#9CA3AF" />
        <circle cx="100" cy="88" r="2.5" fill="#7F1D1D" />
      </svg>
    </motion.div>
  );
}

export default function SltbParcelCaseStudy() {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [personaIdx, setPersonaIdx] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [zoomedAsset, setZoomedAsset] = useState<ZoomedAsset | null>(null);
  const [preferredVoice, setPreferredVoice] =
    useState<SpeechSynthesisVoice | null>(null);

  const [pollStep, setPollStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, string>
  >({});

  const activeStep = STORY_STEPS[currentStepIdx];
  const activePersona = PERSONAS[personaIdx];
  const currentPoll = USABILITY_QUESTIONS[pollStep];

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;

      const preferredNames = [
        "Google UK English Female",
        "Microsoft Aria Online (Natural)",
        "Microsoft Jenny Online (Natural)",
        "Samantha",
        "Karen",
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

    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedAsset(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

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

          const playBeep = (start: number, freq: number, dur: number) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, start);
            osc.frequency.exponentialRampToValueAtTime(
              freq * 1.12,
              start + dur
            );

            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(0.06, start + dur * 0.25);
            gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(start);
            osc.stop(start + dur);
          };

          playBeep(now, 620, 0.08);
          playBeep(now + 0.11, 780, 0.1);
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
        utterance.rate = 1.03;
        utterance.pitch = 1.18;
        utterance.volume = 0.95;

        setTimeout(() => {
          window.speechSynthesis.speak(utterance);
        }, 180);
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
    <main className="min-h-screen bg-white text-[#111111] selection:bg-[#7F1D1D] selection:text-white pb-48 relative">
      {/* Top Navigation */}
      <div className="max-w-3xl mx-auto px-6 pt-10 pb-6 flex items-center justify-between">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#7F1D1D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Selected Work
        </Link>

        <div className="flex items-center gap-3">
          <a
            href={GITHUB_FRONTEND_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7F1D1D] hover:underline"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>Frontend</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <span className="text-gray-300">|</span>
          <a
            href={GITHUB_BACKEND_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7F1D1D] hover:underline"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>Backend</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Editorial Hero Header — 3-Role Home Dashboards Only */}
      <header className="max-w-3xl mx-auto px-6 pt-2 pb-14">
        <div className="space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.15]">
              SLTB Parcel Delivery &amp;{" "}
              <span className="text-[#7F1D1D]">Tracking System</span> across 3
              mobile roles.
            </h1>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 rounded-full bg-[#7F1D1D] text-white text-xs font-semibold">
                Customer • Conductor • Counter
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FAF5F5] border border-[#E8DCDC] text-[#7F1D1D] text-xs font-medium">
                UI/UX Design &amp; React Native
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F8FAFC] border border-gray-200 text-gray-700 text-xs font-medium">
                Final Year Research
              </span>
            </div>
          </div>

          {/* 3-Phone Staggered Home Dashboards */}
          <div className="space-y-3">
            <HeroThreePhoneShowcase onZoom={setZoomedAsset} />
            <p className="pl-3.5 border-l-2 border-[#7F1D1D] text-xs text-gray-500 leading-relaxed">
              Three synchronized mobile apps: Customer App Home (left), Bus
              Conductor App Home (center), and Counter Staff Depot Home (right).
            </p>
          </div>

          {/* 4-Column Project Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#FAF7F7] border border-[#E8DCDC]">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                ROLE &amp; RESEARCHER
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">
                UI/UX &amp; Dev • C.N.H. Ramesha
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                SUPERVISOR
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">
                Dr. Rasika Rajapaksha
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                DELIVERABLES
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">
                3 Mobile Apps &amp; QR Backend
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                OUTCOME
              </p>
              <p className="mt-1 text-xs font-bold text-[#111111]">
                4.83/5 Accuracy • SLTB Validated
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Single-Column Presentation + UX Case Study Flow */}
      <div className="max-w-3xl mx-auto px-6 space-y-24">
        {/* TOPIC 01: Introduction, Background & Existing Parcel Process */}
        <motion.section
          id="introduction"
          onViewportEnter={() => setCurrentStepIdx(0)}
          viewport={{ amount: 0.25 }}
          className="scroll-mt-24 space-y-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#7F1D1D]">
            — 01. INTRODUCTION &amp; EXISTING PROCESS
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            SLTB Bus Network &amp; Existing Manual Parcel Workflow
          </h2>
          <p className="text-gray-600 leading-relaxed">
            The Sri Lanka Transport Board (SLTB) operates public transportation
            and island-wide parcel handling across Sri Lanka involving three
            operational users: <strong>01 — Customer</strong>,{" "}
            <strong>02 — Bus Conductor</strong>, and{" "}
            <strong>03 — Counter Staff</strong>.
          </p>

          <div className="p-5 rounded-2xl bg-[#FAF7F7] border border-[#E8DCDC] space-y-5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              SUB-TOPIC • EXISTING MANUAL WORKFLOW &amp; CHALLENGES
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {[
                { step: "01", title: "Customer", desc: "Hands over parcel" },
                { step: "02", title: "Conductor", desc: "Manual paper entry" },
                { step: "03", title: "SLTB Bus", desc: "Transit without GPS" },
                { step: "04", title: "Destination", desc: "Arrives at depot" },
                { step: "05", title: "Receiver", desc: "Manual handover" },
              ].map((s) => (
                <div
                  key={s.step}
                  className="p-3 rounded-xl bg-white border border-[#E8DCDC]"
                >
                  <span className="text-[10px] font-bold text-[#7F1D1D]">
                    {s.step}
                  </span>
                  <p className="text-xs font-bold text-[#111111] mt-0.5">
                    {s.title}
                  </p>
                  <p className="text-[10.5px] text-gray-500 mt-0.5">{s.desc}</p>
                </div>
              ))}
            </div>

            {/* Key Problems in Existing Manual Workflow */}
            <div className="pt-1 space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#7F1D1D]">
                CORE PROBLEMS IDENTIFIED
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {MANUAL_PROBLEMS.map((prob) => (
                  <div
                    key={prob.num}
                    className="p-3.5 rounded-2xl bg-white border border-[#E8DCDC] flex items-start gap-3"
                  >
                    <span className="px-2 py-0.5 rounded-md bg-[#7F1D1D] text-white text-[10px] font-bold shrink-0 mt-0.5">
                      {prob.num}
                    </span>
                    <div>
                      <h3 className="text-xs font-bold text-[#111111]">
                        {prob.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-gray-600 leading-relaxed">
                        {prob.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="pl-3 border-l-2 border-[#7F1D1D] text-xs text-gray-600">
              <strong>Alternative Path:</strong> Receiver Unavailable → Counter
              / Depot → Parcel Storage → Manual Return Process
            </p>
          </div>
        </motion.section>

        {/* TOPIC 02: 3 Interactive User Personas + Visual System & UX Laws */}
        <motion.section
          id="personas-ux"
          onViewportEnter={() => setCurrentStepIdx(1)}
          viewport={{ amount: 0.15 }}
          className="scroll-mt-24 space-y-12"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#7F1D1D]">
                  — 02. USER PERSONAS &amp; UX SYSTEM
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                  Three sides of the bus parcel ecosystem
                </h2>
              </div>

              <div className="inline-flex p-1 rounded-full bg-[#FAF7F7] border border-[#E8DCDC]">
                {PERSONAS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPersonaIdx(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      personaIdx === idx
                        ? "bg-[#7F1D1D] text-white shadow-sm"
                        : "text-gray-600 hover:text-[#7F1D1D]"
                    }`}
                  >
                    {p.tabLabel}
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
                  <span className="text-xs font-bold text-[#7F1D1D]">
                    {activePersona.tag}
                  </span>
                  <span className="text-[11px] text-gray-400">
                    {personaIdx + 1} / {PERSONAS.length}
                  </span>
                </div>

                <CaseStudyAsset
                  src={activePersona.image}
                  alt={activePersona.name}
                  aspectClass="aspect-[16/10]"
                  placeholderLabel="1400 × 900 px"
                  caption={activePersona.caption}
                  onZoom={setZoomedAsset}
                />

                <p className="pl-3.5 border-l-2 border-[#7F1D1D] text-xs text-gray-500 leading-relaxed">
                  {activePersona.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                VISUAL SYSTEM • COLOR &amp; TYPOGRAPHY
              </p>
              <span className="text-[10px] font-semibold text-[#7F1D1D]">
                SLTB Parcel UI Tokens
              </span>
            </div>

            <div className="p-5 sm:p-6 rounded-3xl border border-[#E8DCDC] bg-[#FAF7F7]/80 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STYLE_GUIDE.colors.map((c) => (
                  <div
                    key={c.hex}
                    className="p-3 rounded-2xl bg-white border border-[#E8DCDC] space-y-2.5"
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
                      <p className="text-[11px] font-semibold text-[#7F1D1D] mt-0.5">
                        {c.name}
                      </p>
                      <p className="text-[10px] text-gray-500 leading-tight mt-0.5">
                        {c.usage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E8DCDC]">
                {STYLE_GUIDE.typography.map((t) => (
                  <div
                    key={t.font}
                    className="p-4 rounded-2xl bg-white border border-[#E8DCDC] flex items-center gap-3.5"
                  >
                    <span
                      className={`text-3xl sm:text-4xl text-[#111111] select-none ${t.sampleClass}`}
                    >
                      Aa
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#111111]">
                        {t.font}
                      </p>
                      <p className="text-[11px] font-semibold text-[#7F1D1D]">
                        {t.role}
                      </p>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {t.weights}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#7F1D1D]">
              REFINEMENT • THREE UX LAWS THAT SHAPED DECISIONS
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {UX_LAWS.map((item) => (
                <div
                  key={item.law}
                  className="p-5 rounded-2xl bg-[#FAF7F7] border border-[#E8DCDC] space-y-2"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#7F1D1D] text-white text-[10px] font-bold">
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

        {/* TOPIC 03: COMPLETE PARCEL PROCESS */}
        <motion.section
          id="complete-process"
          onViewportEnter={() => setCurrentStepIdx(2)}
          viewport={{ amount: 0.2 }}
          className="scroll-mt-24 space-y-8 pt-6 border-t border-[#F0E6E6]"
        >
          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#7F1D1D]">
              — 03. COMPLETE PARCEL PROCESS (SYSTEM OVERVIEW)
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              End-to-End Parcel Lifecycle Before Exploring the 3 Apps
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To understand how the <strong>Customer</strong>,{" "}
              <strong>Bus Conductor</strong>, and{" "}
              <strong>Counter Staff</strong> mobile apps work together, follow
              the complete two-path lifecycle below: a{" "}
              <strong>7-step Normal Delivery Path</strong> and an automated{" "}
              <strong>10-step Return Process</strong> if the receiver is
              unavailable.
            </p>
          </div>

          <div className="space-y-2.5">
            <CaseStudyAsset
              src="/images/sltb/complete-parcel-process.png"
              alt="Complete Parcel Process — Normal Delivery & Return Workflow"
              aspectClass="aspect-[21/9]"
              fitMode="contain"
              placeholderLabel="Save your Complete Parcel Process diagram as public/images/sltb/complete-parcel-process.png"
              caption="Complete Parcel Process: 7-Step Normal Parcel Delivery Process (top) and 10-Step Receiver Not Available Return Process (bottom)."
              onZoom={setZoomedAsset}
            />
            <p className="pl-3.5 border-l-2 border-[#7F1D1D] text-xs text-gray-500">
              Click the diagram above to zoom in and inspect how each QR scan
              hands control between Customer, Conductor, and Counter Staff.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-3xl bg-[#F8FAFC] border border-gray-200/90 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-block px-3 py-1 rounded-lg bg-[#1E3A8A] text-white text-xs font-bold">
                01 • Normal Parcel Delivery Process (Steps 1 – 7)
              </span>
              <span className="text-[11px] font-semibold text-[#1E3A8A]">
                Customer → Conductor → Destination Receiver
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {NORMAL_DELIVERY_STEPS.map((st) => (
                <div
                  key={st.num}
                  className="p-3.5 rounded-2xl bg-white border border-gray-200/80 space-y-1"
                >
                  <span className="inline-flex w-6 h-6 rounded-full bg-[#1E3A8A] text-white text-[11px] font-bold items-center justify-center">
                    {st.num}
                  </span>
                  <h3 className="text-xs font-bold text-[#111111] pt-1">
                    {st.title}
                  </h3>
                  <p className="text-[10.5px] text-gray-500 leading-snug">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-3xl bg-[#FAF5F5] border border-[#E8DCDC] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-block px-3 py-1 rounded-lg bg-[#7F1D1D] text-white text-xs font-bold">
                02 • Receiver Not Available — Return Process (Steps 1 – 10)
              </span>
              <span className="text-[11px] font-semibold text-[#7F1D1D]">
                Triggered automatically at Step 6 if receiver is unavailable
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {RETURN_PROCESS_STEPS.map((st) => (
                <div
                  key={st.num}
                  className="p-3 rounded-2xl bg-white border border-[#E8DCDC] space-y-1"
                >
                  <span className="inline-flex w-6 h-6 rounded-full bg-[#7F1D1D] text-white text-[10px] font-bold items-center justify-center">
                    {st.num}
                  </span>
                  <h3 className="text-[11.5px] font-bold text-[#111111] pt-0.5">
                    {st.title}
                  </h3>
                  <p className="text-[10px] text-gray-500 leading-snug">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* TOPIC 04: 01. CUSTOMER MOBILE APPLICATION */}
        <RoleAppShowcaseSection
          id="customer-app"
          stepIndex={3}
          onEnter={setCurrentStepIdx}
          accentColor="#7F1D1D"
          icon={Smartphone}
          data={CUSTOMER_APP}
          onZoom={setZoomedAsset}
        />

        {/* TOPIC 05: 02. BUS CONDUCTOR MOBILE APPLICATION */}
        <RoleAppShowcaseSection
          id="conductor-app"
          stepIndex={4}
          onEnter={setCurrentStepIdx}
          accentColor="#5C1515"
          icon={Bus}
          data={CONDUCTOR_APP}
          onZoom={setZoomedAsset}
        />

        {/* TOPIC 06: 03. COUNTER STAFF MOBILE APPLICATION */}
        <RoleAppShowcaseSection
          id="counter-app"
          stepIndex={5}
          onEnter={setCurrentStepIdx}
          accentColor="#450A0A"
          icon={Store}
          data={COUNTER_APP}
          onZoom={setZoomedAsset}
        />

        {/* TOPIC 07: Engineering, GitHub Links, Demo Video, SLTB Validation & Conclusion */}
        <motion.section
          id="development-validation"
          onViewportEnter={() => setCurrentStepIdx(6)}
          viewport={{ amount: 0.1 }}
          className="scroll-mt-24 space-y-12 pt-8 border-t border-[#F0E6E6]"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#7F1D1D]">
                  — 07. ENGINEERING, DEMO VIDEO &amp; SLTB VALIDATION
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  System Architecture, Full-Stack Build &amp; GitHub
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={GITHUB_FRONTEND_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-[#7F1D1D] transition-colors shadow-sm"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>Frontend Repo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={GITHUB_BACKEND_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF7F7] border border-[#E8DCDC] text-[#7F1D1D] text-xs font-bold hover:bg-[#7F1D1D] hover:text-white transition-colors shadow-sm"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>Backend Repo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              All three mobile applications connect to a unified{" "}
              <strong>Node.js &amp; Express.js REST API</strong> with{" "}
              <strong>JWT Role-Based Access Control</strong>, real-time{" "}
              <strong>QR integration</strong>, and{" "}
              <strong>MongoDB Atlas</strong> cloud storage.
            </p>

            <div className="space-y-2">
              <CaseStudyAsset
                src="/images/sltb/system-architecture.png"
                alt="System Architecture & Technology Stack"
                aspectClass="aspect-video"
                fitMode="contain"
                placeholderLabel="Save your System Architecture & Technology Stack slide as public/images/sltb/system-architecture.png"
                caption="System Architecture & Technology Stack: React Native mobile apps communicating with Node.js/Express REST API and MongoDB Database."
                onZoom={setZoomedAsset}
              />
              <p className="pl-3.5 border-l-2 border-[#7F1D1D] text-xs text-gray-500">
                Full-stack architecture connecting Customer, Conductor, and
                Counter Staff apps via JWT-secured REST endpoints.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                <Video className="w-3.5 h-3.5 text-[#7F1D1D]" />
                <span>DEVELOPMENT WALKTHROUGH • LIVE APP DEMO VIDEO</span>
              </div>
              <span className="text-[10px] font-bold text-[#7F1D1D]">
                React Native + QR Live Test
              </span>
            </div>

            <div className="rounded-3xl overflow-hidden border border-[#E8DCDC] bg-[#1A1414] shadow-[0_16px_40px_rgba(127,29,29,0.12)] aspect-video w-full">
              <iframe
                src="https://player.vimeo.com/video/1259042272?badge=0&autopause=0&player_id=0&app_id=58479"
                className="w-full h-full border-0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                allowFullScreen
                loading="lazy"
                title="SLTB Parcel Delivery App Demo"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pl-3.5 border-l-2 border-[#7F1D1D]">
              <p className="text-xs text-gray-500">
                End-to-end development walkthrough demonstrating parcel booking,
                QR generation, conductor camera scanning, and depot counter
                handover.
              </p>
              <a
                href="https://vimeo.com/1259042272?share=copy&fl=sv&fe=ci"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#7F1D1D] hover:underline shrink-0"
              >
                Watch on Vimeo ↗
              </a>
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
              <MailCheck className="w-3.5 h-3.5 text-[#7F1D1D]" />
              <span>REAL-WORLD VALIDATION • SLTB HEAD OFFICE INVITATION</span>
            </div>

            <CaseStudyAsset
              src="/images/sltb/sltb-validation-email.png"
              alt="SLTB Head Office Official Validation Invitation"
              aspectClass="aspect-video"
              fitMode="contain"
              placeholderLabel="Save your SLTB Validation email screenshot as public/images/sltb/sltb-validation-email.png"
              caption="Official invitation from the Manager R&D, Training Division, SLTB Head Office to discuss mobile parcel delivery across the SLTB bus network."
              onZoom={setZoomedAsset}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#FAF7F7] border border-[#E8DCDC]">
                <p className="text-2xl font-extrabold text-[#7F1D1D]">
                  4.83 / 5.0
                </p>
                <p className="text-xs font-bold text-[#111111] mt-1">
                  Tracking Accuracy
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Functional, integration &amp; QR performance validated
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF7F7] border border-[#E8DCDC]">
                <p className="text-2xl font-extrabold text-[#7F1D1D]">
                  4.63 / 5.0
                </p>
                <p className="text-xs font-bold text-[#111111] mt-1">
                  UI Clarity &amp; Usability
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Evaluated with SLTB staff &amp; passengers
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF7F7] border border-[#E8DCDC]">
                <p className="text-2xl font-extrabold text-[#1E3A8A]">
                  SLTB Invited
                </p>
                <p className="text-xs font-bold text-[#111111] mt-1">
                  Industry Validation
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Invited by SLTB Head Office (Mgr R&amp;D, Training Division) to discuss this project
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-3xl border border-[#E8DCDC] bg-white shadow-sm space-y-5">
            <div className="flex items-center gap-2">
              {USABILITY_QUESTIONS.map((_, idx) => (
                <div key={idx} className="flex items-center flex-1 last:flex-none">
                  <button
                    type="button"
                    onClick={() => setPollStep(idx)}
                    aria-label={`Question ${idx + 1}`}
                    className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                      idx === pollStep
                        ? "bg-[#7F1D1D] ring-4 ring-[#7F1D1D]/15"
                        : selectedAnswers[idx]
                        ? "bg-[#7F1D1D]"
                        : "bg-gray-200"
                    }`}
                  />
                  {idx < USABILITY_QUESTIONS.length - 1 && (
                    <div
                      className={`h-[1.5px] flex-1 mx-1.5 ${
                        selectedAnswers[idx] ? "bg-[#7F1D1D]/40" : "bg-gray-200"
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
                          ? "bg-[#7F1D1D] text-white border-[#7F1D1D]"
                          : "bg-white text-gray-700 border-gray-200 hover:border-[#7F1D1D]"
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
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7F1D1D] text-white text-xs font-bold hover:bg-[#5C0F0F] transition-colors cursor-pointer"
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

          <div className="p-7 sm:p-9 rounded-3xl bg-[#7F1D1D] text-white space-y-5">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-wider">
              <Lightbulb className="w-4 h-4" />
              <span>Conclusion &amp; Recommendations (Future Work)</span>
            </div>
            <p className="text-xl sm:text-2xl font-semibold leading-snug">
              Core objectives achieved—demonstrating technical feasibility for
              SLTB parcel digitization ahead of depot pilot testing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/15 text-xs text-white/85 leading-relaxed">
              <div>
                <p className="font-bold text-white mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                  <span>01 – 03: Field &amp; Tracking Upgrades</span>
                </p>
                <p>
                  01. Digital Proof of Delivery • 02. Smart Route Planning • 03.
                  GPS / Real-Time Bus Location Tracking.
                </p>
              </div>
              <div>
                <p className="font-bold text-white mb-1 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-amber-300" />
                  <span>04 – 05: Administration &amp; Accessibility</span>
                </p>
                <p>
                  04. Web-Based Admin Dashboard • 05. Multi-Language Support
                  (Sinhala, Tamil &amp; English).
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            <Link
              href="/work"
              className="text-sm font-semibold text-gray-500 hover:text-[#111111] transition-colors"
            >
              ← Back to All Projects
            </Link>
            <Link
              href="/work/failhub"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003366] hover:underline transition-colors"
            >
              Next Project: FailHub
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.section>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {zoomedAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedAsset(null)}
            className="fixed inset-0 z-50 bg-[#1F1A1A]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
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
                  <h3 className="text-sm font-bold text-[#7F1D1D]">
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
                  className="w-9 h-9 rounded-full bg-[#FAF7F7] hover:bg-[#7F1D1D] text-gray-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-[78vh] overflow-auto bg-[#FAF7F7] flex items-center justify-center p-4">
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

      {/* Floating Cute Maroon SLTB Bus Guide */}
      <motion.div
        layout
        transition={{
          type: "spring",
          stiffness: 140,
          damping: 20,
        }}
        className={`fixed bottom-24 z-40 max-w-[340px] sm:max-w-[395px] flex items-end gap-3 px-4 pointer-events-none ${
          activeStep.side === "left"
            ? "left-2 sm:left-8 flex-row"
            : "right-2 sm:right-28 flex-row-reverse"
        }`}
      >
        <div className="pointer-events-auto">
          <CuteRedBusCharacter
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
            className="pointer-events-auto p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#7F1D1D]/25 shadow-[0_14px_34px_rgba(127,29,29,0.14)]"
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7F1D1D]">
                {activeStep.badge}
              </span>
              <button
                type="button"
                onClick={() => setSoundEnabled((prev) => !prev)}
                title={soundEnabled ? "Mute RedBus" : "Unmute RedBus"}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FAF5F5] border border-[#E8DCDC] text-[10px] font-semibold text-[#7F1D1D] hover:bg-[#7F1D1D] hover:text-white transition-colors cursor-pointer"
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
                        ? "w-4 bg-[#7F1D1D]"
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
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#7F1D1D] hover:underline cursor-pointer"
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