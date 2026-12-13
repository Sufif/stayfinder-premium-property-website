import { motion } from "framer-motion";
import { Check } from "lucide-react";

/** Location → Coordinates → Property → Statistics. Clickable; reflects completion and current step. */
export default function FormProgress({ steps, current, completed, onSelect }) {
  const doneCount = completed.filter(Boolean).length;
  const fill = (Math.max(current, doneCount === steps.length ? steps.length - 1 : 0) / (steps.length - 1)) * 100;

  return (
    <nav aria-label="Form progress" className="relative">
      <div className="absolute left-5 right-5 top-5 h-[3px] rounded-full bg-sand sm:left-8 sm:right-8" aria-hidden="true">
        <motion.div className="h-full rounded-full bg-olive" animate={{ width: `${fill}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
      </div>
      <ol className="relative flex justify-between">
        {steps.map((s, i) => {
          const isCurrent = i === current;
          const isDone = completed[i];
          return (
            <li key={s.id} className="flex-1 first:text-left last:text-right">
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={isCurrent ? "step" : undefined}
                className={`group mx-auto flex flex-col items-center gap-2 ${i === 0 ? "sm:mx-0 sm:items-start" : ""} ${i === steps.length - 1 ? "sm:ml-auto sm:mr-0 sm:items-end" : ""}`}
              >
                <motion.span
                  animate={{ scale: isCurrent ? 1.12 : 1 }}
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-ivory text-sm font-semibold shadow-soft transition-colors ${
                    isDone ? "bg-olive text-white" : isCurrent ? "bg-forest text-ivory" : "bg-white text-muted group-hover:bg-mist"
                  }`}
                >
                  {isDone ? <Check size={16} strokeWidth={3} /> : i + 1}
                  {isCurrent && <span className="absolute inset-[-7px] animate-ring rounded-full border border-forest/30" />}
                </motion.span>
                <span className={`text-[11px] font-semibold uppercase tracking-wider sm:text-xs ${isCurrent ? "text-forest" : "text-muted"}`}>{s.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
