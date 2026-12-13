import { useId } from "react";
import { motion } from "framer-motion";
import { AlertCircle, Minus, Plus } from "lucide-react";

const round6 = (n) => Number(n.toFixed(6));
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const FINE = 0.0001;

/**
 * Horizontal range slider for a coordinate. `value === null` means "not set yet":
 * we never invent a default coordinate, the user has to move the slider.
 */
export default function CoordinateSlider({ label, icon: Icon, min, max, value, onChange, error, helper, unitPositive, unitNegative }) {
  const id = useId();
  const touched = value !== null && value !== undefined;
  const shown = touched ? value : 0;
  const percent = ((shown - min) / (max - min)) * 100;

  const set = (n) => onChange(round6(clamp(n, min, max)));

  const onKey = (e) => {
    const base = touched ? value : 0;
    const map = { ArrowRight: FINE, ArrowUp: FINE, ArrowLeft: -FINE, ArrowDown: -FINE, PageUp: 1, PageDown: -1 };
    if (e.key in map) {
      e.preventDefault();
      set(base + map[e.key] * (e.shiftKey ? 100 : 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      set(min);
    } else if (e.key === "End") {
      e.preventDefault();
      set(max);
    }
  };

  const unit = touched ? (value >= 0 ? unitPositive : unitNegative) : "";

  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="flex items-center gap-2 text-sm font-semibold text-forest">
          {Icon && <Icon size={16} className="text-olive" />}
          {label}
        </label>
        <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${touched ? "bg-mist text-olive" : "bg-sand text-muted"}`}>{touched ? "Set" : "Not set yet"}</span>
      </div>
      {helper && <p className="mt-1 text-[13px] leading-snug text-forest/60">{helper}</p>}

      <div className="mt-4 flex items-baseline gap-2" aria-live="polite">
        <motion.span
          key={touched ? "v" : "n"}
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          className={`font-display text-[40px] leading-none tabular-nums sm:text-5xl ${touched ? "text-forest" : "text-forest/25"}`}
        >
          {touched ? value.toFixed(6) : "—.——————"}
        </motion.span>
        <span className="text-lg text-olive">°{unit && ` ${unit.trim()}`}</span>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button type="button" aria-label={`Decrease ${label} by ${FINE}`} onClick={() => set((touched ? value : 0) - FINE)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest/10 bg-white text-forest transition-colors hover:bg-mist active:scale-95">
          <Minus size={15} />
        </button>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={0.000001}
          value={shown}
          onChange={(e) => set(parseFloat(e.target.value))}
          onKeyDown={onKey}
          aria-valuetext={touched ? `${value.toFixed(6)} degrees` : "not set"}
          aria-invalid={!!error}
          className={`coord-range ${touched ? "" : "untouched"}`}
          style={{ "--p": `${percent}%` }}
        />
        <button type="button" aria-label={`Increase ${label} by ${FINE}`} onClick={() => set((touched ? value : 0) + FINE)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest/10 bg-white text-forest transition-colors hover:bg-mist active:scale-95">
          <Plus size={15} />
        </button>
      </div>

      <div className="mt-1 flex justify-between px-12 text-xs font-medium text-muted tabular-nums">
        <span>{min}°</span>
        <span>{max}°</span>
      </div>
      <p className="mt-2 text-[11px] text-muted">Drag the slider, or use ± / arrow keys for fine steps of {FINE}.</p>
      {error && (
        <p role="alert" className="mt-2 flex items-center gap-1.5 text-sm text-red-700/90">
          <AlertCircle size={14} /> {error}
        </p>
      )}
    </div>
  );
}
