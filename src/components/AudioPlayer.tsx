import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true); // Start muted so autoplay is allowed

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 1;
    audio.muted = true; // Muted autoplay is allowed by all browsers

    // Play immediately (muted) — this works universally
    audio.play()
      .then(() => {
        setPlaying(true);
      })
      .catch(() => {
        // In the unlikely case even muted play fails, wait for interaction
        const unlock = () => {
          audio.play().then(() => setPlaying(true)).catch(() => {});
          document.removeEventListener("touchstart", unlock);
          document.removeEventListener("click", unlock);
        };
        document.addEventListener("touchstart", unlock, { passive: true });
        document.addEventListener("click", unlock);
      });

    // Unmute on first user interaction (scroll, tap, click anywhere)
    const unmuteOnInteraction = () => {
      if (audio.muted) {
        audio.muted = false;
        setMuted(false);
      }
    };

    document.addEventListener("touchstart", unmuteOnInteraction, { once: true, passive: true });
    document.addEventListener("click", unmuteOnInteraction, { once: true });
    document.addEventListener("scroll", unmuteOnInteraction, { once: true, passive: true });
    document.addEventListener("keydown", unmuteOnInteraction, { once: true });

    return () => {
      document.removeEventListener("touchstart", unmuteOnInteraction);
      document.removeEventListener("click", unmuteOnInteraction);
      document.removeEventListener("scroll", unmuteOnInteraction);
      document.removeEventListener("keydown", unmuteOnInteraction);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    // Also unmute when user explicitly interacts with the button
    if (audio.muted) {
      audio.muted = false;
      setMuted(false);
    }

    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/musica.mp3"
        loop
        preload="auto"
        muted
        playsInline
      />
      <motion.button
        onClick={togglePlay}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-10 h-10 rounded-full shadow-lg backdrop-blur-sm border border-white/20 transition-colors"
        style={{ background: "hsla(220,60%,30%,0.55)" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label={playing ? (muted ? "Activar sonido" : "Pausar música") : "Reproducir música"}
        title={playing ? (muted ? "Activar sonido" : "Pausar música") : "Reproducir música"}
      >
        {/* Pulsing ring while muted (hint to user) */}
        {playing && muted && (
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-white/60"
            animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        {playing && !muted ? (
          <Pause className="w-4 h-4 text-white/80" />
        ) : playing && muted ? (
          <VolumeX className="w-4 h-4 text-white/80" />
        ) : (
          <Play className="w-4 h-4 text-white/80" />
        )}
      </motion.button>
    </>
  );
};

export default AudioPlayer;
