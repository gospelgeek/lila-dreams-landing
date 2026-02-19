import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import sobreAbajo from "@/assets/sobre_abajo.png";
import sobreArriba from "@/assets/sobre_arriba.png";
import sello from "@/assets/sello.png";

const EnvelopeIntro = () => {
  const [opened, setOpened] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const handleSealClick = () => {
    if (!opened) {
      setOpened(true);
      // After flap opens, dismiss the overlay
      setTimeout(() => setDismissed(true), 1400);
    }
  };

  if (dismissed) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="envelope-overlay"
        className="fixed inset-0 z-50 flex flex-col items-center justify-center"
        style={{ background: "linear-gradient(135deg, hsl(200,95%,40%) 0%, hsl(220,85%,33%) 30%, hsl(240,75%,28%) 65%, hsl(250,70%,22%) 100%)" }}
        animate={dismissed ? { opacity: 0 } : { opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Text above envelope */}
        <motion.div
          className="text-center mb-6 px-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <h1
            className="font-script text-4xl md:text-5xl mb-3"
            style={{ color: "hsl(220, 60%, 20%)" }}
          >
            Invitación a mis XV Años
          </h1>
          <p
            className="font-elegant text-base md:text-lg italic"
            style={{ color: "hsl(220, 50%, 25%)" }}
          >
            Toca el sello para ver la tarjeta
          </p>
        </motion.div>

        {/* Envelope wrapper */}
        <motion.div
          className="relative w-[320px] md:w-[460px]"
          animate={opened ? { y: 80, opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ delay: opened ? 1.0 : 0, duration: 0.6, ease: "easeInOut" }}
        >
          {/* Top flap - animates opening upward */}
          <div className="relative" style={{ perspective: "800px" }}>
            <motion.div
              style={{
                transformOrigin: "top center",
                transformStyle: "preserve-3d",
              }}
              animate={opened ? { rotateX: -160 } : { rotateX: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <img
                src={sobreArriba}
                alt="Tapa del sobre"
                className="w-full block"
                draggable={false}
              />
            </motion.div>

            {/* Seal sits at the junction (bottom of top flap / top of bottom) */}
            <motion.button
              onClick={handleSealClick}
              className="absolute left-1/2 -translate-x-1/2 focus:outline-none cursor-pointer"
              style={{
                bottom: "-48px",
                zIndex: 10,
                width: "96px",
                height: "96px",
              }}
              whileHover={!opened ? { scale: 1.08 } : {}}
              whileTap={!opened ? { scale: 0.95 } : {}}
              animate={opened ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              aria-label="Abrir invitación"
            >
              <img
                src={sello}
                alt="Sello de cera"
                className="w-full h-full object-contain drop-shadow-xl"
                draggable={false}
              />
            </motion.button>
          </div>

          {/* Bottom of envelope */}
          <img
            src={sobreAbajo}
            alt="Cuerpo del sobre"
            className="w-full block"
            draggable={false}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EnvelopeIntro;
