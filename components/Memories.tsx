"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { memories } from "@/app/data";

export default function Memories() {
  return (
    <section id="memories" className="relative px-6 py-28">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-16 text-center font-display text-4xl font-bold text-cocoa dark:text-cream sm:text-5xl"
      >
        A Few Of My Favorite Moments 📸
      </motion.h2>

      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-8">
        {memories.map((m, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 50, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: m.rotation }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            whileHover={{ scale: 1.06, rotate: 0, zIndex: 20 }}
            className="group w-64 rounded-sm bg-white p-3 pb-5 shadow-soft dark:bg-cream"
          >
            <div className="relative h-64 w-full overflow-hidden rounded-sm bg-beige">
              <Image
                src={m.src}
                alt={m.caption}
                fill
                sizes="256px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <figcaption className="mt-4 text-center">
              <p className="font-display text-lg text-ink">{m.caption}</p>
              <p className="mt-1 text-sm text-mauve">{m.date}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
