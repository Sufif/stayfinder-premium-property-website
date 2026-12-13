import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Search, X } from "lucide-react";

/**
 * Accessible combobox-style dropdown.
 * - `searchable` adds an internal, case-insensitive search field.
 * - Keyboard: ↑ ↓ Home End Enter Esc.
 */
export default function SearchableDropdown({
  label,
  helper,
  icon: Icon,
  options,
  value,
  onChange,
  placeholder = "Select…",
  searchable = false,
  clearable = false,
  emptyText = "No results found",
  searchPlaceholder = "Search…",
  error,
}) {
  const id = useId();
  const root = useRef(null);
  const searchRef = useRef(null);
  const listRef = useRef(null);
  const panelRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? options.filter((o) => o.toLowerCase().includes(q)) : options;
  }, [options, query]);

  const openPanel = () => {
    setQuery("");
    const idx = options.indexOf(value);
    setActive(idx >= 0 ? idx : 0);
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    setQuery("");
  };

  // focus management
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => (searchable ? searchRef.current?.focus() : panelRef.current?.focus()), 30);
    return () => clearTimeout(t);
  }, [open, searchable]);

  // close on outside press
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (root.current && !root.current.contains(e.target)) close();
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [open]);

  // keep active option in view
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, filtered]);

  const select = (opt) => {
    onChange(opt);
    close();
    root.current?.querySelector("button[data-trigger]")?.focus();
  };

  const onKeyDown = (e) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        openPanel();
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((a) => Math.min(a + 1, filtered.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
        break;
      case "Home":
        if (!searchable) {
          e.preventDefault();
          setActive(0);
        }
        break;
      case "End":
        if (!searchable) {
          e.preventDefault();
          setActive(filtered.length - 1);
        }
        break;
      case "Enter":
        e.preventDefault();
        if (filtered[active]) select(filtered[active]);
        break;
      case "Escape":
        e.preventDefault();
        close();
        root.current?.querySelector("button[data-trigger]")?.focus();
        break;
      case "Tab":
        close();
        break;
      default:
    }
  };

  const listId = `${id}-list`;

  return (
    <div ref={root} onKeyDown={onKeyDown} className="relative">
      <label id={`${id}-label`} className="mb-1 flex items-center gap-2 text-sm font-semibold text-forest">
        {Icon && <Icon size={16} className="text-olive" />}
        {label}
      </label>
      {helper && <p className="mb-3 text-[13px] leading-snug text-forest/60">{helper}</p>}

      <div className="relative">
        <button
          type="button"
          data-trigger
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={`${id}-label`}
          aria-invalid={!!error}
          onClick={() => (open ? close() : openPanel())}
          className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-[18px] border bg-ivory/70 px-4 py-3 text-left transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-sage/50 ${
            error ? "border-red-400/70" : open ? "border-forest bg-white shadow-soft" : "border-forest/10 hover:border-olive/50 hover:bg-white"
          }`}
        >
          <span className={`truncate ${value ? "font-medium text-forest" : "text-muted"}`}>{value || placeholder}</span>
          <ChevronDown size={18} className={`shrink-0 text-olive transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>

        {clearable && value && (
          <button
            type="button"
            aria-label={`Clear ${label}`}
            onClick={() => onChange("")}
            className="absolute right-11 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-sand hover:text-forest"
          >
            <X size={15} />
          </button>
        )}

        <AnimatePresence>
          {open && (
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-[20px] border border-forest/10 bg-white shadow-lift focus:outline-none"
            >
              {searchable && (
                <div className="flex items-center gap-2 border-b border-forest/10 px-4 py-3">
                  <Search size={17} className="shrink-0 text-olive" />
                  <input
                    ref={searchRef}
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setActive(0);
                    }}
                    placeholder={searchPlaceholder}
                    aria-label={`Search ${label}`}
                    aria-controls={listId}
                    aria-activedescendant={filtered[active] ? `${id}-opt-${active}` : undefined}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    className="w-full bg-transparent text-base text-forest placeholder:text-muted focus:outline-none"
                  />
                  {query && (
                    <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); setActive(0); searchRef.current?.focus(); }} className="rounded-full p-1 text-muted hover:bg-sand">
                      <X size={14} />
                    </button>
                  )}
                </div>
              )}
              <ul ref={listRef} id={listId} role="listbox" aria-labelledby={`${id}-label`} className="scrollbar-soft max-h-64 overflow-y-auto overscroll-contain p-2">
                {filtered.length === 0 ? (
                  <li className="px-4 py-6 text-center text-sm text-muted">{emptyText}</li>
                ) : (
                  filtered.map((opt, i) => {
                    const selected = opt === value;
                    return (
                      <li
                        key={opt}
                        id={`${id}-opt-${i}`}
                        data-index={i}
                        role="option"
                        aria-selected={selected}
                        onMouseEnter={() => setActive(i)}
                        onClick={() => select(opt)}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${
                          i === active ? "bg-mist text-forest" : "text-forest/80"
                        } ${selected ? "font-semibold" : ""}`}
                      >
                        <span>{opt}</span>
                        {selected && <Check size={16} className="shrink-0 text-olive" />}
                      </li>
                    );
                  })
                )}
              </ul>
              {searchable && (
                <div className="border-t border-forest/5 bg-ivory/60 px-4 py-2 text-xs text-muted">
                  {filtered.length} of {options.length} shown
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {error && <p role="alert" className="mt-2 text-sm text-red-700/90">{error}</p>}
    </div>
  );
}
