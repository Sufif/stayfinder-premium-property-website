import { motion, useReducedMotion } from "framer-motion";
import { Pencil, RotateCcw } from "lucide-react";
import { categories } from "../data/content";

const shapes = {
  entire: "rounded-t-[999px] rounded-b-[28px]",
  private: "rounded-[28px] rounded-tr-[120px] rounded-bl-[120px]",
  shared: "rounded-[46%_54%_40%_60%/50%_45%_55%_50%]",
};

export default function PredictionResult({ result, onAnother, onEdit }) {
  const reduce = useReducedMotion();
  const cat = categories[result.label];
  const { Icon } = cat;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.92, rotateX: reduce ? 0 : 12 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      transition={{ type: "spring", stiffness: 110, damping: 18 }}
      style={{ transformPerspective: 1200, backgroundColor: cat.accent }}
      className="relative overflow-hidden rounded-[32px] p-6 shadow-lift sm:p-10 lg:p-14"
      aria-live="polite"
    >
      {/* soft burst */}
      {!reduce &&
        Array.from({ length: 10 }).map((_, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="absolute left-[30%] top-1/2 h-3 w-3 rounded-full bg-white/70"
            initial={{ x: 0, y: 0, opacity: 0.9, scale: 0.4 }}
            animate={{ x: Math.cos((i / 10) * Math.PI * 2) * 260, y: Math.sin((i / 10) * Math.PI * 2) * 200, opacity: 0, scale: 1.2 }}
            transition={{ duration: 1.4, delay: 0.25, ease: "easeOut" }}
          />
        ))}
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/40" />
      <div aria-hidden="true" className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-white/25" />

      <div className="relative grid items-center gap-10 lg:grid-cols-12">
        <motion.div initial={{ opacity: 0, rotate: -6, y: 30 }} animate={{ opacity: 1, rotate: -2, y: 0 }} transition={{ delay: 0.25, duration: 0.8 }} className="lg:col-span-5">
          <div className={`relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden bg-white shadow-float ${shapes[cat.key]}`}>
            <img src={cat.image(800, 1000)} alt={`${cat.short} photograph`} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 14 }}
            className="relative z-10 -mt-10 ml-auto mr-2 flex h-20 w-20 items-center justify-center rounded-full bg-forest text-ivory shadow-float sm:mr-10"
          >
            <Icon size={32} />
          </motion.div>
        </motion.div>

        <div className="lg:col-span-7">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-xs font-semibold uppercase tracking-[0.28em] text-forest/60">
            Your result
          </motion.p>
          <motion.h3 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-3 font-display text-3xl leading-tight text-forest sm:text-4xl md:text-5xl">
            Here's what your property looks like.
          </motion.h3>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="mt-7 rounded-[24px] bg-white/80 p-6 shadow-soft backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-widest text-olive">Predicted category</p>
            <p className="mt-1 font-display text-4xl text-forest sm:text-5xl" data-testid="predicted-category">
              {result.label}
            </p>
            {result.raw !== result.label && <p className="mt-1 text-xs text-muted">Server returned: “{result.raw}”</p>}
            <p className="mt-4 leading-relaxed text-forest/75">{cat.description}</p>
          </motion.div>

          {result.probabilities && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-forest/60">Confidence, as returned by the server</p>
              <ul className="space-y-3">
                {result.probabilities.map((p, i) => (
                  <li key={p.label}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className={i === 0 ? "font-semibold text-forest" : "text-forest/70"}>{p.label}</span>
                      <span className="tabular-nums text-forest/80">{p.percent.toFixed(1)}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/70">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, p.percent)}%` }}
                        transition={{ duration: 1.1, delay: 0.9 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full ${i === 0 ? "bg-forest" : "bg-olive/70"}`}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={onAnother} className="group inline-flex items-center gap-2 rounded-full bg-forest px-7 py-4 font-semibold text-ivory shadow-float transition-transform hover:-translate-y-1">
              <RotateCcw size={18} className="transition-transform duration-500 group-hover:-rotate-180" /> Predict another property
            </button>
            <button type="button" onClick={onEdit} className="inline-flex items-center gap-2 rounded-full border-2 border-forest/20 bg-white/50 px-6 py-[14px] font-semibold text-forest transition-all hover:-translate-y-1 hover:bg-white">
              <Pencil size={16} /> Edit details
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
