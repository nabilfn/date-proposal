"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props {
  count?: number;
  className?: string;
}

interface Heart {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

export default function FloatingHearts({ count = 14, className = "" }: Props) {
  const [hearts, setHearts] = useState<Heart[]>([]);

  // Generate only on the client, after mount — avoids SSR/client hydration mismatch.
  useEffect(() => {
    setHearts(
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 26,
        delay: Math.random() * 8,
        duration: 9 + Math.random() * 10,
        opacity: 0.15 + Math.random() * 0.4,
      }))
    );
  }, [count]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {hearts.map((h) => (
        <motion.span
          key={h.id}
          className="absolute text-rose"
          style={{ left: `${h.left}%`, fontSize: h.size, opacity: h.opacity }}
          initial={{ y: "110vh", rotate: 0 }}
          animate={{ y: "-15vh", rotate: 360 }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ❤
        </motion.span>
      ))}
    </div>
  );
}