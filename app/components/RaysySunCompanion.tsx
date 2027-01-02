"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, RotateCcw } from "lucide-react";

interface Message {
  id: string;
  sender: "raysy" | "user";
  text: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "welcome-1",
    sender: "raysy",
    text: "Hi! I’m RAYSY ☀️, a little sunbeam living in the corner of Hiruni’s portfolio. Ask me about her UI/UX work, mobile/web builds, graphic design, or the story behind me!",
  },
];

const QUICK_PROMPTS = [
  "Your story?",
  "Who is Hiruni?",
  "Tell me about SLTB & Cashewly",
  "How to hire her?",
];

function getRaysyReply(input: string): string {
  const q = input.toLowerCase();

  const asksSltb =
    q.includes("sltb") || q.includes("parcel") || q.includes("bus");
  const asksCashewly = q.includes("cashewly") || q.includes("cashew");

  if (asksSltb && asksCashewly) {
    return "SLTB Parcel System digitizes intercity bus parcel logistics across 3 mobile roles (React Native, Node.js & UX), while Cashewly is a Next.js commerce & B2B sourcing platform with flavor exploration and box-building flows.";
  }
  if (asksSltb) {
    return "SLTB Parcel System is a UI/UX and Mobile & Web Dev project digitizing intercity bus parcel logistics across 3 mobile roles using React Native, Node.js, and UX workflows.";
  }
  if (asksCashewly) {
    return "Cashewly is both a UI/UX and Mobile & Web Dev project—a smart cashew commerce and B2B sourcing platform with storefront, flavor exploration, and box-building experiences in Next.js.";
  }
  if (q.includes("failhub")) {
    return "FailHub is Hiruni’s UX case study designing a safe, stigma-free space for professionals to share real career failures and lessons learned—not just highlight reels. It features a home dashboard, a 'Where I'm Stuck?' post flow (with privacy and category controls), and a Mentors space, built around personas like Alex Johnson and Sarah Thompson. You can read it on Behance: https://www.behance.net/gallery/247438915/Failhub-A-Safe-Space-for-Professional-Failures";
  }
  if (q.includes("skynova") || q.includes("drone")) {
    return "SkyNova Drone is an autonomous aerial solutions web UI/UX case study focused on clean technical storytelling, clear product hierarchy, and modern contrast.";
  }
  if (
    q.includes("graphic") ||
    q.includes("aurelia") ||
    q.includes("pizza") ||
    q.includes("poster") ||
    q.includes("sri lanka") ||
    q.includes("logo")
  ) {
    return "In Graphic Design, Hiruni created the Aurelia Logo Design (minimalist butterfly wordmark in Illustrator), the Delicious Pizza Poster campaign, and the Travel Sri Lanka Poster with a lotus-petal editorial layout.";
  }
  if (
    q.includes("you") ||
    q.includes("raysy") ||
    q.includes("sun") ||
    q.includes("story") ||
    q.includes("born") ||
    q.includes("name") ||
    q.includes("meaning")
  ) {
    return "In Sinhala, ‘Hiru’ (from Hiruni) means the Sun. So Hiruni is the Sun, and I’m RAYSY, the warm rays of light shining from it! I started as a tiny doodle during her early-morning design sessions before sunrise.";
  }
  if (q.includes("who") || q.includes("hiruni") || q.includes("about her")) {
    return "Hiruni Ramesha is a Design Engineer from Matara, Sri Lanka! She bridges Google-certified UI/UX design with React, Next.js, and mobile development, often fueled by hot tea before sunrise while I watch from the window.";
  }
  if (
    q.includes("project") ||
    q.includes("work") ||
    q.includes("case stud") ||
    q.includes("portfolio")
  ) {
    return "Her current Work showcase spans UI/UX Design (SLTB Parcel System, Cashewly, FailHub, SkyNova Drone), Mobile & Web Dev (SLTB Parcel System, Cashewly), and Graphic Design (Aurelia Logo, Delicious Pizza Poster, Travel Sri Lanka Poster).";
  }
  if (
    q.includes("skill") ||
    q.includes("tool") ||
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("figma") ||
    q.includes("react") ||
    q.includes("next")
  ) {
    return "In design: Figma (Auto Layout, component systems & prototyping), Illustrator, Photoshop & Framer. In code: React, Next.js, TypeScript, Tailwind CSS, Node.js & mobile app development.";
  }
  if (
    q.includes("cert") ||
    q.includes("google") ||
    q.includes("edu") ||
    q.includes("university") ||
    q.includes("kelaniya")
  ) {
    return "Hiruni studied Information and Communication Technology at the University of Kelaniya, holds the Google UX Design Certificate, and brings 6 months of prior internship experience.";
  }
  if (
    q.includes("hire") ||
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("job") ||
    q.includes("freelance") ||
    q.includes("open")
  ) {
    return "She’s open to UI/UX Designer, Product Designer, and Frontend or Design Engineer roles (remote or on-site)! Reach her at hiruniramesha8@gmail.com or via the Contact page.";
  }
  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return "Hey there! ☀️ Glad you clicked on me. Want to hear my story, ask about FailHub or SLTB Parcel System, or see how to get in touch?";
  }

  return "Ooh, good question! While I’m just a small pocket sunbeam, you can explore all of Hiruni’s current projects in the Work section or drop her a message at hiruniramesha8@gmail.com. She replies fast!";
}

