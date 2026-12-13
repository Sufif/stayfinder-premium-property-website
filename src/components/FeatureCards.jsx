import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { featureGroups } from "../data/content";
import Reveal, { SectionLabel } from "./Reveal";

function FeatureCard({ feature, tint, open, onToggle, offset, rot }) {
  const { Icon } = feature;
  return (
    <motion.button
      layout
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      data-cursor
      whileHover={{ y: -6, rotate: 0 }}
      style={{ rotate: open ? 0 : rot, marginTop: offset }}
      transition={{ layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }, type: "spring", stiffness: 250, damping: 22 }}
      className={`group relative w-full overflow-hidden rounded-[24px] border border-forest/5 p-5 text-left shadow-soft transition-shadow hover:shadow-float ${open ? "bg-forest text-ivory shadow-float" : `${tint} text-forest`}`}
    >
      <motion.div layout="position" className="flex items-start justify-between gap-3">
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-500 ${open ? "bg-sage text-forest" : "bg-forest text-ivory group-hover:bg-olive"}`}>
          <motion.span animate={{ rotate: open ? 360 : 0, scale: open ? 1.1 : 1 }} transition={{ duration: 0.6 }}>
            <Icon size={22} />
          </motion.span>
        </span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} className={`mt-1 flex h-8 w-8 items-center justify-center rounded-full border ${open ? "border-ivory/30" : "border-forest/15"}`}>
          <Plus size={16} />
        </motion.span>
      </motion.div>
      <motion.h4 layout="position" className="mt-4 font-display text-xl leading-tight">
        {feature.name}
      </motion.h4>
      <motion.code layout="position" className={`mt-1 block font-mono text-[11px] ${open ? "text-sage" : "text-muted"}`}>
        {feature.code}
      </motion.code>
      <AnimatePresence initial={false}>
        {open && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden pt-3 text-sm leading-relaxed text-ivory/85"
          >
            {feature.text}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

const offsets = [
  [0, 28, 0, 28],
  [0, 36, 8],
  [24, 0, 32],
];
const rots = [
  [-1.2, 1, 1.4, -1],
  [1, -1.4, 1.2],
  [-1, 1.2, -0.8],
];

export default function FeatureCards() {
  const [openKey, setOpenKey] = useState(null);

  return (
    <section id="categories" data-nav="categories" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto mb-20 max-w-3xl text-center">
          <div className="flex justify-center">
            <SectionLabel>Ten details</SectionLabel>
          </div>
          <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            What makes every listing <em className="italic text-olive">unique?</em>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-forest/70">
            The classification model looks at ten details about a listing, grouped into three families. Tap a card to see what each one means.
          </p>
        </Reveal>

        <LayoutGroup>
          <div className="space-y-20 md:space-y-28">
            {featureGroups.map((group, gi) => (
              <div key={group.id} className={`grid items-start gap-8 lg:grid-cols-12 ${gi % 2 ? "" : ""}`}>
                <Reveal className={`lg:col-span-3 ${gi === 1 ? "lg:order-2 lg:pl-8" : ""}`}>
                  <span className="font-display text-[110px] font-normal leading-none text-sage/60">{group.id}</span>
                  <h3 className="-mt-4 font-display text-3xl">{group.title}</h3>
                  <p className="mt-2 text-forest/65">{group.blurb}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-olive">{group.features.length} details</p>
                </Reveal>
                <div
                  className={`grid gap-5 sm:grid-cols-2 lg:col-span-9 ${group.features.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"} ${gi === 1 ? "lg:order-1" : ""}`}
                >
                  {group.features.map((f, fi) => (
                    <Reveal key={f.code} delay={fi * 0.08} className="self-start">
                      <FeatureCard
                        feature={f}
                        tint={group.tint}
                        open={openKey === f.code}
                        onToggle={() => setOpenKey(openKey === f.code ? null : f.code)}
                        offset={offsets[gi][fi]}
                        rot={rots[gi][fi]}
                      />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}
