"use client";

import { Suspense } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

interface GraphicProjectDetail {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  industry: string;
  type: string;
  tools: string;
  images: string[];
  description: string;
  highlights: string[];
}

const GRAPHIC_PROJECTS: GraphicProjectDetail[] = [
  {
    slug: "aurelia-logo",
    title: "AURELIA LOGO DESIGN",
    subtitle: "Minimalist Butterfly Wordmark & Packaging Mockup",
    year: "2026",
    category: "GRAPHIC DESIGN",
    industry: "Brand Identity & Cosmetics",
    type: "Logo & Packaging Design",
    tools: "Adobe Illustrator",
    images: [
      "/graphic/aurelia-logo.webp",
      "/graphic/aurelia-mockup.webp",
    ],
    description:
      "A minimalist, elegant wordmark and butterfly icon created for Aurelia. It is presented across three color variations in soft mauve, deep plum, and warm rose. The design extends cleanly onto cosmetic packaging, giving the brand a graceful look for both print and digital platforms.",
    highlights: [
      "Clean geometric butterfly icon paired with balanced typography",
      "Three cohesive color palettes tailored for different brand touchpoints",
      "Scalable vector design applied to a Fairness Cream packaging mockup",
    ],
  },
  {
    slug: "pizza-poster",
    title: "DELICIOUS PIZZA POSTER",
    subtitle: "Vibrant Social Media & Food Marketing Campaign",
    year: "2026",
    category: "GRAPHIC DESIGN",
    industry: "Food & Beverage",
    type: "Promotional Poster Design",
    tools: "Adobe Photoshop / Illustrator",
    images: ["/graphic/pizza-poster.jpg"],
    description:
      "A vibrant promotional poster designed to drive quick customer action. It combines a deep forest-green background with appetizing food photography, bold typography, and clear call-to-action badges for easy ordering.",
    highlights: [
      "High-contrast forest-green backdrop that makes the food photography pop",
      "Strong typographic hierarchy guiding eyes straight to 'Order Now'",
      "Clear contact and hotline placement optimized for social media feeds",
    ],
  },
  {
    slug: "travel-sri-lanka",
    title: "TRAVEL SRI LANKA POSTER",
    subtitle: "Destination Tourism & Lotus-Petal Editorial Layout",
    year: "2026",
    category: "GRAPHIC DESIGN",
    industry: "Travel & Tourism",
    type: "Campaign Poster Design",
    tools: "Adobe Photoshop / Illustrator",
    images: ["/graphic/travel-sri-lanka.jpg"],
    description:
      "A destination marketing poster featuring iconic Sri Lankan landmarks like Sigiriya, the Nine Arch Bridge, and southern coastal views, framed inside a clean lotus-petal layout. It is paired with airy typography and a crisp booking section.",
    highlights: [
      "Custom lotus-petal collage highlighting iconic Sri Lankan destinations",
      "Airy, sunlit color palette evoking coastal travel and heritage",
      "Structured booking bar with clear contact details and call to action",
    ],
  },
];

function GraphicProjectContent() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const project = GRAPHIC_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-[#111111] selection:bg-[#003366] selection:text-white flex flex-col justify-between">
      {/* Top Header */}
      <header className="w-full max-w-[1440px] mx-auto px-8 md:px-14 py-6 border-b border-gray-100 flex items-center justify-between">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#003366] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Work</span>
        </Link>

        <Link
          href="/"
          className="text-[18px] font-bold tracking-[-0.02em] text-[#003366]"
        >
          Hiruni Ramesha
        </Link>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-[1160px] mx-auto px-8 md:px-14 py-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-[#003366]/10 text-[#003366] text-[11px] font-bold uppercase tracking-wider rounded-sm">
              {project.category}
            </span>
            <span className="text-sm font-medium text-gray-400">
              {project.year}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.03em] leading-[1.05] text-[#111111]">
            {project.title}
          </h1>
          <p className="mt-3 text-lg text-gray-500 max-w-2xl">
            {project.subtitle}
          </p>

          {/* Metadata Row */}
          <div className="mt-10 pt-6 border-t border-gray-200 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                INDUSTRY
              </p>
              <p className="mt-1 font-medium text-[#111111]">
                {project.industry}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                TYPE
              </p>
              <p className="mt-1 font-medium text-[#111111]">{project.type}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                TOOLS
              </p>
              <p className="mt-1 font-medium text-[#111111]">{project.tools}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                YEAR
              </p>
              <p className="mt-1 font-medium text-[#111111]">{project.year}</p>
            </div>
          </div>
        </motion.div>

        {/* Project Images Gallery (Stacked Vertically) */}
        <div className="mt-12 space-y-8">
          {project.images.map((imgSrc, idx) => (
            <motion.div
              key={imgSrc}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.12 + idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl overflow-hidden bg-[#FAFAFA] border border-gray-200 p-4 sm:p-8 flex items-center justify-center"
            >
              <img
                src={imgSrc}
                alt={`${project.title} preview ${idx + 1}`}
                className="w-full h-auto max-h-[75vh] object-contain rounded-xl shadow-sm"
              />
            </motion.div>
          ))}
        </div>

        {/* Project Description & Highlights (Stacked Vertically) */}
        <div className="mt-14 max-w-3xl space-y-12">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#003366] mb-3">
              ABOUT THE DESIGN
            </h2>
            <p className="text-base sm:text-[17px] leading-[1.8] text-gray-600">
              {project.description}
            </p>
          </div>

          <div className="pt-8 border-t border-gray-100">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#003366] mb-4">
              DESIGN HIGHLIGHTS
            </h2>
            <ul className="space-y-3.5 text-sm sm:text-[16px] text-gray-600">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#003366] shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#FAFAFA] border-t border-gray-200 mt-12">
        <div className="w-full max-w-[1440px] mx-auto px-8 md:px-14 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#003366] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View All Projects</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003366] hover:underline"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default function GraphicProjectPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <GraphicProjectContent />
    </Suspense>
  );
}