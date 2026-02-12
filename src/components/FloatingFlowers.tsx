import { motion } from "framer-motion";

const petals = [
  // Falling petals
  { emoji: "🌸", size: "text-2xl", left: "5%", delay: 0, duration: 12, type: "fall" },
  { emoji: "🌺", size: "text-xl", left: "15%", delay: 3, duration: 14, type: "fall" },
  { emoji: "🌸", size: "text-lg", left: "25%", delay: 6, duration: 10, type: "fall" },
  { emoji: "💮", size: "text-2xl", left: "40%", delay: 1, duration: 16, type: "fall" },
  { emoji: "🌸", size: "text-xl", left: "55%", delay: 8, duration: 11, type: "fall" },
  { emoji: "🌺", size: "text-lg", left: "70%", delay: 4, duration: 13, type: "fall" },
  { emoji: "🌸", size: "text-2xl", left: "80%", delay: 2, duration: 15, type: "fall" },
  { emoji: "💮", size: "text-xl", left: "90%", delay: 7, duration: 12, type: "fall" },
  { emoji: "🌸", size: "text-lg", left: "35%", delay: 5, duration: 14, type: "fall" },
  { emoji: "🌺", size: "text-2xl", left: "60%", delay: 9, duration: 10, type: "fall" },
  { emoji: "🌸", size: "text-sm", left: "48%", delay: 11, duration: 13, type: "fall" },
  { emoji: "💮", size: "text-sm", left: "10%", delay: 10, duration: 11, type: "fall" },
];

const sideFlowers = [
  // Left side floating flowers
  { emoji: "🌷", size: "text-3xl", top: "15%", side: "left" as const, offset: -8 },
  { emoji: "🌹", size: "text-2xl", top: "35%", side: "left" as const, offset: -12 },
  { emoji: "🌼", size: "text-4xl", top: "55%", side: "left" as const, offset: -6 },
  { emoji: "🌷", size: "text-2xl", top: "75%", side: "left" as const, offset: -10 },
  // Right side floating flowers
  { emoji: "🌹", size: "text-3xl", top: "20%", side: "right" as const, offset: -8 },
  { emoji: "🌷", size: "text-2xl", top: "45%", side: "right" as const, offset: -14 },
  { emoji: "🌼", size: "text-3xl", top: "65%", side: "right" as const, offset: -6 },
  { emoji: "🌹", size: "text-2xl", top: "85%", side: "right" as const, offset: -10 },
];

const FloatingFlowers = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Falling petals */}
      {petals.map((petal, i) => (
        <motion.span
          key={`petal-${i}`}
          className={`absolute ${petal.size} opacity-50`}
          style={{ left: petal.left, top: "-5%" }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, Math.sin(i) * 60, Math.cos(i) * -40, Math.sin(i + 1) * 50],
            rotate: [0, 360],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {petal.emoji}
        </motion.span>
      ))}

      {/* Side floating flowers (only visible on larger screens) */}
      {sideFlowers.map((flower, i) => (
        <motion.span
          key={`side-${i}`}
          className={`absolute ${flower.size} opacity-30 hidden md:block`}
          style={{
            top: flower.top,
            [flower.side]: `${flower.offset}px`,
          }}
          animate={{
            y: [0, -12, 0, 12, 0],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 5 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {flower.emoji}
        </motion.span>
      ))}
    </div>
  );
};

export default FloatingFlowers;
