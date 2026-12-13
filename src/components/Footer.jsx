import { ArrowUp } from "lucide-react";
import { Brand } from "./Navbar";

const Github = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const links = [
  ["Home", "#home"],
  ["Explore", "#explore"],
  ["Predict", "#predict"],
  ["About", "#about"],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[40px] bg-forest text-ivory md:rounded-t-[56px]">
      {/* decorative arches */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-0 flex items-end gap-4 opacity-[0.12]">
        <div className="h-72 w-40 rounded-t-full bg-sage" />
        <div className="h-96 w-48 rounded-t-full bg-sage" />
        <div className="h-60 w-36 rounded-t-full bg-sage" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border border-ivory/10" />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <Brand light />
            <p className="mt-8 max-w-md font-display text-3xl italic leading-snug text-ivory md:text-4xl">Discover the character of every stay.</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3 md:col-start-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sage">Navigate</p>
            <ul className="space-y-3">
              {links.map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="text-ivory/80 transition-colors hover:text-sage">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sage">Project</p>
            <a href="#" className="inline-flex items-center gap-2 text-ivory/80 transition-colors hover:text-sage">
              <Github size={18} /> GitHub
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-6 text-sm text-ivory/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} STAYFINDER. An Airbnb accommodation classification project.</p>
          <a href="#home" className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-4 py-2 text-ivory transition-colors hover:bg-ivory hover:text-forest">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
