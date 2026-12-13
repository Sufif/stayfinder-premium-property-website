import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

/**
 * Decorative, schematic "map" — not a real map. The pin simply follows the sliders
 * (longitude → x, latitude → y) across the full -180..180 / -90..90 range.
 */
export default function LocationMarker({ latitude, longitude }) {
  const set = latitude !== null && longitude !== null;
  const x = set ? ((longitude + 180) / 360) * 100 : 50;
  const y = set ? (1 - (latitude + 90) / 180) * 100 : 50;

  return (
    <div className="relative h-48 overflow-hidden rounded-[22px] bg-mist sm:h-56" role="img" aria-label={set ? `Schematic marker at latitude ${latitude.toFixed(6)}, longitude ${longitude.toFixed(6)}` : "Schematic map, marker appears once both coordinates are set"}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true">
        <g stroke="#A8B99F" strokeWidth="1" opacity="0.55">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={(i + 1) * 40} y1="0" x2={(i + 1) * 40} y2="220" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={(i + 1) * 36.6} x2="400" y2={(i + 1) * 36.6} />
          ))}
        </g>
        <path d="M-10 160 C 60 120, 110 190, 180 150 S 300 90, 410 130" fill="none" stroke="#7D9275" strokeWidth="2.5" opacity="0.5" />
        <path d="M-10 60 C 80 90, 130 20, 220 60 S 330 40, 410 70" fill="none" stroke="#7D9275" strokeWidth="1.5" opacity="0.4" strokeDasharray="4 6" />
        <ellipse cx="310" cy="170" rx="46" ry="26" fill="#A8B99F" opacity="0.45" />
        <ellipse cx="80" cy="60" rx="38" ry="22" fill="#A8B99F" opacity="0.35" />
      </svg>

      <motion.div
        className="absolute -translate-x-1/2 -translate-y-full"
        animate={{ left: `${x}%`, top: `${y}%`, opacity: set ? 1 : 0.35 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
      >
        <div className={set ? "animate-float" : ""}>
          <MapPin size={38} className="fill-forest text-ivory drop-shadow-lg" strokeWidth={1.6} />
        </div>
        <span className="mx-auto mt-0.5 block h-1.5 w-4 rounded-full bg-forest/25 blur-[1px]" />
      </motion.div>

      <div className="absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-medium tabular-nums text-forest backdrop-blur">
        {set ? `${latitude.toFixed(6)}, ${longitude.toFixed(6)}` : "Set both sliders to place the marker"}
      </div>
    </div>
  );
}
