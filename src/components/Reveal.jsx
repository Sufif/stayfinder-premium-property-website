import { motion } from "framer-motion";

export default function Reveal({ children, delay = 0, y = 36, className = "", as = "div", x = 0, ...rest }) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionLabel({ children, light = false }) {
  return (
    <div className={`mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] ${light ? "text-sage" : "text-olive"}`}>
      <span className={`h-px w-10 ${light ? "bg-sage" : "bg-olive"}`} />
      {children}
    </div>
  );
}
