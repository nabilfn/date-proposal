"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { timeline } from "@/app/data";

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="timeline" className="relative px-6 py-28">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-20 text-center font-display text-4xl font-bold text-cocoa dark:text-cream sm:text-5xl"
      >
        Our Day, Hour by Hour ⏳
      </motion.h2>

      <div ref={ref} className="relative mx-auto max-w-3xl">
        {/* base line */}
        <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 rounded-full bg-beige dark:bg-cocoa/60" />
        {/* progress line */}
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-rose to-mauve"
        />

        <div className="space-y-16">
          {timeline.map((event, i) => {
            const left = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: left ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex w-full ${
                  left ? "justify-start" : "justify-end"
                }`}
              >
                {/* indicator */}
                <span className="absolute left-1/2 top-6 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-rose to-mauve text-xs shadow-glow animate-pulseGlow">
                  ❤
                </span>

                <motion.div
                  whileHover={{ scale: 1.04, y: -4 }}
                  className={`glass w-[calc(50%-2.5rem)] rounded-2xl p-6 ${
                    left ? "text-right" : "text-left"
                  }`}
                >
                  <p className="font-display text-2xl font-bold text-mauve">
                    {event.time}
                  </p>
                  <p className="mt-2 text-lg text-cocoa dark:text-cream">
                    <span className="mr-1 text-2xl">{event.emoji}</span>
                    {event.title}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
