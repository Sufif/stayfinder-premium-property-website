import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { categoryList } from "../data/content";
import Reveal, { SectionLabel } from "./Reveal";
import TiltCard from "./TiltCard";

const layouts = [
  { wrap: "lg:col-span-7", h: "h-[420px] md:h-[500px]", rot: -1.2, badge: "left-5 top-5", text: "p-7 md:p-9" },
  { wrap: "lg:col-span-5 lg:mt-32", h: "h-[400px] md:h-[440px]", rot: 1.6, badge: "right-5 top-5", text: "p-7" },
  { wrap: "lg:col-span-7 lg:col-start-3 lg:-mt-8", h: "h-[360px] md:h-[400px]", rot: -0.8, badge: "left-5 top-5", text: "p-7 md:p-9" },
];

function goPredict(e) {
  e.preventDefault();
  document.getElementById("predict")?.scrollIntoView({ behavior: "smooth" });
}

function CategoryCard({ cat, layout, index }) {
  const { Icon } = cat;
  return (
    <Reveal className={`${layout.wrap}`} delay={index * 0.08}>
      <TiltCard
        as="a"
        href="#predict"
        onClick={goPredict}
        max={5}
        data-cursor
        aria-label={`${cat.short} — explore category and go to the prediction section`}
        className={`group relative block overflow-hidden rounded-[30px] bg-mist shadow-float transition-shadow duration-500 hover:shadow-lift ${layout.h}`}
        style={{ rotate: layout.rot }}
        whileHover={{ y: -12, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <img
          src={cat.image(1100, 800)}
          alt={`${cat.short} — property photograph`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/25 to-transparent transition-opacity duration-500" />

        {/* floating location badge */}
        <div className={`absolute ${layout.badge} z-10`} style={{ transform: "translateZ(50px)" }}>
          <div className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-forest shadow-soft backdrop-blur transition-transform duration-500 group-hover:-translate-y-1">
            <MapPin size={14} className="text-olive" /> {cat.badge}
          </div>
        </div>

        {/* decorative details that animate */}
        <div aria-hidden="true" className="absolute right-6 top-6 z-10 hidden h-16 w-16 items-center justify-center rounded-full border border-ivory/40 text-ivory opacity-0 transition-all duration-700 group-hover:rotate-90 group-hover:opacity-100 md:flex" style={{ display: index === 1 ? "none" : undefined }}>
          <Icon size={22} />
        </div>
        <div aria-hidden="true" className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-sage/30 transition-transform duration-700 group-hover:scale-150" />

        <div className={`absolute inset-x-0 bottom-0 z-10 text-ivory ${layout.text}`} style={{ transform: "translateZ(40px)" }}>
          <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-ivory/15 backdrop-blur transition-colors group-hover:bg-sage group-hover:text-forest">
            <Icon size={20} />
          </span>
          <h3 className="font-display text-3xl leading-tight md:text-4xl">{cat.short}</h3>
          <p className="mt-2 max-w-sm text-ivory/80">{cat.tagline}</p>
          <span className="reveal-on-hover mt-4 inline-flex items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-sm font-semibold text-forest">
            Explore category <ArrowUpRight size={15} />
          </span>
        </div>
      </TiltCard>
    </Reveal>
  );
}

export default function PropertyCards() {
  return (
    <section id="explore" data-nav="explore" className="relative py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute left-[-120px] top-40 h-[360px] w-[360px] rounded-[60%_40%_55%_45%/50%_60%_40%_50%] bg-mist/80" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-16 grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <SectionLabel>Property types</SectionLabel>
            <h2 className="font-display text-4xl leading-[1.05] text-forest sm:text-5xl md:text-7xl">
              Explore different <em className="italic text-olive">ways to stay.</em>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.15}>
            <p className="text-lg leading-relaxed text-forest/70">Three kinds of accommodation, three different rhythms. Choose one to start discovering how a listing is classified.</p>
          </Reveal>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
          {categoryList.map((cat, i) => (
            <CategoryCard key={cat.key} cat={cat} layout={layouts[i]} index={i} />
          ))}
          <Reveal className="hidden lg:col-span-3 lg:col-start-10 lg:-mt-28 lg:block" delay={0.3}>
            <motion.div whileHover={{ rotate: 0, y: -6 }} style={{ rotate: 3 }} className="rounded-[26px] bg-sand p-7 shadow-soft">
              <p className="font-display text-2xl italic leading-snug text-forest">"Every property has its own character."</p>
              <p className="mt-3 text-sm text-muted">Select any card to jump straight to the prediction experience.</p>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
