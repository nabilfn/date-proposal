"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Shirt, Hourglass } from "lucide-react";
import { dateInfo } from "@/app/data";

const rows = [
  { icon: Calendar, label: "Date", value: dateInfo.date },
  { icon: Clock, label: "Time", value: dateInfo.time },
  { icon: MapPin, label: "Location", value: dateInfo.location },
  { icon: Shirt, label: "Dress Code", value: dateInfo.dressCode },
  { icon: Hourglass, label: "Duration", value: dateInfo.duration },
];

export default function DateDetails() {
  return (
    <section id="details" className="relative px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass mx-auto max-w-xl rounded-3xl p-8 sm:p-12"
      >
        <p className="text-center font-display text-sm uppercase tracking-[0.3em] text-mauve">
          You&apos;re Invited
        </p>
        <h2 className="mt-3 text-center font-display text-4xl font-bold text-cocoa dark:text-cream">
          The Details
        </h2>

        <div className="mt-10 space-y-5">
          {rows.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-4 border-b border-beige/70 pb-4 dark:border-cocoa/50"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush/60 text-mauve">
                <row.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wide text-mauve">
                  {row.label}
                </p>
                <p className="text-lg text-cocoa dark:text-cream">{row.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 rounded-2xl bg-ivory/60 p-5 text-center font-display text-lg italic text-cocoa/90 dark:bg-cocoa/40 dark:text-cream/90"
        >
          “{dateInfo.note}”
        </motion.p>
      </motion.div>
    </section>
  );
}
