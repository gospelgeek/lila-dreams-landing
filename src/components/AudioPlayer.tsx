import { useEffect, useRef, useState } from "react";
import { Play, Pause, Music } from "lucide-react";
import { motion } from "framer-motion";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Try to play unmuted first
    audio.muted = false;
    audio.volume = 1;

    const tryAutoplay = () => {
      audio.play()
        .then(() => {
          setPlaying(true);
          setNeedsInteraction(false);
        })
        .catch(() => {
          // Try muted autoplay as fallback
          audio.muted = true;
          audio.play()
            .then(() => {
              audio.muted = false;
              setPlaying(true);
              setNeedsInteraction(false);
            })
            .catch(() => {
              // Browser fully blocked autoplay — wait for user gesture
              setNeedsInteraction(true);
            });
        });
    };

    tryAutoplay();

    // Also unlock on first user interaction anywhere on the page
    const unlockHandler = () => {
      if (audio.paused) {
        audio.muted = false;
        audio.play()
          .then(() => {
            setPlaying(true);
            setNeedsInteraction(false);
          })
          .catch(() => {});
      }
    };

    document.addEventListener("click", unlockHandler, { once: true });
    document.addEventListener("touchstart", unlockHandler, { once: true });

    return () => {
      document.removeEventListener("click", unlockHandler);
      document.removeEventListener("touchstart", unlockHandler);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.muted = false;
      audio.play().then(() => {
        setPlaying(true);
        setNeedsInteraction(false);
      }).catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/musica.mp3" loop preload="auto" />
      <motion.button
        onClick={togglePlay}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-10 h-10 rounded-full shadow-lg backdrop-blur-sm border border-white/20 transition-colors"
        style={{ background: "hsla(220,60%,30%,0.55)" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label={playing ? "Pausar música" : "Reproducir música"}
        title={playing ? "Pausar música" : "Reproducir música"}
      >
        {/* Pulsing ring when waiting for interaction */}
        {needsInteraction && (
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-white/50"
            animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        {playing ? (
          <Pause className="w-4 h-4 text-white/80" />
        ) : needsInteraction ? (
          <Music className="w-4 h-4 text-white/80" />
        ) : (
          <Play className="w-4 h-4 text-white/80" />
        )}
      </motion.button>
    </>
  );
};

export default AudioPlayer;
