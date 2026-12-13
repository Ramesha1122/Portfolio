"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<"default" | "hover" | "view">("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 450, damping: 28, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 28, mass: 0.35 });

  useEffect(() => {
    // Disable on touch devices
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Hide custom cursor when interacting with HIRU companion
      if (target.closest('[data-cursor="hide"]')) {
        setIsHidden(true);
        return;
      } else {
        setIsHidden(false);
      }

      if (target.closest('[data-cursor="view"]')) {
        setCursorVariant("view");
      } else if (
        target.closest("a, button, [role='button'], input, textarea, select")
      ) {
        setCursorVariant("hover");
      } else {
        setCursorVariant("default");
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <motion.div
      style={{
        x: springX,
        y: springY,
      }}
      animate={{
        opacity: isHidden ? 0 : 1,
        scale: isHidden ? 0.4 : 1,
      }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="fixed top-0 left-0 z-50 pointer-events-none hidden md:flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
    >
      {cursorVariant === "view" ? (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="px-3.5 py-1.5 rounded-full bg-[#003366] text-white text-[10px] font-bold tracking-[0.16em] uppercase shadow-lg"
        >
          VIEW
        </motion.div>
      ) : (
        <motion.div
          animate={{
            width: cursorVariant === "hover" ? 36 : 12,
            height: cursorVariant === "hover" ? 36 : 12,
            backgroundColor:
              cursorVariant === "hover"
                ? "rgba(0, 51, 102, 0.12)"
                : "#003366",
            borderColor:
              cursorVariant === "hover" ? "#003366" : "transparent",
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="rounded-full border-[1.5px]"
        />
      )}
    </motion.div>
  );
}