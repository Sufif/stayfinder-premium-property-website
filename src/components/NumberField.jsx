import { useId } from "react";
import { AlertCircle } from "lucide-react";

export default function NumberField({ label, helper, icon: Icon, prefix, suffix, value, onChange, error, step = "1", min, max, placeholder, hint, name }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 flex items-center gap-2 text-sm font-semibold text-forest">
        {Icon && <Icon size={16} className="text-olive" />}
        {label}
      </label>
      {helper && <p id={`${id}-h`} className="mb-3 text-[13px] leading-snug text-forest/60">{helper}</p>}
      <div
        className={`flex min-h-[56px] items-center gap-2 rounded-[18px] border bg-ivory/70 px-4 transition-all focus-within:border-forest focus-within:bg-white focus-within:shadow-soft focus-within:ring-4 focus-within:ring-sage/40 ${
          error ? "border-red-400/70" : "border-forest/10 hover:border-olive/50"
        }`}
      >
        {prefix && <span className="font-display text-xl text-olive">{prefix}</span>}
        <input
          id={id}
          name={name}
          type="number"
          inputMode={step === "1" ? "numeric" : "decimal"}
          step={step}
          min={min}
          max={max}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={helper ? `${id}-h` : undefined}
          className="w-full min-w-0 bg-transparent py-3 text-xl font-medium text-forest placeholder:text-forest/25 focus:outline-none"
        />
        {suffix && <span className="shrink-0 text-sm text-muted">{suffix}</span>}
      </div>
      {hint && !error && <p className="mt-2 text-xs text-muted">{hint}</p>}
      {error && (
        <p role="alert" className="mt-2 flex items-center gap-1.5 text-sm text-red-700/90">
          <AlertCircle size={14} /> {error}
        </p>
      )}
    </div>
  );
}
