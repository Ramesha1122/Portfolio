"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  RefreshCw,
  Clock,
  Flame,
  Heart,
  Zap,
  Utensils,
  Share2,
  Check,
} from "lucide-react";

type MoodKey = "spicy" | "sweet" | "lazy" | "quick";

interface FoodItem {
  name: string;
  emoji: string;
  tagline: string;
  prepTime: string;
  energy: string;
  mood: MoodKey;
  color: string;
}

const MOODS: {
  key: MoodKey;
  label: string;
  emoji: string;
  bg: string;
  activeBg: string;
  text: string;
  desc: string;
}[] = [
  {
    key: "spicy",
    label: "Spicy",
    emoji: "🌶️",
    bg: "bg-orange-50 border-orange-200 hover:border-orange-400",
    activeBg: "bg-[#FF5722] border-[#FF5722] text-white shadow-lg shadow-orange-500/30",
    text: "text-orange-700",
    desc: "Kick & flavor",
  },
  {
    key: "sweet",
    label: "Sweet",
    emoji: "🍩",
    bg: "bg-pink-50 border-pink-200 hover:border-pink-400",
    activeBg: "bg-[#EC4899] border-[#EC4899] text-white shadow-lg shadow-pink-500/30",
    text: "text-pink-700",
    desc: "Treat yourself",
  },
  {
    key: "lazy",
    label: "Lazy",
    emoji: "🛋️",
    bg: "bg-amber-50 border-amber-200 hover:border-amber-400",
    activeBg: "bg-[#F59E0B] border-[#F59E0B] text-white shadow-lg shadow-amber-500/30",
    text: "text-amber-800",
    desc: "Zero effort",
  },
  {
    key: "quick",
    label: "Quick",
    emoji: "⚡",
    bg: "bg-emerald-50 border-emerald-200 hover:border-emerald-400",
    activeBg: "bg-[#10B981] border-[#10B981] text-white shadow-lg shadow-emerald-500/30",
    text: "text-emerald-700",
    desc: "Under 10 mins",
  },
];

const FOOD_DATABASE: FoodItem[] = [
  // Spicy
  {
    name: "Hot Kottu Roti",
    emoji: "🥘",
    tagline: "Loud, spicy, and fixes every bad day instantly.",
    prepTime: "15 mins",
    energy: "High Heat",
    mood: "spicy",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Devilled Chicken",
    emoji: "🍗",
    tagline: "Sticky, fiery, and dangerously addictive.",
    prepTime: "20 mins",
    energy: "Extra Spicy",
    mood: "spicy",
    color: "from-red-500 to-orange-400",
  },
  {
    name: "Spicy Ramen Bowl",
    emoji: "🍜",
    tagline: "Slurp-worthy broth with a chili kick and soft egg.",
    prepTime: "10 mins",
    energy: "Cozy Fire",
    mood: "spicy",
    color: "from-amber-500 to-red-500",
  },
  // Sweet
  {
    name: "Chocolate Lava Cake",
    emoji: "🍫",
    tagline: "Warm gooey center that feels like a hug.",
    prepTime: "12 mins",
    energy: "Sugar Rush",
    mood: "sweet",
    color: "from-pink-500 to-rose-500",
  },
  {
    name: "Watalappan Cup",
    emoji: "🍮",
    tagline: "Rich jaggery, cardamom, and pure nostalgia.",
    prepTime: "5 mins",
    energy: "Sweet Bliss",
    mood: "sweet",
    color: "from-amber-600 to-orange-500",
  },
  {
    name: "Strawberry Waffle",
    emoji: "🧇",
    tagline: "Crispy outside, fluffy inside, drenched in syrup.",
    prepTime: "10 mins",
    energy: "Happy Mode",
    mood: "sweet",
    color: "from-rose-400 to-pink-500",
  },
  // Lazy
  {
    name: "Butter Toast & Jam",
    emoji: "🍞",
    tagline: "Maximum comfort with literally zero dishwashing.",
    prepTime: "3 mins",
    energy: "Couch Mode",
    mood: "lazy",
    color: "from-yellow-400 to-amber-500",
  },
  {
    name: "Cheesy Instant Noodles",
    emoji: "🧀",
    tagline: "Add one slice of cheese and call it gourmet.",
    prepTime: "5 mins",
    energy: "Low Effort",
    mood: "lazy",
    color: "from-amber-400 to-orange-400",
  },
  {
    name: "Cereal for Dinner",
    emoji: "🥣",
    tagline: "No rules, no stove, just crunchy happiness.",
    prepTime: "2 mins",
    energy: "Ultra Lazy",
    mood: "lazy",
    color: "from-sky-400 to-indigo-400",
  },
  // Quick
  {
    name: "Egg Sandwich",
    emoji: "🥪",
    tagline: "Fast, filling, and ready before your hunger grows.",
    prepTime: "6 mins",
    energy: "Quick Fuel",
    mood: "quick",
    color: "from-emerald-400 to-teal-500",
  },
  {
    name: "Peanut Butter Banana Toast",
    emoji: "🍌",
    tagline: "Sweet, crunchy, and packed with instant energy.",
    prepTime: "4 mins",
    energy: "Brain Boost",
    mood: "quick",
    color: "from-lime-500 to-emerald-500",
  },
  {
    name: "Garlic Butter Pasta",
    emoji: "🍝",
    tagline: "Three ingredients and ten minutes to pure joy.",
    prepTime: "10 mins",
    energy: "Fast Classic",
    mood: "quick",
    color: "from-teal-400 to-emerald-600",
  },
];

