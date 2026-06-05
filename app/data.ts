import { TimelineEvent, Memory, AdventureStop, DateInfo } from "@/types";

/* ──────────────────────────────────────────────────────────
   EDIT EVERYTHING ABOUT YOUR DATE HERE
   ────────────────────────────────────────────────────────── */

export const dateInfo: DateInfo = {
  date: "Saturday, 6 June 2026",
  time: "2:30 PM",
  location: "MyTown",
  dressCode: "Cute Casual (Wear your blue tudung)",
  duration: "Approximately 7 hours",
  note: "Your only responsibility is to show up. I'll take care of the rest.",
  // Countdown target — change to your real date/time (local ISO).
  target: "2026-06-06T14:30:00",
};

export const timeline: TimelineEvent[] = [
  { time: "2:30 PM", emoji: "", title: "I'll pick you up" },
  { time: "3:30 PM", emoji: "", title: "Seirock-ya" },
  { time: "6:00 PM", emoji: "", title: "Cinema date" },
  { time: "8:00 PM", emoji: "", title: "Night drive and music" },
  { time: "9:00 PM", emoji: "", title: "Coffee stop" },
  { time: "10:00 PM", emoji: "", title: "Balikkkkk" },
];

// Replace these with your own photos in /public/images and swap the src.
export const memories: Memory[] = [
  {
    src: "/images/firstmeet.jpeg",
    caption: "Our first meet ☕",
    date: "13 January 2026",
    rotation: -5,
  },
  {
    src: "/images/sunset.jpeg",
    caption: "That sunset date",
    date: "19 April 2026",
    rotation: 4,
  },
  {
    src: "/images/latenight.jpeg",
    caption: "Late night hangout",
    date: "31 January 2026",
    rotation: -3,
  },
  {
    src: "/images/properdate.jpeg",
    caption: "Just us, having fun",
    date: "21 May 2026",
    rotation: 6,
  },
];

export const adventure: AdventureStop[] = [
  { emoji: "🚗", label: "Pick-up" },
  { emoji: "🍜", label: "Ramen" },
  { emoji: "🎞️", label: "Cinema" },
  { emoji: "🌃", label: "Night Drive" },
  { emoji: "☕️", label: "Coffee" },
  { emoji: "🏠", label: "Home" },
];
