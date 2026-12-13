import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks } from "../data/content";

export function Brand({ light = false }) {
  return (
    <a href="#home" className="group flex items-center gap-2.5" aria-label="STAYFINDER home">
      <span className={`relative flex h-9 w-9 items-center justify-center rounded-[12px] transition-transform duration-500 group-hover:rotate-[-8deg] ${light ? "bg-ivory" : "bg-forest"}`}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={light ? "#263D30" : "#F5F4EC"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 11.5 12 4l9 7.5" />
          <path d="M5.5 10v9.5h13V10" />
          <path d="M10 19.5v-5h4v5" />
        </svg>
      </span>
      <span className={`font-display text-xl font-semibold tracking-[0.14em] ${light ? "text-ivory" : "text-forest"}`}>STAYFINDER</span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const marker = window.innerHeight * 0.35;
      let current = "home";
      document.querySelectorAll("[data-nav]").forEach((el) => {
        if (el.getBoundingClientRect().top <= marker) current = el.getAttribute("data-nav");
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-ivory/85 py-3 shadow-[0_10px_30px_-20px_rgba(38,61,48,0.45)] backdrop-blur-xl" : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Primary">
        <Brand />

        <ul className="hidden items-center gap-1 rounded-full border border-forest/10 bg-white/60 p-1 backdrop-blur md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === l.id ? "text-ivory" : "text-forest/70 hover:text-forest"}`}
              >
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                <span className="relative">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#predict"
            className="group hidden items-center gap-1.5 rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-forest transition-all hover:bg-forest hover:text-ivory md:inline-flex"
          >
            Discover Now
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-forest shadow-soft md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 68px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <ul className="flex h-full flex-col justify-center gap-2 px-8 pb-16">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.07 }}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-4 py-2 font-display text-4xl ${active === l.id ? "text-forest" : "text-forest/45"}`}
                  >
                    <span className="font-sans text-xs tracking-widest text-olive">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="pt-6">
                <a href="#predict" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 font-semibold text-ivory">
                  Discover Now <ArrowUpRight size={18} />
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
