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
    setTimeout(() => setDismissed(true), 1400);
  };

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          className="fixed top-0 left-0 z-[9999] cursor-pointer select-none"
          style={{ width: "100vw", height: "100vh" }}
          initial={{ opacity: 1 }}
          animate={{ opacity: opened ? 0 : 1 }}
          transition={{ duration: 0.7, delay: opened ? 0.7 : 0 }}
          onClick={handleOpen}
        >
          {/* Envelope SVG fills entire screen */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="textura" patternUnits="userSpaceOnUse" width="100" height="100">
                <image href={textura} x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice" />
              </pattern>
              {/* Darker overlay pattern for flaps */}
              <pattern id="textura-dark" patternUnits="userSpaceOnUse" width="100" height="100">
                <image href={textura} x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice" />
                <rect x="0" y="0" width="100" height="100" fill="rgba(0,0,30,0.22)" />
              </pattern>
            </defs>

            {/* Envelope body — full background */}
            <rect x="0" y="0" width="100" height="100" fill="url(#textura)" />

            {/* Bottom flap: triangle pointing UP from bottom edge, apex at center-bottom-fold */}
            <polygon
              points="0,100 100,100 50,55"
              fill="url(#textura-dark)"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="0.25"
            />

            {/* Left flap: triangle from top-left to bottom-left, apex at center fold */}
            <polygon
              points="0,0 0,100 50,55"
              fill="url(#textura-dark)"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="0.25"
            />

            {/* Right flap: triangle from top-right to bottom-right, apex at center fold */}
            <polygon
              points="100,0 100,100 50,55"
              fill="url(#textura-dark)"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="0.25"
            />

            {/* Top flap — animates open. Apex at center top fold */}
            <motion.polygon
              points="0,0 100,0 50,55"
              fill="url(#textura-dark)"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="0.25"
              style={{ transformOrigin: "50px 0px" }}
              animate={opened ? { rotateX: -170 } : { rotateX: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />

            {/* Center seam lines where flaps meet */}
            <line x1="0" y1="0" x2="50" y2="55" stroke="rgba(255,255,255,0.22)" strokeWidth="0.3" />
            <line x1="100" y1="0" x2="50" y2="55" stroke="rgba(255,255,255,0.22)" strokeWidth="0.3" />
            <line x1="0" y1="100" x2="50" y2="55" stroke="rgba(255,255,255,0.22)" strokeWidth="0.3" />
            <line x1="100" y1="100" x2="50" y2="55" stroke="rgba(255,255,255,0.22)" strokeWidth="0.3" />
          </svg>

          {/* Text overlay — centered on screen */}
          {/* Título arriba */}
          <motion.h1
            className="absolute top-[12%] left-0 right-0 font-script text-4xl md:text-6xl lg:text-7xl text-center px-8 drop-shadow-lg pointer-events-none"
            style={{ color: "hsl(220,80%,92%)", textShadow: "0 2px 16px rgba(0,0,60,0.5)" }}
            animate={{ opacity: opened ? 0 : 1, y: opened ? -20 : 0 }}
            transition={{ duration: 0.4 }}
          >
            Invitación a mis 15 años
          </motion.h1>

          {/* Sello centrado */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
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

