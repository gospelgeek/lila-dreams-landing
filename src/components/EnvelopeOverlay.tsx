import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import textura from "@/assets/textura-sobre.jpg";
import selloImg from "@/assets/sello-v.png";

const EnvelopeOverlay = () => {
  const [opened, setOpened] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(() => setDismissed(true), 1600);
  };

  if (dismissed) return null;

  const flapStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    backgroundImage: `linear-gradient(rgba(0,0,30,0.22), rgba(0,0,30,0.22)), url(${textura})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const baseStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    backgroundImage: `url(${textura})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const seamColor = "rgba(255,255,255,0.18)";

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          className="fixed top-0 left-0 z-[9999] cursor-pointer select-none overflow-hidden"
          style={{ width: "100vw", height: "100vh" }}
          onClick={handleOpen}
        >
          {/* Base envelope background */}
          <div style={baseStyle} />

          {/* Top flap */}
          <motion.div
            style={{
              ...flapStyle,
              clipPath: "polygon(0% 0%, 100% 0%, 50% 55%)",
              borderBottom: `1px solid ${seamColor}`,
            }}
            animate={opened ? { y: "-100vh" } : { y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />

          {/* Bottom flap */}
          <motion.div
            style={{
              ...flapStyle,
              clipPath: "polygon(0% 100%, 100% 100%, 50% 55%)",
            }}
            animate={opened ? { y: "100vh" } : { y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />

          {/* Left flap */}
          <motion.div
            style={{
              ...flapStyle,
              clipPath: "polygon(0% 0%, 0% 100%, 50% 55%)",
            }}
            animate={opened ? { x: "-100vw" } : { x: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />

          {/* Right flap */}
          <motion.div
            style={{
              ...flapStyle,
              clipPath: "polygon(100% 0%, 100% 100%, 50% 55%)",
            }}
            animate={opened ? { x: "100vw" } : { x: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />

          {/* Seam lines (SVG overlay) */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: opened ? 0 : 1, transition: "opacity 0.4s" }}
          >
            <line x1="0" y1="0" x2="50" y2="55" stroke={seamColor} strokeWidth="0.3" />
            <line x1="100" y1="0" x2="50" y2="55" stroke={seamColor} strokeWidth="0.3" />
            <line x1="0" y1="100" x2="50" y2="55" stroke={seamColor} strokeWidth="0.3" />
            <line x1="100" y1="100" x2="50" y2="55" stroke={seamColor} strokeWidth="0.3" />
          </svg>

          {/* Título arriba */}
          <motion.h1
            className="absolute top-[12%] left-0 right-0 font-script text-4xl md:text-6xl lg:text-7xl text-center px-8 drop-shadow-lg pointer-events-none"
            style={{ color: "hsl(220,80%,92%)", textShadow: "0 2px 16px rgba(0,0,60,0.5)" }}
            animate={{ opacity: opened ? 0 : 1, y: opened ? -40 : 0 }}
            transition={{ duration: 0.4 }}
          >
            Invitación a mis 15 años
          </motion.h1>

          {/* Sello centrado — subido un poco */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ marginTop: "-5vh" }}
          >
            <motion.div
              className="pointer-events-auto"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              animate={opened ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={selloImg}
                alt="Sello V"
                className="w-24 h-24 md:w-32 md:h-32 drop-shadow-2xl"
              />
            </motion.div>
          </motion.div>

          {/* Instrucción abajo */}
          <motion.p
            className="absolute bottom-[8%] left-0 right-0 font-elegant italic text-base md:text-xl tracking-wide text-center pointer-events-none"
            style={{ color: "hsl(220,80%,92%)", textShadow: "0 1px 8px rgba(0,0,60,0.6)" }}
            animate={{ opacity: opened ? 0 : [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: opened ? 0 : Infinity, ease: "easeInOut" }}
          >
            Toca el sello para ver la tarjeta
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EnvelopeOverlay;
