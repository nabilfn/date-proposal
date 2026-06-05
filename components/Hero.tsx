"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import FloatingHearts from "./FloatingHearts";

export default function Hero() {
  const scrollNext = () => {
    document.getElementById("letter")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <FloatingHearts count={16} />

      {/* soft glow orbs */}
      <div className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-blush/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-rose/30 blur-3xl" />

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="font-display text-2xl text-mauve sm:text-3xl"
      >
        Hi Noor Haziyah
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        className="mt-6 max-w-3xl font-display text-5xl font-bold leading-tight text-shimmer sm:text-7xl"
      >
        I made something special for you.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        className="mt-8 max-w-xl text-base leading-relaxed text-cocoa/80 dark:text-cream/80 sm:text-lg"
      >
        Before I ask you a question, I&apos;d like to show you the day I have
        planned for us.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.95 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.97 }}
        onClick={scrollNext}
        className="group mt-12 flex items-center gap-2 rounded-full bg-gradient-to-r from-rose to-mauve px-9 py-4 font-medium text-white shadow-glow animate-pulseGlow"
      >
        Show Me The Plan
        <Sparkles className="h-5 w-5 transition-transform group-hover:rotate-12" />
      </motion.button>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 text-cocoa/40 dark:text-cream/40"
      >
        ↓
      </motion.div>
    </section>
  );
}
