"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom Styled Dropdown for Thisiskkc (Replaces ugly native OS <select> popups).
 */
export default function KkcSelect({ value, onChange, options, name, ariaLabel }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  const normalized = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );
  const selected = normalized.find((o) => o.value === value) || normalized[0];

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div ref={wrapRef} className="relative w-full">
      {name && <input type="hidden" name={name} value={selected?.value || ""} />}
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border text-left text-base md:text-sm font-semibold text-kkc-navy dark:text-white transition cursor-pointer ${
          open
            ? "border-kkc-orange ring-2 ring-kkc-orange/20"
            : "border-slate-200 dark:border-slate-700 hover:border-kkc-navy/40"
        }`}
      >
        <span className="truncate">{selected?.label}</span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className={`w-4 h-4 shrink-0 text-kkc-orange transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          <path
            d="M5 7.5 10 12.5 15 7.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div className="animate-page-in absolute left-0 right-0 mt-1.5 z-[90] rounded-2xl bg-white dark:bg-kkc-card-dark border border-slate-200/90 dark:border-slate-700 shadow-[0_14px_34px_rgba(18,49,91,0.16)] p-1.5 max-h-56 overflow-y-auto">
          {normalized.map((opt) => {
            const active = opt.value === selected?.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-left transition cursor-pointer ${
                  active
                    ? "bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange"
                    : "text-kkc-navy dark:text-slate-200 hover:bg-kkc-ice dark:hover:bg-slate-800"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {active && <span className="text-kkc-orange font-bold text-xs">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
