import { motion } from "framer-motion";
import { ClipboardList, Home, Layers, SlidersHorizontal } from "lucide-react";
import Reveal, { SectionLabel } from "./Reveal";

const stages = [
  { title: "Property Information", Icon: ClipboardList, text: "Ten details about a listing, entered through the form." },
  { title: "Data Preprocessing", Icon: SlidersHorizontal, text: "The backend prepares the values in the format the model was trained on." },
  { title: "Trained Classification Model", Icon: Layers, text: "A model that has already been trained reads the prepared details." },
  { title: "Predicted Accommodation Type", Icon: Home, text: "Entire home/apt, Private room or Shared room." },
];
const tech = ["Python", "Pandas", "NumPy", "Scikit-learn", "FastAPI", "React"];

export default function Workflow() {
  return (
    <section id="workflow" data-nav="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-16 max-w-3xl">
          <SectionLabel>How it works</SectionLabel>
          <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            From listing details to a <em className="italic text-olive">prediction.</em>
          </h2>
        </Reveal>

        <div className="relative">
          {/* curved connector (desktop) */}
          <svg className="pointer-events-none absolute inset-x-0 top-0 hidden h-[140px] w-full lg:block" viewBox="0 0 1000 140" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M125 56 C 250 56, 250 120, 375 120 C 500 120, 500 56, 625 56 C 750 56, 750 120, 875 120"
              fill="none"
              stroke="#7D9275"
              strokeWidth="2.5"
              strokeDasharray="2 9"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />
          </svg>

          <ol className="relative grid gap-6 lg:grid-cols-4 lg:gap-6">
            {stages.map((s, i) => {
              const { Icon } = s;
              return (
                <Reveal as="li" key={s.title} delay={i * 0.15} className={`relative ${i % 2 ? "lg:mt-16" : ""}`}>
                  <motion.div whileHover={{ y: -8 }} className="relative h-full rounded-[26px] bg-white p-6 shadow-float transition-shadow hover:shadow-lift" style={{ rotate: i % 2 ? 1 : -1 }}>
                    <div className="flex items-center justify-between">
                      <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${i === 3 ? "bg-forest text-ivory" : "bg-mist text-forest"}`}>
                        <Icon size={26} />
                      </span>
                      <span className="font-display text-4xl text-sage">0{i + 1}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl leading-snug">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-forest/65">{s.text}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-16 flex flex-wrap items-center gap-3" delay={0.2}>
          <span className="mr-2 text-xs font-semibold uppercase tracking-[0.25em] text-olive">Built with</span>
          {tech.map((t, i) => (
            <motion.span key={t} whileHover={{ y: -4, rotate: i % 2 ? 2 : -2 }} className="rounded-full border border-forest/15 bg-white px-5 py-2.5 text-sm font-semibold text-forest shadow-soft">
              {t}
            </motion.span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
