"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Check, Copy, Loader2 } from "lucide-react";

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

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const contactEmail = "hiruniramesha8@gmail.com";

  // Subtle 3D Tilt & Spotlight for Contact Card
  const cardRef = useRef<HTMLDivElement>(null);
  const cardMouseX = useMotionValue(0);
  const cardMouseY = useMotionValue(0);
  const smoothCardX = useSpring(cardMouseX, { stiffness: 150, damping: 22 });
  const smoothCardY = useSpring(cardMouseY, { stiffness: 150, damping: 22 });
  const rotateX = useTransform(smoothCardY, [-0.5, 0.5], [2.5, -2.5]);
  const rotateY = useTransform(smoothCardX, [-0.5, 0.5], [-2.5, 2.5]);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    cardMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardMouseLeave = () => {
    cardMouseX.set(0);
    cardMouseY.set(0);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSending(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
      } else {
        setError(
          data.error || "Failed to send message. Please try emailing directly."
        );
      }
    } catch {
      setError("Network error. Please try again later.");
    } finally {
      setIsSending(false);
    }
  };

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
                className="hover:text-[#003366] active:scale-95 transition-all duration-200 inline-block"
              >
                About
              </Link>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Link
                href="/contact"
                className="text-[#003366] font-semibold relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-[#003366] after:rounded-full inline-block"
              >
                Contact
              </Link>
            </Magnetic>
          </nav>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="w-full max-w-[1440px] mx-auto px-8 md:px-14 py-14 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-12">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-[#003366] animate-pulse" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#003366]">
                  OPEN FOR OPPORTUNITIES
                </p>
              </motion.div>

              <h1 className="mt-3 text-5xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.04em] leading-none text-[#111111]">
                <MaskedLine delay={0.12}>
                  Let&apos;s <span className="text-[#003366]">Talk.</span>
                </MaskedLine>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 text-[16px] sm:text-[17px] leading-[1.65] text-gray-500 max-w-md"
              >
                Have a project in mind or looking for a UI/UX &amp; Frontend
                designer? Feel free to reach out directly or leave a message.
              </motion.p>
            </div>

            {/* Direct Email */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                EMAIL
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-[#003366] hover:text-[#111111] transition-colors duration-200 break-all"
                >
                  {contactEmail}
                </a>

                <Magnetic strength={0.3}>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium active:scale-95 transition-all duration-200 cursor-pointer ${
                      copied
                        ? "bg-[#003366] text-white shadow-xs"
                        : "bg-gray-100 text-gray-600 hover:bg-[#003366] hover:text-white"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </motion.div>

            {/* Location & Socials */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                  BASED IN
                </p>
                <p className="mt-2.5 text-[15px] font-medium text-[#111111]">
                  Matara, Sri Lanka
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Open to Remote &amp; On-site
                </p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                  PROFILES
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <Magnetic strength={0.35}>
                    <a
                      href="https://www.linkedin.com/in/hiruni-ramesha/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center font-bold text-[15px] text-gray-600 hover:border-[#003366] hover:bg-[#003366] hover:text-white active:scale-95 transition-colors duration-200"
                    >
                      in
                    </a>
                  </Magnetic>

                  <Magnetic strength={0.35}>
                    <a
                      href="https://www.behance.net/hiruniramesha"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Behance"
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center font-bold text-[15px] text-gray-600 hover:border-[#003366] hover:bg-[#003366] hover:text-white active:scale-95 transition-colors duration-200"
                    >
                      Bē
                    </a>
                  </Magnetic>

                  <Magnetic strength={0.35}>
                    <a
                      href="https://dribbble.com/Hiru2001"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Dribbble"
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-[#003366] hover:bg-[#003366] hover:text-white active:scale-95 transition-colors duration-200"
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
                  </Magnetic>

                  <Magnetic strength={0.35}>
                    <a
                      href="https://github.com/Ramesha1122"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-[#003366] hover:bg-[#003366] hover:text-white active:scale-95 transition-colors duration-200"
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
                  </Magnetic>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Tilt Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1200 }}
            className="lg:col-span-6"
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="bg-[#F9FAFB] rounded-2xl p-8 sm:p-11 border border-gray-100/80 transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(0,51,102,0.06)]"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 20,
                      delay: 0.1,
                    }}
                    className="w-11 h-11 rounded-full bg-[#003366] text-white flex items-center justify-center mb-5 shadow-sm"
                  >
                    <Check className="w-5 h-5 stroke-[2.2]" />
                  </motion.div>
                  <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#111111]">
                    Message sent
                  </h2>
                  <p className="mt-2 text-[15px] text-gray-500 leading-relaxed">
                    Thank you,{" "}
                    <span className="font-medium text-[#111111]">{name}</span>.
                    I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="group mt-7 inline-flex items-center gap-1 text-sm font-semibold text-[#003366] hover:text-[#111111] active:scale-95 transition-all duration-200 cursor-pointer"
                  >
                    <span>Send another message</span>
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-gray-500 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-white rounded-xl border border-gray-200/80 px-4 py-3.5 text-[15px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/10 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-gray-500 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-white rounded-xl border border-gray-200/80 px-4 py-3.5 text-[15px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/10 transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-gray-500 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message..."
                      className="w-full bg-white rounded-xl border border-gray-200/80 px-4 py-3.5 text-[15px] text-[#111111] placeholder:text-gray-400 focus:outline-none focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/10 transition-all duration-200 resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-600 font-medium">{error}</p>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#003366] text-white text-[15px] font-medium hover:bg-[#111111] disabled:opacity-60 transition-colors duration-200 cursor-pointer inline-flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(0,51,102,0.12)]"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-[1440px] mx-auto px-8 md:px-14 py-8 border-t border-gray-100 flex items-center justify-between text-[14px] text-gray-400">
        <p>© 2026 Hiruni Ramesha</p>
        <Magnetic strength={0.25}>
          <Link
            href="/work"
            className="group inline-flex items-center gap-1 font-medium text-gray-600 hover:text-[#003366] active:scale-95 transition-all duration-200"
          >
            <span>Work</span>
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Magnetic>
      </footer>
    </div>
  );
}