"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Pause } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (a) a.volume = 0.4;
  }, []);

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      try {
        await a.play();
        setPlaying(true);
      } catch {
        // Autoplay blocked until user gesture — this click counts, so retry quietly.
        setPlaying(false);
      }
    }
  };

  return (
    <>
      {/* Add your file at /public/music/romantic.mp3 */}
      <audio ref={audioRef} src="/music/romantic.mp3" loop preload="none" />
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="glass fixed right-4 top-4 z-50 flex h-12 w-12 items-center justify-center rounded-full text-mauve"
      >
        {playing ? (
          <Pause className="h-5 w-5" />
        ) : (
          <Music className="h-5 w-5" />
        )}
        {playing && (
          <span className="absolute inset-0 animate-ping rounded-full border border-rose/50" />
        )}
      </motion.button>
    </>
  );
}
