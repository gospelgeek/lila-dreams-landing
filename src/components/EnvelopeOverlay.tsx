import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EnvelopeOverlay = () => {
  const [opened, setOpened] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    // After the envelope opens, dismiss overlay
    setTimeout(() => setDismissed(true), 1400);
  };

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          className="fixed top-0 left-0 w-screen h-screen z-[9999] flex flex-col items-center justify-center cursor-pointer select-none overflow-hidden"
          style={{
            background:
              "linear-gradient(160deg, hsl(200,95%,40%) 0%, hsl(220,85%,33%) 35%, hsl(240,75%,28%) 70%, hsl(250,70%,22%) 100%)",
          }}
          initial={{ opacity: 1 }}
          animate={{ opacity: opened ? 0 : 1 }}
          transition={{ duration: 0.7, delay: opened ? 0.7 : 0 }}
          onClick={handleOpen}
        >
          {/* Envelope SVG */}
          <div className="relative flex flex-col items-center gap-8">
            {/* Text above */}
            <motion.div
              className="text-center px-6"
              animate={{ opacity: opened ? 0 : 1, y: opened ? -20 : 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1
                className="font-script text-4xl md:text-6xl mb-3"
                style={{ color: "hsl(225,60%,18%)" }}
              >
                Invitación a mis XV años
              </h1>
            </motion.div>

            {/* Envelope */}
            <div className="relative w-72 h-48 md:w-96 md:h-64">
              {/* Envelope body */}
              <svg
                viewBox="0 0 400 260"
                className="absolute inset-0 w-full h-full drop-shadow-2xl"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Body */}
                <rect
                  x="2"
                  y="80"
                  width="396"
                  height="178"
                  rx="8"
                  fill="hsl(210,60%,94%)"
                  stroke="hsl(220,40%,75%)"
                  strokeWidth="2"
                />
                {/* Bottom flap V shape */}
                <polygon
                  points="2,258 200,140 398,258"
                  fill="hsl(215,55%,88%)"
                  stroke="hsl(220,40%,75%)"
                  strokeWidth="1.5"
                />
                {/* Left triangle */}
                <polygon
                  points="2,82 2,258 160,170"
                  fill="hsl(215,50%,91%)"
                  stroke="hsl(220,40%,75%)"
                  strokeWidth="1.5"
                />
                {/* Right triangle */}
                <polygon
                  points="398,82 398,258 240,170"
                  fill="hsl(215,50%,91%)"
                  stroke="hsl(220,40%,75%)"
                  strokeWidth="1.5"
                />

                {/* Top flap — animates open */}
                <motion.polygon
                  points="2,82 200,200 398,82 200,0"
                  fill="hsl(215,55%,88%)"
                  stroke="hsl(220,40%,75%)"
                  strokeWidth="1.5"
                  style={{ transformOrigin: "200px 82px" }}
                  animate={opened ? { rotateX: -160 } : { rotateX: 0 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                />
              </svg>

              {/* Wax seal / stamp */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2"
                style={{ bottom: "20%" }}
                animate={opened ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: opened ? 0 : 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
              >
                <div
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-lg border-4"
                  style={{
                    background: "linear-gradient(135deg, hsl(340,70%,45%), hsl(340,60%,35%))",
                    borderColor: "hsl(340,50%,60%)",
                  }}
                >
                  <span className="font-script text-2xl md:text-3xl" style={{ color: "hsl(40,80%,85%)" }}>
                    V
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Instruction below */}
            <motion.p
              className="font-elegant italic text-base md:text-lg tracking-wide"
              style={{ color: "hsl(225,60%,18%)" }}
              animate={{
                opacity: opened ? 0 : [0.5, 1, 0.5],
                y: opened ? 10 : 0,
              }}
              transition={
                opened
                  ? { duration: 0.3 }
                  : { opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" } }
              }
            >
              Toca el sello para ver la tarjeta
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EnvelopeOverlay;
