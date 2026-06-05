"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { dateInfo } from "@/app/data";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calc(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const target = new Date(dateInfo.target).getTime();
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(calc(target));
    const id = setInterval(() => setTime(calc(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const units = time
    ? [
        { label: "Days", value: time.days },
        { label: "Hours", value: time.hours },
        { label: "Minutes", value: time.minutes },
        { label: "Seconds", value: time.seconds },
      ]
    : [];

  return (
    <section id="countdown" className="relative px-6 py-28">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-12 text-center font-display text-4xl font-bold text-cocoa dark:text-cream sm:text-5xl"
      >
        Counting Down To Us ⏰
      </motion.h2>

      <div className="mx-auto flex max-w-2xl flex-wrap justify-center gap-4 sm:gap-6">
        {units.map((u, i) => (
          <motion.div
            key={u.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass flex h-28 w-24 flex-col items-center justify-center rounded-2xl sm:h-32 sm:w-28"
          >
            <span className="font-display text-4xl font-bold text-mauve sm:text-5xl">
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-xs uppercase tracking-widest text-cocoa/70 dark:text-cream/70">
              {u.label}
            </span>
          </motion.div>
        ))}
        {!time && (
          <p className="text-cocoa/60 dark:text-cream/60">Loading…</p>
        )}
      </div>
    </section>
  );
}
