import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
          className="fixed top-0 left-0 w-full h-full z-[9999] cursor-pointer select-none"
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
            className="absolute inset-0"
            style={{ width: "100vw", height: "100vh" }}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Envelope body background */}
            <rect x="0" y="0" width="100" height="100" fill="hsl(210,60%,92%)" />

            {/* Bottom V flap */}
            <polygon
              points="0,100 50,58 100,100"
              fill="hsl(215,55%,86%)"
              stroke="hsl(220,35%,72%)"
              strokeWidth="0.3"
            />

            {/* Left side triangle */}
            <polygon
              points="0,0 0,100 38,52"
              fill="hsl(215,50%,89%)"
              stroke="hsl(220,35%,72%)"
              strokeWidth="0.3"
            />

            {/* Right side triangle */}
            <polygon
              points="100,0 100,100 62,52"
              fill="hsl(215,50%,89%)"
              stroke="hsl(220,35%,72%)"
              strokeWidth="0.3"
            />

            {/* Top flap — animates open */}
            <motion.polygon
              points="0,0 100,0 50,48"
              fill="hsl(215,55%,86%)"
              stroke="hsl(220,35%,72%)"
              strokeWidth="0.3"
              style={{ transformOrigin: "50px 0px" }}
              animate={opened ? { rotateX: -160 } : { rotateX: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />
          </svg>

          {/* Text overlay — centered on screen */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-10 pointer-events-none"
            animate={{ opacity: opened ? 0 : 1, y: opened ? -20 : 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1
              className="font-script text-4xl md:text-6xl lg:text-7xl text-center px-8 drop-shadow"
              style={{ color: "hsl(225,60%,18%)" }}
            >
              Invitación a mis XV años
            </h1>

            {/* Wax seal */}
            <motion.div
              className="flex flex-col items-center gap-4"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              animate={opened ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className="w-20 h-20 md:w-28 md:h-28 rounded-full flex items-center justify-center shadow-xl border-4"
                style={{
                  background: "linear-gradient(135deg, hsl(340,70%,45%), hsl(340,60%,35%))",
                  borderColor: "hsl(340,50%,60%)",
                }}
              >
                <span
                  className="font-script text-4xl md:text-5xl"
                  style={{ color: "hsl(40,80%,85%)" }}
                >
                  V
                </span>
              </div>

              {/* Instruction */}
              <motion.p
                className="font-elegant italic text-base md:text-xl tracking-wide text-center"
                style={{ color: "hsl(225,60%,18%)" }}
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Toca el sello para ver la tarjeta
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EnvelopeOverlay;