export default function MoodBitePage() {
  const [selectedMood, setSelectedMood] = useState<MoodKey>("spicy");
  const [currentPick, setCurrentPick] = useState<FoodItem>(FOOD_DATABASE[0]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const handleMoodSelect = (mood: MoodKey) => {
    setSelectedMood(mood);
    triggerSpin(mood);
  };

  const triggerSpin = (moodToUse: MoodKey = selectedMood) => {
    if (isSpinning) return;
    setIsSpinning(true);

    const options = FOOD_DATABASE.filter((item) => item.mood === moodToUse);
    let ticks = 0;

    const interval = setInterval(() => {
      const randomTemp = options[Math.floor(Math.random() * options.length)];
      setCurrentPick(randomTemp);
      ticks++;

      if (ticks >= 7) {
        clearInterval(interval);
        const others = options.filter((i) => i.name !== currentPick.name);
        const finalChoice =
          others.length > 0
            ? others[Math.floor(Math.random() * others.length)]
            : options[0];

        setCurrentPick(finalChoice);
        setSpinCount((prev) => prev + 1);
        setIsSpinning(false);
      }
    }, 85);
  };

  const toggleSave = (name: string) => {
    setSavedIds((prev) =>
      prev.includes(name) ? prev.filter((id) => id !== name) : [...prev, name]
    );
  };

  const handleShare = () => {
    const text = `MoodBite picked "${currentPick.name}" ${currentPick.emoji} for my ${selectedMood} mood!`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isSaved = savedIds.includes(currentPick.name);

  return (
    <main className="min-h-screen bg-[#FFFBF5] text-[#1E1E1E] selection:bg-[#FFD166] selection:text-[#1E1E1E] pb-24">
      {/* Subtle Top Nav */}
      <div className="max-w-4xl mx-auto px-6 pt-8 pb-4 flex items-center justify-between">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#1E1E1E]/70 hover:text-[#FF6B35] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD166]/40 border border-[#F59E0B]/30 text-xs font-bold text-[#9A3412]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Spins: {spinCount}</span>
        </div>
      </div>

      {/* Hero Heading */}
      <section className="max-w-4xl mx-auto px-6 pt-6 pb-10 text-center space-y-4">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-2 border-[#1E1E1E] shadow-[3px_3px_0px_#1E1E1E] text-xs font-extrabold uppercase tracking-wider"
        >
          <span>🍽️</span>
          <span>MoodBite Micro-App</span>
        </motion.div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.08]">
          What Should I{" "}
          <span className="inline-block px-3 py-0.5 rounded-2xl bg-[#FF6B35] text-white -rotate-2 shadow-[4px_4px_0px_#1E1E1E]">
            Eat Today?
          </span>
        </h1>

        <p className="max-w-lg mx-auto text-base sm:text-lg text-[#1E1E1E]/70 font-medium">
          Hungry but indecisive? Pick your current mood and let the bouncy food
          spinner decide your next bite.
        </p>
      </section>

      {/* Mood Selector Pills */}
      <section className="max-w-2xl mx-auto px-6 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {MOODS.map((m) => {
            const isActive = selectedMood === m.key;
            return (
              <motion.button
                key={m.key}
                type="button"
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => handleMoodSelect(m.key)}
                className={`p-4 rounded-3xl border-2 text-left transition-all cursor-pointer ${
                  isActive
                    ? m.activeBg
                    : `${m.bg} shadow-[0_4px_0px_rgba(30,30,30,0.06)]`
                }`}
              >
                <div className="text-3xl mb-1.5">{m.emoji}</div>
                <p className="font-black text-base leading-tight">{m.label}</p>
                <p
                  className={`text-[11px] font-semibold mt-0.5 ${
                    isActive ? "text-white/90" : "text-gray-500"
                  }`}
                >
                  {m.desc}
                </p>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Main Bouncy Result Card */}
      <section className="max-w-xl mx-auto px-6">
        <motion.div
          animate={
            isSpinning
              ? { scale: [1, 0.96, 1.04, 0.98, 1], rotate: [-1.5, 1.5, -1, 1, 0] }
              : { scale: 1, rotate: 0 }
          }
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="relative rounded-[2.2rem] bg-white border-[3px] border-[#1E1E1E] shadow-[8px_8px_0px_#1E1E1E] overflow-hidden"
        >
          {/* Colorful Top Banner */}
          <div
            className={`h-44 bg-gradient-to-br ${currentPick.color} flex items-center justify-center relative`}
          >
            <motion.div
              key={currentPick.name + (isSpinning ? "-spin" : "")}
              initial={{ scale: 0.5, rotate: -18, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 14 }}
              className="text-8xl select-none drop-shadow-md"
            >
              {currentPick.emoji}
            </motion.div>

            {/* Save Heart Button */}
            <button
              type="button"
              onClick={() => toggleSave(currentPick.name)}
              aria-label="Save favorite"
              className={`absolute top-4 right-4 w-11 h-11 rounded-full border-2 border-[#1E1E1E] flex items-center justify-center transition-all cursor-pointer ${
                isSaved
                  ? "bg-[#FF6B35] text-white"
                  : "bg-white text-[#1E1E1E] hover:bg-[#FFD166]"
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? "fill-white" : ""}`} />
            </button>
          </div>

          {/* Card Content */}
          <div className="p-7 sm:p-8 text-center space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPick.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="space-y-2"
              >
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF3E0] text-[#EA580C] text-[11px] font-extrabold uppercase tracking-wider">
                  <Flame className="w-3.5 h-3.5" />
                  {selectedMood} mood pick
                </span>

                <h2 className="text-2xl sm:text-3xl font-black text-[#1E1E1E]">
                  {currentPick.name}
                </h2>

                <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed max-w-sm mx-auto">
                  {currentPick.tagline}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Quick Info Chips */}
            <div className="flex items-center justify-center gap-3 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-gray-200 text-xs font-bold text-gray-700">
                <Clock className="w-3.5 h-3.5 text-[#FF6B35]" />
                {currentPick.prepTime}
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-gray-200 text-xs font-bold text-gray-700">
                <Zap className="w-3.5 h-3.5 text-[#F59E0B]" />
                {currentPick.energy}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => triggerSpin()}
                disabled={isSpinning}
                className="w-full sm:flex-1 py-4 px-6 rounded-2xl bg-[#FF6B35] hover:bg-[#EA580C] text-white font-black text-base border-2 border-[#1E1E1E] shadow-[4px_4px_0px_#1E1E1E] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#1E1E1E] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-80"
              >
                <RefreshCw
                  className={`w-5 h-5 ${isSpinning ? "animate-spin" : ""}`}
                />
                <span>{isSpinning ? "Spinning..." : "Spin Again!"}</span>
              </motion.button>

              <button
                type="button"
                onClick={handleShare}
                className="w-full sm:w-auto py-4 px-5 rounded-2xl bg-[#FFD166] hover:bg-[#F5C542] text-[#1E1E1E] font-bold text-sm border-2 border-[#1E1E1E] shadow-[4px_4px_0px_#1E1E1E] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#1E1E1E] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Saved Favorites Mini Shelf */}
        <AnimatePresence>
          {savedIds.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="mt-8 p-5 rounded-3xl bg-white border-2 border-[#1E1E1E]/15 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#FF6B35]">
                <Utensils className="w-4 h-4" />
                <span>Saved Cravings ({savedIds.length})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {savedIds.map((name) => (
                  <span
                    key={name}
                    className="px-3 py-1.5 rounded-full bg-[#FFF3E0] border border-orange-200 text-xs font-bold text-[#1E1E1E]"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}