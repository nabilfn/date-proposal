import Loader from "@/components/Loader";
import ScrollProgress from "@/components/ScrollProgress";
import MusicPlayer from "@/components/MusicPlayer";
import ThemeToggle from "@/components/ThemeToggle";
import Hero from "@/components/Hero";
import Letter from "@/components/Letter";
import Timeline from "@/components/Timeline";
import Memories from "@/components/Memories";
import AdventureMap from "@/components/AdventureMap";
import DateDetails from "@/components/DateDetails";
import Countdown from "@/components/Countdown";
import Proposal from "@/components/Proposal";

export default function Home() {
  return (
    <main className="romantic-bg relative min-h-screen">
      <Loader />
      <ScrollProgress />
      <MusicPlayer />
      <ThemeToggle />

      <Hero />
      <Letter />
      <Timeline />
      <Memories />
      <AdventureMap />
      <Countdown />
      <Proposal />
      <DateDetails />

      <footer className="py-12 text-center text-sm text-cocoa/50 dark:text-cream/50">
        Made with ❤️ just for you
      </footer>
    </main>
  );
}
