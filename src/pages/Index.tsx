import { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import EnvelopeOverlay from "@/components/EnvelopeOverlay";
import ParentsWords from "@/components/ParentsWords";
import Countdown from "@/components/Countdown";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import FloatingFlowers from "@/components/FloatingFlowers";
import FloatingRSVPButton from "@/components/FloatingRSVPButton";
import AudioPlayer, { type AudioPlayerHandle } from "@/components/AudioPlayer";

const Index = () => {
  const audioRef = useRef<AudioPlayerHandle>(null);

  return (
    <main className="min-h-screen relative">
      <EnvelopeOverlay onOpen={() => audioRef.current?.start()} />
      <FloatingFlowers />
      <FloatingRSVPButton />
      <AudioPlayer ref={audioRef} />
      <HeroSection />
      <ScrollReveal>
        <ParentsWords />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <Countdown />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <Gallery />
      </ScrollReveal>
      <ScrollReveal>
        <Footer />
      </ScrollReveal>
    </main>
  );
};

export default Index;
