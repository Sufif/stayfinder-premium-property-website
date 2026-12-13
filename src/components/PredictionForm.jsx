import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, ArrowRight, Check, Compass, Globe2, Home, MapPinned, Navigation, RotateCcw, Sparkles } from "lucide-react";
import { neighbourhoodGroups } from "../data/neighbourhoodGroups";
import { neighbourhoods } from "../data/neighbourhoods";
import { allFields, initialValues, rules, steps, toPayload, validateFields } from "../utils/validation";
import { API_BASE_URL, predictProperty } from "../services/predictionApi";
import Reveal, { SectionLabel } from "./Reveal";
import FormProgress from "./FormProgress";
import SearchableDropdown from "./SearchableDropdown";
import CoordinateSlider from "./CoordinateSlider";
import LocationMarker from "./LocationMarker";
import FloatingFormCard from "./FloatingFormCard";
import PropertyDetails from "./PropertyDetails";
import ListingStatistics from "./ListingStatistics";
import PredictionResult from "./PredictionResult";

const stepCopy = [
  { kicker: "Group A", title: "Location details", text: "Start with where the listing sits." },
  { kicker: "Group B", title: "Coordinates", text: "Place the listing on the map with two sliders." },
  { kicker: "Group C", title: "Property details", text: "The terms attached to a stay." },
  { kicker: "Group D", title: "Listing statistics", text: "How the listing has been performing." },
];

const loadingMessages = ["Reviewing property details.", "Processing listing information.", "Preparing your result."];
const MIN_LOADING_MS = 2100;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const summaryRows = [
  ["neighbourhood_group", "Group", (v) => v],
  ["neighbourhood", "Neighbourhood", (v) => v],
  ["latitude", "Latitude", (v) => v.toFixed(6)],
  ["longitude", "Longitude", (v) => v.toFixed(6)],
  ["price", "Price", (v) => `$${v}`],
  ["minimum_nights", "Min. nights", (v) => v],
  ["availability_365", "Availability", (v) => `${v} / 365`],
  ["number_of_reviews", "Reviews", (v) => v],
  ["reviews_per_month", "Reviews / month", (v) => v],
  ["calculated_host_listings_count", "Host listings", (v) => v],
];

function Summary({ values }) {
  const done = allFields.filter((f) => !rules[f](values[f])).length;
  return (
    <motion.aside initial={{ opacity: 0, y: 40, rotate: 2 }} whileInView={{ opacity: 1, y: 0, rotate: 1.5 }} viewport={{ once: true }} whileHover={{ rotate: 0, y: -6 }} transition={{ duration: 0.8 }} className="rounded-[28px] bg-forest p-6 text-ivory shadow-float lg:sticky lg:top-28">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl">Your listing</h3>
        <span className="rounded-full bg-sage px-3 py-1 text-xs font-semibold text-forest">{done}/10</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ivory/15">
        <motion.div className="h-full rounded-full bg-sage" animate={{ width: `${done * 10}%` }} transition={{ duration: 0.5 }} />
      </div>
      <dl className="mt-5 space-y-2.5 text-sm">
        {summaryRows.map(([key, label, fmt]) => {
          const ok = !rules[key](values[key]);
          return (
            <div key={key} className="flex items-center justify-between gap-3 border-b border-ivory/10 pb-2 last:border-0">
              <dt className="flex items-center gap-2 text-ivory/60">
                <span className={`flex h-4 w-4 items-center justify-center rounded-full ${ok ? "bg-sage text-forest" : "border border-ivory/25"}`}>{ok && <Check size={10} strokeWidth={3.5} />}</span>
                {label}
              </dt>
              <dd className="max-w-[55%] truncate text-right font-medium tabular-nums">{ok ? fmt(typeof values[key] === "string" && key !== "neighbourhood_group" && key !== "neighbourhood" ? Number(values[key]) : values[key]) : "—"}</dd>
            </div>
          );
        })}
      </dl>
    </motion.aside>
  );
}

const stepIcons = [MapPinned, Compass, Home, Sparkles];
function StepIcon({ step }) {
  const I = stepIcons[step];
  return <I size={26} />;
}

