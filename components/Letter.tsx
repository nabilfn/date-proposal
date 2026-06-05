"use client";

import { motion } from "framer-motion";

const lines = [
  "I've been thinking about spending a day with you.",
  "Time with you feels great.",
  "I've asked for too much from you before.",
  "So I planned a slow adventure for us to embrace.",
  "Here's how I imagined our day together.",
];

export default function Letter() {
  return (
    <section id="letter" className="relative px-6 py-28">
      <div className="mx-auto max-w-2xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center font-display text-4xl font-bold text-cocoa dark:text-cream sm:text-5xl"
        >
          A Little Note For You 💌
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, rotateX: 80, y: 40 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ transformOrigin: "top center", perspective: 1000 }}
          className="glass mt-12 rounded-3xl p-8 sm:p-12"
        >
          <div className="space-y-6">
            {lines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.25 }}
                className="font-display text-lg italic leading-relaxed text-cocoa/90 dark:text-cream/90 sm:text-xl"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.8 }}
            className="mt-10 text-right font-display text-xl text-mauve"
          >
            — Yours ❤️
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
