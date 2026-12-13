"use client";

import React, { useState, useEffect } from "react";

interface ScreenItem {
  id: number;
  title: string;
  image: string;
  description: string;
}

const FAILHUB_SCREENS: ScreenItem[] = [
  {
    id: 1,
    title: "Home Feed",
    image: "/images/failhub-home.png",
    description: "Community failure stories feed with upvote system.",
  },
  {
    id: 2,
    title: "Submit Story",
    image: "/images/failhub-post.png",
    description: "Clean distraction-free modal to share lessons learned.",
  },
];

export default function CaseStudyShowcase() {
  const [isMounted, setIsMounted] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <section className="w-full max-w-6xl mx-auto px-4 py-12">
        <div className="h-6 w-64 bg-slate-800/60 rounded animate-pulse mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64 bg-slate-800/40 rounded-xl animate-pulse" />
          <div className="h-64 bg-slate-800/40 rounded-xl animate-pulse" />
        </div>
      </section>
    );
  }

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-12 text-slate-100">
      <div className="space-y-4">
        <div className="text-xs font-semibold tracking-wider uppercase text-blue-400">
          CORE SCREENS (CLICK TO ENLARGE)
        </div>

        {/* Screens Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {FAILHUB_SCREENS.map((screen) => (
            <div
              key={screen.id}
              onClick={() => setSelectedImage(screen.image)}
              className="group cursor-pointer rounded-xl bg-slate-900/80 border border-slate-800 overflow-hidden hover:border-blue-500/50 transition-all"
            >
              <div className="aspect-video bg-slate-950 flex items-center justify-center overflow-hidden">
                <img
                  src={screen.image}
                  alt={screen.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="text-base font-semibold text-white">
                  {screen.title}
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  {screen.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Enlarged Screen */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-slate-800/90 text-xs font-medium text-white hover:bg-slate-700"
            >
              Close
            </button>
            <img
              src={selectedImage}
              alt="Enlarged Preview"
              className="w-full h-auto max-h-[85vh] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}