"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { KKC_STAYS } from "../data/kkcData";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";
import Reveal from "./Reveal";
import AdBannerSlot from "./AdBannerSlot";

const ZONES = ["all", "ในเมือง / เซ็นทรัล", "ใกล้ มข. / กังสดาล", "ใกล้สนามบิน KKC", "ริมบึงแก่นนคร"];

export default function StaysClient({ initialQuery = "" }) {
  const { t } = useApp();
  const [query, setQuery] = useState(initialQuery);
  const [zone, setZone] = useState("all");
  const [budget, setBudget] = useState("all");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KKC_STAYS.filter((s) => {
      const matchZone = zone === "all" || s.zone === zone;
      const matchBudget = budget === "all" || s.budget === budget;
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q) ||
        s.zone.toLowerCase().includes(q);
      return matchZone && matchBudget && matchQ;
    });
  }, [query, zone, budget]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-5 md:py-8 space-y-5">
      {/* Compact Visual Filter Header */}
      <div className="bg-white dark:bg-kkc-card-dark rounded-3xl p-4 md:p-5 shadow-sm border border-slate-200/70 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-kkc-ice dark:bg-slate-800 grid place-items-center shrink-0">
              <KkcIcon name="bed" className="w-6 h-6" />
            </span>
            <h1 className="text-xl md:text-2xl font-bold text-kkc-navy dark:text-white">{t("staysTitle")}</h1>
          </div>
          <span className="text-xs font-bold text-kkc-orange">{filtered.length}</span>
        </div>

        <div className="flex items-center gap-2.5 bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 rounded-full px-4 py-2">
          <KkcIcon name="search" className="w-4 h-4" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full bg-transparent outline-none text-base md:text-sm"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {ZONES.map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZone(z)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold active:scale-95 transition cursor-pointer ${
                zone === z
                  ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                  : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-300"
              }`}
            >
              {z === "all" ? t("allZones") : z}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <KkcIcon name="wallet" className="w-4 h-4 shrink-0 mr-0.5" />
          {[
            { id: "all", label: "ทุกราคา" },
            { id: "budget", label: "≤ ฿900" },
            { id: "mid", label: "฿901–1,800" },
            { id: "luxury", label: "฿1,801+" }
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBudget(b.id)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold active:scale-95 transition cursor-pointer ${
                budget === b.id
                  ? "bg-kkc-orange text-white"
                  : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-300"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sponsored Ad Banner Slot */}
      <AdBannerSlot placement="stays-top" sizeLabel="728×90 / Hotel & Brand Ad" />

      {/* Photo-First Hotel Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((stay, idx) => (
          <Reveal key={stay.id} delay={idx * 50}>
            <Link
              href={`/stays/${stay.id}`}
              className="h-full group rounded-3xl overflow-hidden bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-kkc-orange transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                <img
                  src={stay.image}
                  alt={stay.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-kkc-navy/85 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-kkc-orange text-white text-[11px] font-bold">
                  {stay.zone}
                </span>
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-kkc-navy/85 text-white text-xs font-bold">
                  <KkcIcon name="star" className="w-3.5 h-3.5" /> {stay.rating}
                </span>
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-kkc-navy/85 backdrop-blur-xs text-white text-[10px] font-bold">
                  Agoda • Trip.com • +2
                </div>
                <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-white/95 text-kkc-navy font-display font-extrabold text-sm shadow-sm">
                  ฿{stay.price.toLocaleString()}
                  <span className="text-[10px] font-normal text-slate-500">/คืน</span>
                </div>
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="font-bold text-base text-kkc-navy dark:text-white truncate">{stay.name}</h2>
                  <div className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <KkcIcon name="map-pin" className="w-3.5 h-3.5" />
                    <span className="truncate">{stay.location}</span>
                  </div>
                </div>
                <span className="w-9 h-9 rounded-full bg-kkc-ice dark:bg-slate-800 grid place-items-center text-kkc-orange font-bold shrink-0">
                  →
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
