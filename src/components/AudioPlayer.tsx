import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";
import { motion } from "framer-motion";

const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Start muted (browsers allow muted autoplay)
    audio.muted = true;
    audio.play().then(() => {
      // Once playing muted, unmute immediately
      audio.muted = false;
      setPlaying(true);
    }).catch(() => {
      // Fallback: wait for first user interaction
      const handler = () => {
        audio.muted = false;
        audio.play().then(() => setPlaying(true)).catch(() => {});
      };
      document.addEventListener("click", handler, { once: true });
      document.addEventListener("touchstart", handler, { once: true });
    });
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.muted = false;
      audio.play().then(() => setPlaying(true)).catch(() => {});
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
        transition={{ delay: 2.5, type: "spring", stiffness: 200 }}
        className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-10 h-10 rounded-full shadow-lg backdrop-blur-sm border border-white/20 transition-colors"
        style={{ background: "hsla(220,60%,30%,0.55)" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label={playing ? "Pausar música" : "Reproducir música"}
        title={playing ? "Pausar música" : "Reproducir música"}
      >
        {playing ? (
          <Pause className="w-4 h-4 text-white/80" />
        ) : (
          <Play className="w-4 h-4 text-white/80" />
        )}
      </motion.button>
    </>
  );
};

export default AudioPlayer;
