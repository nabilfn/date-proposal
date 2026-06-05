"use client";

import { motion } from "framer-motion";
import { adventure } from "@/app/data";

export default function AdventureMap() {
  return (
    <section id="adventure" className="relative px-6 py-28">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-16 text-center font-display text-4xl font-bold text-cocoa dark:text-cream sm:text-5xl"
      >
        Our Adventure Route 📍
      </motion.h2>

      <div className="glass mx-auto max-w-4xl rounded-3xl p-8 sm:p-12">
        <div className="flex flex-wrap items-stretch justify-center gap-4">
          {adventure.map((stop, i) => (
            <div key={i} className="flex items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                whileHover={{ y: -6, scale: 1.05 }}
                className="flex w-28 flex-col items-center gap-2 rounded-2xl bg-ivory/70 p-4 text-center shadow-soft dark:bg-cocoa/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blush to-rose text-2xl">
                  {stop.emoji}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wide text-mauve">
                  Stop {i + 1}
                </span>
                <span className="text-sm font-medium text-cocoa dark:text-cream">
                  {stop.label}
                </span>
              </motion.div>

              {i < adventure.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.12 + 0.2 }}
                  className="mx-1 hidden h-[3px] w-6 origin-left rounded-full bg-gradient-to-r from-rose to-mauve sm:block"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
