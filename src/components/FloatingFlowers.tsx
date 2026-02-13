import { motion, useScroll, useTransform } from "framer-motion";
import flowersTopRight from "@/assets/flowers-top-right.png";
import flowersBottomLeft from "@/assets/flowers-bottom-left.png";
import flowersSideLeft from "@/assets/flowers-side-left.png";

const FloatingFlowers = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, 5]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Top-right corner */}
      <motion.img
        src={flowersTopRight}
        alt=""
        className="absolute -top-4 -right-4 w-40 md:w-64 opacity-70 mix-blend-multiply"
        style={{ y: y1, rotate: rotate1 }}
      />

      {/* Bottom-left corner */}
      <motion.img
        src={flowersBottomLeft}
        alt=""
        className="absolute -bottom-4 -left-4 w-40 md:w-64 opacity-70 mix-blend-multiply"
        style={{ y: y2, rotate: rotate2 }}
      />

      {/* Left side garland (desktop only) */}
      <motion.img
        src={flowersSideLeft}
        alt=""
        className="absolute top-1/4 -left-8 w-24 md:w-36 opacity-40 hidden md:block mix-blend-multiply"
        style={{ y: y3 }}
      />

      {/* Right side garland mirrored (desktop only) */}
      <motion.img
        src={flowersSideLeft}
        alt=""
        className="absolute top-1/2 -right-8 w-24 md:w-36 opacity-40 hidden md:block scale-x-[-1] mix-blend-multiply"
        style={{ y: y1 }}
      />
    </div>
  );
};

export default FloatingFlowers;
