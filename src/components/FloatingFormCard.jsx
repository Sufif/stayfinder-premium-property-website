import { motion } from "framer-motion";

/** A soft, slightly rotated floating card used to hold one form field. */
export default function FloatingFormCard({ children, rotate = 0, delay = 0, className = "", tone = "white" }) {
  const bg = tone === "mist" ? "bg-mist/80" : tone === "sand" ? "bg-sand/70" : "bg-white";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: rotate * 2 }}
      animate={{ opacity: 1, y: 0, rotate }}
      whileHover={{ y: -5, rotate: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-10 rounded-[26px] border border-forest/5 p-5 shadow-float transition-shadow focus-within:z-30 hover:shadow-lift sm:p-7 ${bg} ${className}`}
    >
      {children}
    </motion.div>
  );
}