function RaysySunFace({
  size = 56,
  eyeOffset = { x: 0, y: 0 },
  isBlinking = false,
  isThinking = false,
  isHovered = false,
  mini = false,
}: {
  size?: number;
  eyeOffset?: { x: number; y: number };
  isBlinking?: boolean;
  isThinking?: boolean;
  isHovered?: boolean;
  mini?: boolean;
}) {
  const rays = Array.from({ length: 8 }, (_, i) => {
    const rad = (i * 45 * Math.PI) / 180;
    const innerR = mini ? 21.5 : 22;
    const outerR = mini ? 26.5 : 27.5;
    return {
      x1: +(32 + innerR * Math.cos(rad)).toFixed(2),
      y1: +(32 + innerR * Math.sin(rad)).toFixed(2),
      x2: +(32 + outerR * Math.cos(rad)).toFixed(2),
      y2: +(32 + outerR * Math.sin(rad)).toFixed(2),
    };
  });

  return (
    <div
      style={{ width: size, height: size }}
      className="relative flex items-center justify-center select-none"
    >
      {/* Rotating Sunbeams Layer */}
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: isHovered || isThinking ? 10 : 24,
          ease: "linear",
        }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {rays.map((ray, idx) => (
          <line
            key={idx}
            x1={ray.x1}
            y1={ray.y1}
            x2={ray.x2}
            y2={ray.y2}
            stroke="#F59E0B"
            strokeWidth={mini ? "3.2" : "2.8"}
            strokeLinecap="round"
          />
        ))}
      </motion.svg>

      {/* Static Sun Face Layer */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 pointer-events-none"
        aria-hidden="true"
      >
        {/* Main Warm Sun Body */}
        <circle
          cx="32"
          cy="32"
          r="16.5"
          fill="#FBBF24"
          stroke="#003366"
          strokeWidth="2.3"
        />

        {/* Soft Inner Sunlight Highlight */}
        <path
          d="M22.5 23.5C24.8 20.2 29 18.8 33.2 19.5"
          stroke="#FEF3C7"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Rosy Cheeks */}
        {!mini && (
          <>
            <circle cx="22.8" cy="35.2" r="2.1" fill="#F97316" opacity="0.45" />
            <circle cx="41.2" cy="35.2" r="2.1" fill="#F97316" opacity="0.45" />
          </>
        )}

        {/* Left Eye */}
        {isBlinking || isThinking ? (
          <path
            d="M24.2 30.5C25.3 29.1 27.3 29.1 28.4 30.5"
            stroke="#003366"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ) : (
          <g
            transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}
            style={{ transition: "transform 0.12s ease-out" }}
          >
            <circle cx="26.3" cy="30" r="2.3" fill="#003366" />
            <circle cx="27.1" cy="29.1" r="0.75" fill="#FFFFFF" />
          </g>
        )}

        {/* Right Eye */}
        {isBlinking ? (
          <path
            d="M35.6 30.5C36.7 29.1 38.7 29.1 39.8 30.5"
            stroke="#003366"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ) : (
          <g
            transform={`translate(${eyeOffset.x}, ${
              isThinking ? eyeOffset.y - 1.2 : eyeOffset.y
            })`}
            style={{ transition: "transform 0.12s ease-out" }}
          >
            <circle cx="37.7" cy="30" r="2.3" fill="#003366" />
            <circle cx="38.5" cy="29.1" r="0.75" fill="#FFFFFF" />
          </g>
        )}

        {/* Cute Mouth */}
        {isThinking ? (
          <circle cx="32" cy="36.8" r="1.7" fill="#003366" />
        ) : isHovered ? (
          <path
            d="M28.6 35.2C29.6 38.1 34.4 38.1 35.4 35.2Z"
            fill="#003366"
            stroke="#003366"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M29 35.2C30.3 37.1 33.7 37.1 35 35.2"
            stroke="#003366"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
}

export default function RaysySunCompanion() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [showGreetingBubble, setShowGreetingBubble] = useState(true);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 4200);
    return () => clearInterval(blinkInterval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowGreetingBubble(false), 8500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!launcherRef.current) return;
      const rect = launcherRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(2, Math.hypot(dx, dy) / 140);

      setEyeOffset({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      lastScrollY.current = currentY;

      if (Math.abs(delta) > 4) {
        setEyeOffset((prev) => ({
          x: prev.x,
          y: delta > 0 ? 1.9 : -1.9,
        }));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking, isOpen]);

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isThinking) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsThinking(true);

    setTimeout(() => {
      const replyText = getRaysyReply(trimmed);
      const botMsg: Message = {
        id: `r-${Date.now()}`,
        sender: "raysy",
        text: replyText,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsThinking(false);
    }, 650);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div
      data-cursor="hide"
      className="fixed bottom-16 right-6 sm:bottom-[72px] sm:right-8 z-[60] flex flex-col items-end"
    >
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="raysy-chat-box"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3.5 w-[330px] sm:w-[365px] rounded-2xl bg-white/95 backdrop-blur-xl border border-gray-200/90 shadow-[0_20px_50px_rgba(0,51,102,0.14)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-gradient-to-r from-[#FFFBEB] via-white to-[#F8FAFC] border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <RaysySunFace
                  size={34}
                  isThinking={isThinking}
                  isBlinking={isBlinking}
                  mini
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13.5px] font-bold tracking-tight text-[#003366]">
                      RAYSY
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <p className="text-[11px] text-gray-400 leading-none mt-0.5">
                    Sunlight from Hiruni’s creative world
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMessages(INITIAL_MESSAGES)}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="p-1.5 rounded-full text-gray-400 hover:text-[#003366] hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="p-1.5 rounded-full text-gray-400 hover:text-[#111111] hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="p-4 h-[265px] overflow-y-auto space-y-3 bg-[#FAFAFA]/70">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-[1.55] ${
                      msg.sender === "user"
                        ? "bg-[#003366] text-white rounded-br-xs"
                        : "bg-white text-[#111111] border border-gray-200/80 rounded-bl-xs shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {isThinking && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-xs bg-white border border-gray-200/80 text-[12px] text-gray-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3.5 py-2 bg-white border-t border-gray-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F8FAFC] text-[#003366] border border-gray-200/80 hover:border-[#003366] hover:bg-[#003366] hover:text-white transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form with Squashed RAYSY Sun Send Control */}
            <form
              onSubmit={handleFormSubmit}
              className="p-2.5 bg-white border-t border-gray-100 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask RAYSY anything..."
                className="flex-1 bg-[#F9FAFB] rounded-full px-3.5 py-2 text-[13px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#003366]/15 border border-gray-200/70"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
                disabled={!input.trim() || isThinking}
                aria-label="Send message"
                title="Send"
                className="w-9 h-9 rounded-full bg-[#FFFBEB] border border-[#F59E0B]/40 flex items-center justify-center disabled:opacity-45 cursor-pointer shrink-0 shadow-xs"
              >
                <RaysySunFace size={26} isThinking={isThinking} mini />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sun Launcher Button + Speech Pill */}
      <div className="flex items-center gap-2.5">
        <AnimatePresence>
          {!isOpen && (showGreetingBubble || isHovered) && (
            <motion.button
              type="button"
              onClick={() => {
                setIsOpen(true);
                setShowGreetingBubble(false);
              }}
              initial={{ opacity: 0, x: 10, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/90 shadow-[0_8px_24px_rgba(0,51,102,0.08)] text-[12px] font-medium text-[#111111] hover:border-[#003366] cursor-pointer"
            >
              <span>Hi, I&apos;m</span>
              <span className="font-bold text-[#003366]">RAYSY</span>
              <span>☀️ Ask me!</span>
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          ref={launcherRef}
          type="button"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setShowGreetingBubble(false);
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.93 }}
          aria-label="Toggle RAYSY AI Companion"
          className="w-16 h-16 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/90 shadow-[0_10px_30px_rgba(0,51,102,0.14)] flex items-center justify-center cursor-pointer relative group"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#FBBF24]/20 blur-md opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none"
          />
          <RaysySunFace
            size={52}
            eyeOffset={eyeOffset}
            isBlinking={isBlinking}
            isThinking={isThinking}
            isHovered={isHovered || isOpen}
          />
        </motion.button>
      </div>
    </div>
  );
}