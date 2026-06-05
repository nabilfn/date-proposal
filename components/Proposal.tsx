"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Heart } from "lucide-react";
import { ProposalAnswer } from "@/types";
import Confetti from "./Confetti";
import FloatingHearts from "./FloatingHearts";

export default function Proposal() {
  const [answer, setAnswer] = useState<ProposalAnswer>(null);

  const scrollToDetails = () =>
    document.getElementById("details")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="question"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 py-28 text-center"
    >
      <Confetti fire={answer === "yes"} />
      {answer === "yes" && <FloatingHearts count={26} />}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush/40 blur-3xl" />

      <AnimatePresence mode="wait">
        {answer === null && (
          <motion.div
            key="ask"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 max-w-2xl"
          >
            <h2 className="font-display text-6xl font-bold text-mauve sm:text-8xl">
              So...
            </h2>
            <p className="mt-8 font-display text-3xl font-semibold leading-snug text-cocoa dark:text-cream sm:text-4xl">
              Would you like to be my date for this adventure?
            </p>

            <div className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setAnswer("yes")}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-rose to-mauve px-12 py-5 text-xl font-semibold text-white shadow-glow animate-pulseGlow"
              >
                <Heart className="h-6 w-6 fill-white" />
                YES
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setAnswer("think")}
                className="rounded-full border-2 border-mauve/50 bg-ivory/70 px-10 py-5 text-xl font-medium text-mauve backdrop-blur dark:bg-cocoa/40"
              >
                LET ME THINK
              </motion.button>
            </div>
          </motion.div>
        )}

        {answer === "yes" && (
          <motion.div
            key="yes"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 max-w-xl"
          >
            <motion.h2
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="font-display text-7xl font-bold text-shimmer sm:text-8xl"
            >
              YAYYY! ❤️
            </motion.h2>
            <p className="mt-6 font-display text-3xl font-semibold text-cocoa dark:text-cream">
              Date Confirmed.
            </p>
            <p className="mt-4 text-lg text-cocoa/80 dark:text-cream/80">
              I can&apos;t wait to spend this day with you.
            </p>
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              onClick={scrollToDetails}
              className="mt-10 rounded-full bg-gradient-to-r from-rose to-mauve px-9 py-4 font-medium text-white shadow-glow"
            >
              See Our Date Details
            </motion.button>
          </motion.div>
        )}

        {answer === "think" && (
          <motion.div
            key="think"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 max-w-xl"
          >
            <h2 className="font-display text-5xl font-bold text-cocoa dark:text-cream sm:text-6xl">
              That&apos;s okay 😊
            </h2>
            <p className="mt-6 text-xl text-cocoa/80 dark:text-cream/80">
              Take your time.
            </p>
            <p className="mt-2 text-lg text-mauve">
              The invitation will still be here waiting for you.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setAnswer(null)}
              className="mt-10 rounded-full border-2 border-mauve/50 bg-ivory/70 px-9 py-4 font-medium text-mauve backdrop-blur dark:bg-cocoa/40"
            >
              Back
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
