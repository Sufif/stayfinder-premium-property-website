import { lazy, Suspense } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Star, Sparkles, MousePointer2 } from "lucide-react";
import { img } from "../data/content";
import ErrorBoundary from "./ErrorBoundary";

const HouseScene = lazy(() => import("./HouseScene"));

function Layer({ mx, my, depth, className = "", children, delay = 0 }) {
  const x = useTransform(mx, [-0.5, 0.5], [depth, -depth]);
  const y = useTransform(my, [-0.5, 0.5], [depth, -depth]);
  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.div
        className="h-full w-full"
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Floating({ rotate = 0, delay = 0, slow = false, children }) {
  return (
    <div className={slow ? "animate-float-slow" : "animate-float"} style={{ "--r": `${rotate}deg`, animationDelay: `${delay}s`, transform: `rotate(${rotate}deg)` }}>
      {children}
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 70, damping: 18 });
  const my = useSpring(rawY, { stiffness: 70, damping: 18 });
  const imgX = useTransform(mx, [-0.5, 0.5], [-14, 14]);
  const imgY = useTransform(my, [-0.5, 0.5], [-14, 14]);

  const onMove = (e) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const fade = (d) => ({ initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: d, ease: [0.22, 1, 0.36, 1] } });

  return (
    <section id="home" data-nav="home" onPointerMove={onMove} onPointerLeave={onLeave} className="relative min-h-screen overflow-hidden pb-16 pt-28 lg:pt-32">
      {/* organic background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-32 h-[640px] w-[640px] rounded-[58%_42%_63%_37%/45%_55%_45%_55%] bg-mist" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-[-160px] h-[420px] w-[420px] rounded-[42%_58%_38%_62%/55%_40%_60%_45%] bg-sand" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-6">
        {/* LEFT */}
        <div className="relative z-10 lg:col-span-6 xl:col-span-6">
          <motion.div {...fade(0.1)} className="mb-7 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-olive backdrop-blur">
            <Sparkles size={14} /> Discover the character of every stay.
          </motion.div>

          <motion.h1 {...fade(0.2)} className="font-display text-[44px] font-medium leading-[1.02] tracking-tight text-forest sm:text-6xl md:text-7xl xl:text-[88px]">
            Find a place that <em className="font-normal italic text-olive">feels like yours.</em>
          </motion.h1>

          <motion.p {...fade(0.35)} className="mt-7 max-w-xl text-lg leading-relaxed text-forest/70">
            Every property has its own character. Explore the details and discover the accommodation category behind every stay.
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#explore" className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-forest px-7 py-4 font-semibold text-ivory shadow-float transition-transform duration-300 hover:-translate-y-1">
              <span className="absolute inset-0 -translate-x-full bg-olive transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative">Explore Properties</span>
              <ArrowRight size={18} className="relative transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#predict" className="group inline-flex items-center gap-2 rounded-full border-2 border-forest/20 bg-white/50 px-7 py-[14px] font-semibold text-forest backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-forest hover:bg-white">
              Predict a Property
              <MapPin size={18} className="transition-transform group-hover:rotate-12" />
            </a>
          </motion.div>

          <motion.dl {...fade(0.65)} className="mt-12 flex gap-10 border-t border-forest/10 pt-6">
            {[
              ["10", "listing details"],
              ["3", "stay categories"],
              ["1", "instant prediction"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-4xl text-forest">{n}</dt>
                <dd className="mt-1 text-sm text-muted">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* RIGHT */}
        <div className="relative mx-auto h-[540px] w-full max-w-[560px] sm:h-[640px] lg:col-span-6 lg:h-[700px] lg:max-w-none">
          {/* arch photograph */}
          <Layer mx={mx} my={my} depth={8} className="right-[4%] top-0 h-[88%] w-[66%]" delay={0.2}>
            <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[32px] bg-mist shadow-lift">
              <motion.img
                src={img.heroCabin(900, 1200)}
                alt="A contemporary wooden house set among tall green trees"
                fetchPriority="high"
                decoding="async"
                style={{ x: imgX, y: imgY, scale: 1.14 }}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/30 via-transparent to-transparent" />
            </div>
          </Layer>

          {/* small secondary photo */}
          <Layer mx={mx} my={my} depth={26} className="left-[2%] top-[14%] hidden sm:block" delay={0.5}>
            <Floating rotate={-6} delay={0.4}>
              <div className="w-36 rounded-[22px] bg-white p-2 shadow-float transition-all duration-500 hover:-translate-y-2 hover:shadow-lift md:w-44">
                <img src={img.forestCabin(400, 400)} alt="Warmly lit cabin among the trees" loading="lazy" className="h-32 w-full rounded-[16px] object-cover md:h-40" />
                <div className="px-2 pb-1.5 pt-3">
                  <p className="font-display text-sm text-forest">Entire home</p>
                  <p className="text-xs text-muted">Your own space</p>
                </div>
              </div>
            </Floating>
          </Layer>

          {/* reviews card */}
          <Layer mx={mx} my={my} depth={32} className="right-0 top-[9%]" delay={0.7}>
            <Floating rotate={3} delay={1.1} slow>
              <div className="w-48 rounded-[22px] bg-white/95 p-4 shadow-float backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:shadow-lift">
                <div className="flex gap-0.5 text-olive">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-2 font-display text-base leading-tight text-forest">Listing activity</p>
                <p className="mt-1 text-xs leading-snug text-muted">Reviews and reviews per month are two of the ten details.</p>
                <div className="mt-3 flex items-end gap-1" aria-hidden="true">
                  {[40, 62, 48, 80, 66, 92].map((h, i) => (
                    <span key={i} className="w-full rounded-t bg-sage" style={{ height: h * 0.3 }} />
                  ))}
                </div>
              </div>
            </Floating>
          </Layer>

          {/* location card */}
          <Layer mx={mx} my={my} depth={38} className="bottom-[8%] right-[2%] sm:right-[6%]" delay={0.9}>
            <Floating rotate={-2} delay={0.8}>
              <div className="flex items-center gap-3 rounded-[20px] bg-forest p-3 pr-5 text-ivory shadow-float transition-all duration-500 hover:-translate-y-2 hover:shadow-lift">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sage text-forest">
                  <MapPin size={20} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-sage">Location</p>
                  <p className="text-sm font-medium">Neighbourhood + coordinates</p>
                </div>
              </div>
            </Floating>
          </Layer>

          {/* 3D house */}
          <Layer mx={mx} my={my} depth={46} className="bottom-[-2%] left-[-2%] sm:left-[4%]" delay={1.1}>
            <div className="h-[190px] w-[210px] sm:h-[240px] sm:w-[260px]">
              <ErrorBoundary>
                <Suspense fallback={null}>
                  <HouseScene />
                </Suspense>
              </ErrorBoundary>
            </div>
          </Layer>
        </div>
      </div>

      {/* scroll indicator */}
      <a href="#explore" aria-label="Scroll to explore" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-olive lg:flex">
        <MousePointer2 size={14} className="rotate-180" />
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-forest/15">
          <span className="absolute inset-0 animate-scroll-line bg-forest" />
        </span>
      </a>
    </section>
  );
}
