import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, MapPin, MessageSquareText, Moon, Tag } from "lucide-react";
import Reveal, { SectionLabel } from "./Reveal";

const items = [
  { key: "location", title: "Location", Icon: MapPin, bg: "#A8B99F", text: "Neighbourhood group, neighbourhood, latitude and longitude describe where a listing sits. It's the first thing you'll set in the prediction form." },
  { key: "price", title: "Price", Icon: Tag, bg: "#EAE5D9", text: "The listed price for the stay. It's entered as a positive number, and decimals are welcome." },
  { key: "reviews", title: "Reviews", Icon: MessageSquareText, bg: "#E4EADD", text: "Two details capture review activity: how many reviews a listing has in total, and how many arrive each month on average." },
  { key: "availability", title: "Availability", Icon: CalendarCheck, bg: "#D3DDC9", text: "How many days of the year, from 0 to 365, the listing is open for booking." },
  { key: "nights", title: "Minimum nights", Icon: Moon, bg: "#EFE9DA", text: "The shortest stay a host accepts, entered as a whole number of nights." },
];

export default function PropertyExplorer() {
  const [active, setActive] = useState(0);

  return (
    <section id="details" data-nav="categories" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionLabel>Explore</SectionLabel>
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl md:text-7xl">
              Explore the <em className="italic text-olive">details.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="leading-relaxed text-forest/70">Hover or tap a card to open it. Each one is a characteristic that helps describe a stay.</p>
          </Reveal>
        </div>

        <Reveal>
          <div className="flex flex-col gap-4 lg:h-[500px] lg:flex-row">
            {items.map((it, i) => {
              const on = active === i;
              const { Icon } = it;
              return (
                <motion.button
                  key={it.key}
                  type="button"
                  data-cursor
                  aria-expanded={on}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  animate={{ backgroundColor: on ? it.bg : "#FFFFFF" }}
                  transition={{ duration: 0.6 }}
                  style={{ flexGrow: on ? 3.6 : 1 }}
                  className="group relative flex min-h-[110px] flex-col justify-between overflow-hidden rounded-[28px] p-6 text-left shadow-soft transition-[flex-grow,box-shadow] duration-700 ease-out hover:shadow-float lg:basis-0 lg:p-7"
                >
                  <div className="flex items-start justify-between">
                    <motion.span
                      animate={on ? { rotate: [0, -12, 10, 0], scale: [1, 1.15, 1.05] } : { rotate: 0, scale: 1 }}
                      transition={{ duration: 0.7 }}
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-500 ${on ? "bg-forest text-ivory" : "bg-mist text-forest"}`}
                    >
                      <Icon size={26} />
                    </motion.span>
                    <span className="font-display text-xl text-forest/30">0{i + 1}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl text-forest lg:text-3xl">{it.title}</h3>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.p
                          initial={{ opacity: 0, height: 0, y: 10 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.45, delay: 0.1 }}
                          className="overflow-hidden pt-3 leading-relaxed text-forest/80 lg:min-w-[260px]"
                        >
                          {it.text}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