function LoadingCard({ index }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="relative overflow-hidden rounded-[32px] bg-white p-10 text-center shadow-lift sm:p-20" role="status" aria-live="polite">
      <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-mist" />
      <div aria-hidden="true" className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-sand" />
      <div className="relative">
        <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
          <span className="absolute inset-0 animate-ring rounded-full border-2 border-olive" />
          <span className="absolute inset-0 animate-ring rounded-full border-2 border-olive [animation-delay:0.7s]" />
          <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-forest text-ivory shadow-float">
            <Home size={36} />
          </span>
        </div>
        <div className="mt-8 h-9 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p key={index} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.35 }} className="font-display text-2xl text-forest">
              {loadingMessages[index]}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="mx-auto mt-6 flex w-28 justify-center gap-2">
          {loadingMessages.map((_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= index ? "bg-forest" : "bg-sand"}`} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ErrorCard({ error, onRetry, onEdit }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="rounded-[32px] border border-red-300/50 bg-white p-8 shadow-lift sm:p-12" role="alert">
      <div className="flex flex-col gap-6 sm:flex-row">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-100 text-red-700">
          <AlertTriangle size={26} />
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-3xl text-forest">We couldn't get a prediction.</h3>
          <p className="mt-3 leading-relaxed text-forest/75">{error.message}</p>
          {error.kind === "network" && <p className="mt-2 text-sm text-muted">Expected endpoint: POST {API_BASE_URL}/predict</p>}
          {error.details && (
            <pre className="scrollbar-soft mt-4 max-h-44 overflow-auto rounded-2xl bg-ivory p-4 text-xs text-forest/80">{error.details}</pre>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={onRetry} className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 font-semibold text-ivory transition-transform hover:-translate-y-1">
              <RotateCcw size={16} /> Try again
            </button>
            <button type="button" onClick={onEdit} className="rounded-full border-2 border-forest/20 px-6 py-3 font-semibold text-forest hover:bg-mist">
              Edit details
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PredictionForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [status, setStatus] = useState("idle"); // idle | loading | result | error
  const [msgIndex, setMsgIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState(null);
  const sectionRef = useRef(null);
  const abortRef = useRef(null);

  const completed = useMemo(() => steps.map((s) => s.fields.every((f) => !rules[f](values[f]))), [values]);

  const setField = useCallback((field, v) => {
    setValues((prev) => ({ ...prev, [field]: v }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const msg = rules[field](v);
      const next = { ...prev };
      if (msg) next[field] = msg;
      else delete next[field];
      return next;
    });
  }, []);

  useEffect(() => {
    if (status !== "loading") return;
    setMsgIndex(0);
    const t = setInterval(() => setMsgIndex((i) => Math.min(i + 1, loadingMessages.length - 1)), 750);
    return () => clearInterval(t);
  }, [status]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const scrollToCard = () => sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const goTo = (i) => {
    setDir(i > step ? 1 : -1);
    setStep(i);
  };

  const next = () => {
    const errs = validateFields(values, steps[step].fields);
    setErrors((p) => ({ ...p, ...errs }));
    if (Object.keys(errs).length === 0) goTo(step + 1);
  };

  const reset = () => {
    abortRef.current?.abort();
    setValues(initialValues);
    setErrors({});
    setResult(null);
    setApiError(null);
    setStatus("idle");
    setDir(-1);
    setStep(0);
  };

  const submit = async () => {
    const errs = validateFields(values);
    setErrors(errs);
    const bad = steps.findIndex((s) => s.fields.some((f) => errs[f]));
    if (bad !== -1) {
      goTo(bad);
      return;
    }
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setStatus("loading");
    setApiError(null);
    scrollToCard();
    const started = Date.now();
    try {
      const res = await predictProperty(toPayload(values), { signal: controller.signal });
      await sleep(Math.max(0, MIN_LOADING_MS - (Date.now() - started))); // let the loading messages play out
      if (controller.signal.aborted) return;
      setResult(res);
      setStatus("result");
      scrollToCard();
    } catch (e) {
      if (e?.name === "AbortError") return;
      setApiError({ kind: e.kind || "network", message: e.message || "Something went wrong.", details: e.details });
      setStatus("error");
    }
  };

  const backToForm = () => {
    setStatus("idle");
    setDir(-1);
    setStep(steps.length - 1);
    scrollToCard();
  };

  const isLast = step === steps.length - 1;

  return (
    <section id="predict" data-nav="predict" className="relative py-24 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-20 -z-0 mx-auto h-[70%] max-w-[1400px] rounded-[60px] bg-mist/60" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-[55%_45%_60%_40%/45%_55%_45%_55%] bg-sage/40" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-12 max-w-3xl">
          <SectionLabel>Prediction</SectionLabel>
          <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl md:text-7xl">
            Let's discover your property's <em className="italic text-olive">type.</em>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-forest/70">Tell us a little about your listing. We'll use its characteristics to predict its accommodation category.</p>
        </Reveal>

        <div ref={sectionRef} className="scroll-mt-24">
          <AnimatePresence mode="wait">
            {status === "loading" && <LoadingCard key="loading" index={msgIndex} />}
            {status === "error" && apiError && <ErrorCard key="error" error={apiError} onRetry={submit} onEdit={backToForm} />}
            {status === "result" && result && (
              <PredictionResult
                key="result"
                result={result}
                onAnother={() => {
                  reset();
                }}
                onEdit={backToForm}
              />
            )}
            {status === "idle" && (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-8">
                  <div className="rounded-[30px] bg-white/70 p-5 shadow-soft backdrop-blur sm:p-8">
                    <FormProgress steps={steps} current={step} completed={completed} onSelect={goTo} />

                    <div className="mt-10 min-h-[430px]">
                      <div className="mb-7 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-olive">
                            {stepCopy[step].kicker} · Step {step + 1} of {steps.length}
                          </p>
                          <h3 className="mt-1 font-display text-3xl text-forest sm:text-4xl">{stepCopy[step].title}</h3>
                          <p className="mt-1 text-forest/60">{stepCopy[step].text}</p>
                        </div>
                        <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mist text-olive sm:flex">
                          <StepIcon step={step} />
                        </span>
                      </div>

                      <AnimatePresence mode="wait" initial={false} custom={dir}>
                        <motion.div
                          key={step}
                          custom={dir}
                          initial={{ opacity: 0, x: 40 * dir }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -40 * dir }}
                          transition={{ duration: 0.3 }}
                        >
                          {step === 0 && (
                            <div className="grid gap-6 md:grid-cols-5">
                              <FloatingFormCard rotate={-0.8} className="md:col-span-2" tone="sand">
                                <SearchableDropdown
                                  label="Neighbourhood group"
                                  icon={Globe2}
                                  helper="The broader area of the listing."
                                  options={neighbourhoodGroups}
                                  value={values.neighbourhood_group}
                                  onChange={(v) => setField("neighbourhood_group", v)}
                                  placeholder="Select a group"
                                  error={errors.neighbourhood_group}
                                />
                              </FloatingFormCard>
                              <FloatingFormCard rotate={0.7} delay={0.1} className="md:col-span-3 md:translate-y-5">
                                <SearchableDropdown
                                  label="Neighbourhood"
                                  icon={Navigation}
                                  helper="Search from all available neighbourhoods."
                                  options={neighbourhoods}
                                  value={values.neighbourhood}
                                  onChange={(v) => setField("neighbourhood", v)}
                                  placeholder="Search & select a neighbourhood"
                                  searchPlaceholder="Search neighbourhoods…"
                                  emptyText="No neighbourhood found"
                                  searchable
                                  clearable
                                  error={errors.neighbourhood}
                                />
                              </FloatingFormCard>
                            </div>
                          )}

                          {step === 1 && (
                            <div className="grid gap-6 md:grid-cols-2">
                              <FloatingFormCard rotate={-0.7}>
                                <CoordinateSlider label="Latitude" icon={Compass} min={-90} max={90} value={values.latitude} onChange={(v) => setField("latitude", v)} unitPositive="N" unitNegative="S" helper="How far north or south." error={errors.latitude} />
                              </FloatingFormCard>
                              <FloatingFormCard rotate={0.8} delay={0.1} tone="mist">
                                <CoordinateSlider label="Longitude" icon={Navigation} min={-180} max={180} value={values.longitude} onChange={(v) => setField("longitude", v)} unitPositive="E" unitNegative="W" helper="How far east or west." error={errors.longitude} />
                              </FloatingFormCard>
                              <FloatingFormCard rotate={0} delay={0.2} className="md:col-span-2" tone="sand">
                                <LocationMarker latitude={values.latitude} longitude={values.longitude} />
                                <p className="mt-3 text-xs text-muted">A schematic preview of the sliders' range — not a real map. Both sliders must be moved before you can continue.</p>
                              </FloatingFormCard>
                            </div>
                          )}

                          {step === 2 && <PropertyDetails values={values} errors={errors} onChange={setField} />}
                          {step === 3 && <ListingStatistics values={values} errors={errors} onChange={setField} />}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {Object.keys(errors).length > 0 && (
                      <p role="alert" className="mt-4 flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800">
                        <AlertTriangle size={16} /> Please complete the highlighted fields before continuing.
                      </p>
                    )}

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-forest/10 pt-6">
                      <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-muted transition-colors hover:bg-sand hover:text-forest">
                        <RotateCcw size={16} /> Reset form
                      </button>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => goTo(step - 1)}
                          disabled={step === 0}
                          className="inline-flex items-center gap-2 rounded-full border-2 border-forest/15 px-6 py-3 font-semibold text-forest transition-all hover:bg-mist disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
                        >
                          <ArrowLeft size={18} /> Back
                        </button>
                        {isLast ? (
                          <button type="button" onClick={submit} className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-forest px-7 py-3.5 font-semibold text-ivory shadow-float transition-transform hover:-translate-y-1">
                            <span className="absolute inset-0 -translate-x-full bg-olive transition-transform duration-500 group-hover:translate-x-0" />
                            <Sparkles size={18} className="relative" />
                            <span className="relative">Discover My Property Type</span>
                          </button>
                        ) : (
                          <button type="button" onClick={next} className="group inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 font-semibold text-ivory shadow-float transition-transform hover:-translate-y-1">
                            Continue <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <Summary values={values} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
