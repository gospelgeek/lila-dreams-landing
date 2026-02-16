import { motion, useScroll, useTransform } from "framer-motion";
import flowersTopRight from "@/assets/flowers-top-right.png";
import flowersBottomLeft from "@/assets/flowers-bottom-left.png";
import flowersSideLeft from "@/assets/flowers-side-left.png";

const fadeEdge = "radial-gradient(ellipse at center, black 40%, transparent 75%)";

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
        className="absolute -top-12 -right-12 w-48 md:w-72 opacity-80 mix-blend-multiply"
        style={{ y: y1, rotate: rotate1, WebkitMaskImage: "radial-gradient(ellipse at top right, black 30%, transparent 70%)", maskImage: "radial-gradient(ellipse at top right, black 30%, transparent 70%)" }}
      />

      {/* Bottom-left corner */}
      <motion.img
        src={flowersBottomLeft}
        alt=""
        className="absolute -bottom-12 -left-12 w-48 md:w-72 opacity-80 mix-blend-multiply"
        style={{ y: y2, rotate: rotate2, WebkitMaskImage: "radial-gradient(ellipse at bottom left, black 30%, transparent 70%)", maskImage: "radial-gradient(ellipse at bottom left, black 30%, transparent 70%)" }}
      />

      {/* Left side garland (desktop only) */}
      <motion.img
        src={flowersSideLeft}
        alt=""
        className="absolute top-1/4 -left-16 w-28 md:w-40 opacity-50 hidden md:block mix-blend-multiply"
        style={{ y: y3, WebkitMaskImage: "radial-gradient(ellipse at left center, black 20%, transparent 65%)", maskImage: "radial-gradient(ellipse at left center, black 20%, transparent 65%)" }}
      />

      {/* Right side garland mirrored (desktop only) */}
      <motion.img
        src={flowersSideLeft}
        alt=""
        className="absolute top-1/2 -right-16 w-28 md:w-40 opacity-50 hidden md:block scale-x-[-1] mix-blend-multiply"
        style={{ y: y1, WebkitMaskImage: "radial-gradient(ellipse at right center, black 20%, transparent 65%)", maskImage: "radial-gradient(ellipse at right center, black 20%, transparent 65%)" }}
      />
    </div>
  );
};

export default FloatingFlowers;
