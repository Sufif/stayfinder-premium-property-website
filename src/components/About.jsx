import { motion } from "framer-motion";
import { Code2, Database, Server, LayoutTemplate } from "lucide-react";
import { img } from "../data/content";
import Reveal, { SectionLabel } from "./Reveal";

const stack = [
  { Icon: Code2, name: "Python", note: "Pandas · NumPy" },
  { Icon: Database, name: "Scikit-learn", note: "Classification model" },
  { Icon: Server, name: "FastAPI", note: "Prediction service" },
  { Icon: LayoutTemplate, name: "React", note: "This interface" },
];

export default function About() {
  return (
    <section id="about" data-nav="about" className="relative py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-160px] top-10 h-[520px] w-[520px] rounded-[45%_55%_60%_40%/50%_40%_60%_50%] bg-mist" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <SectionLabel>About</SectionLabel>
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              Built around the details that <em className="italic text-olive">matter.</em>
            </h2>
            <p className="mt-7 text-xl leading-relaxed text-forest/80">
              STAYFINDER is an interactive Machine Learning classification project that uses property location, pricing, availability, and listing statistics to predict Airbnb accommodation categories.
            </p>
            <p className="mt-5 leading-relaxed text-forest/65">
              You describe a listing with ten details. They're sent to a FastAPI service that runs an already-trained model, and the predicted category — Entire home/apt, Private room or Shared room — comes back here, ready to explore.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 grid gap-4 sm:grid-cols-2">
            {stack.map(({ Icon, name, note }, i) => (
              <motion.div key={name} whileHover={{ y: -6, rotate: 0 }} style={{ rotate: i % 2 ? 1 : -1 }} className="flex items-center gap-4 rounded-[22px] bg-white p-4 shadow-soft transition-shadow hover:shadow-float">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-ivory">
                  <Icon size={22} />
                </span>
                <div>
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm text-muted">{note}</p>
                </div>
              </motion.div>
            ))}
          </Reveal>
        </div>

        {/* composition */}
        <Reveal className="relative mx-auto h-[480px] w-full max-w-[520px] sm:h-[560px] lg:col-span-6 lg:max-w-none" x={40}>
          <motion.div whileHover={{ rotate: 0 }} style={{ rotate: 3 }} className="absolute right-0 top-0 h-[78%] w-[66%] overflow-hidden rounded-[30px] bg-sand shadow-lift">
            <img src={img.livingRoom(800, 1000)} alt="A bright, calm living room" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1500ms] hover:scale-105" />
          </motion.div>
          <motion.div whileHover={{ rotate: 0, y: -8 }} style={{ rotate: -5 }} className="absolute bottom-0 left-0 h-[46%] w-[50%] overflow-hidden rounded-[26px] border-[6px] border-ivory bg-sand shadow-lift">
            <img src={img.woodCabin(600, 600)} alt="A wooden cabin framed by trees" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1500ms] hover:scale-105" />
          </motion.div>
          <div className="absolute left-[2%] top-[8%] animate-float" style={{ "--r": "-4deg" }}>
            <div className="rounded-[20px] bg-forest p-4 text-ivory shadow-float">
              <p className="font-display text-3xl">10</p>
              <p className="text-xs text-sage">details per listing</p>
            </div>
          </div>
          <div className="absolute bottom-[6%] right-[2%] animate-float-slow" style={{ "--r": "3deg" }}>
            <div className="rounded-[20px] bg-white p-4 shadow-float">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-olive">Classifies</p>
              <p className="mt-1 text-sm font-medium text-forest">Entire home/apt</p>
              <p className="text-sm font-medium text-forest">Private room</p>
              <p className="text-sm font-medium text-forest">Shared room</p>
            </div>
          </div>
          <div aria-hidden="true" className="absolute left-[38%] top-[56%] h-24 w-24 rounded-full bg-sage/60" />
        </Reveal>
      </div>
    </section>
  );
}
