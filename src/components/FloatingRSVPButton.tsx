import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const FloatingRSVPButton = () => {
  return (
    <motion.a
      href="https://forms.gle/Pf92u9yar9yRHPA37"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-quince-rose text-accent-foreground px-5 py-3 rounded-full shadow-xl font-elegant text-lg tracking-wide hover:shadow-2xl transition-shadow"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Heart className="w-5 h-5" fill="currentColor" />
      Confirmar Asistencia
    </motion.a>
  );
};

export default FloatingRSVPButton;
