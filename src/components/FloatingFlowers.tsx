import { motion, useScroll, useTransform } from "framer-motion";
import flowersTopRight from "@/assets/flowers-top-right.png";
import flowersBottomLeft from "@/assets/flowers-bottom-left.png";
import flowersSideLeft from "@/assets/flowers-side-left.png";

const FloatingFlowers = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, 25]);
  const y5 = useTransform(scrollYProgress, [0, 1], [0, -15]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const rotate3 = useTransform(scrollYProgress, [0, 1], [0, -8]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Top-right corner — grande */}
      <motion.img
        src={flowersTopRight}
        alt=""
        className="absolute -top-10 -right-10 w-56 md:w-80 opacity-90 mix-blend-multiply"
        style={{ y: y1, rotate: rotate1, WebkitMaskImage: "radial-gradient(ellipse at top right, black 35%, transparent 72%)", maskImage: "radial-gradient(ellipse at top right, black 35%, transparent 72%)" }}
      />

      {/* Top-left corner */}
      <motion.img
        src={flowersBottomLeft}
        alt=""
        className="absolute -top-10 -left-10 w-44 md:w-64 opacity-80 mix-blend-multiply scale-y-[-1]"
        style={{ y: y3, rotate: rotate3, WebkitMaskImage: "radial-gradient(ellipse at top left, black 30%, transparent 70%)", maskImage: "radial-gradient(ellipse at top left, black 30%, transparent 70%)" }}
      />

      {/* Bottom-left corner — grande */}
      <motion.img
        src={flowersBottomLeft}
        alt=""
        className="absolute -bottom-10 -left-10 w-56 md:w-80 opacity-90 mix-blend-multiply"
        style={{ y: y2, rotate: rotate2, WebkitMaskImage: "radial-gradient(ellipse at bottom left, black 35%, transparent 72%)", maskImage: "radial-gradient(ellipse at bottom left, black 35%, transparent 72%)" }}
      />

      {/* Bottom-right corner */}
      <motion.img
        src={flowersTopRight}
        alt=""
        className="absolute -bottom-10 -right-10 w-44 md:w-64 opacity-80 mix-blend-multiply scale-y-[-1]"
        style={{ y: y4, rotate: rotate1, WebkitMaskImage: "radial-gradient(ellipse at bottom right, black 30%, transparent 70%)", maskImage: "radial-gradient(ellipse at bottom right, black 30%, transparent 70%)" }}
      />

      {/* Left side garland (desktop only) */}
      <motion.img
        src={flowersSideLeft}
        alt=""
        className="absolute top-1/4 -left-14 w-32 md:w-44 opacity-65 hidden md:block mix-blend-multiply"
        style={{ y: y3, WebkitMaskImage: "radial-gradient(ellipse at left center, black 25%, transparent 68%)", maskImage: "radial-gradient(ellipse at left center, black 25%, transparent 68%)" }}
      />

      {/* Left side garland lower (desktop only) */}
      <motion.img
        src={flowersSideLeft}
        alt=""
        className="absolute top-2/3 -left-14 w-28 md:w-36 opacity-55 hidden md:block mix-blend-multiply"
        style={{ y: y5, WebkitMaskImage: "radial-gradient(ellipse at left center, black 20%, transparent 65%)", maskImage: "radial-gradient(ellipse at left center, black 20%, transparent 65%)" }}
      />

      {/* Right side garland (desktop only) */}
      <motion.img
        src={flowersSideLeft}
        alt=""
        className="absolute top-1/3 -right-14 w-32 md:w-44 opacity-65 hidden md:block scale-x-[-1] mix-blend-multiply"
        style={{ y: y1, WebkitMaskImage: "radial-gradient(ellipse at right center, black 25%, transparent 68%)", maskImage: "radial-gradient(ellipse at right center, black 25%, transparent 68%)" }}
      />

      {/* Right side garland lower (desktop only) */}
      <motion.img
        src={flowersSideLeft}
        alt=""
        className="absolute top-3/4 -right-14 w-28 md:w-36 opacity-55 hidden md:block scale-x-[-1] mix-blend-multiply"
        style={{ y: y4, WebkitMaskImage: "radial-gradient(ellipse at right center, black 20%, transparent 65%)", maskImage: "radial-gradient(ellipse at right center, black 20%, transparent 65%)" }}
      />
    </div>
  );
};

export default FloatingFlowers;
