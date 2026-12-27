"use client";

import { useState } from "react";
import { EVENTS_LIST } from "../data/kkcData";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";

export default function EventsClient() {
  const { savedEvents, toggleSaveEvent } = useApp();
  const [cat, setCat] = useState("all");
  const filtered = cat === "all" ? EVENTS_LIST : EVENTS_LIST.filter((e) => e.category === cat);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10 space-y-6">
      <div className="bg-white dark:bg-kkc-card-dark rounded-3xl p-5 md:p-7 shadow-sm border border-slate-200/70 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-1.5">
          <KkcIcon name="calendar" className="w-6 h-6" />
          <span className="font-display text-xs font-extrabold tracking-widest text-kkc-orange">KKC EVENTS</span>
        </div>
        <h1 className="text-2xl md:text-4xl font-bold text-kkc-navy dark:text-white">
          ปฏิทินอีเวนต์ขอนแก่นห้ามพลาด
        </h1>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-4">
          {["all", "ดนตรี & ตลาด", "มข. & แคมปัส"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`shrink-0 min-h-[38px] px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold transition cursor-pointer ${
                cat === c
                  ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                  : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-300"
              }`}
            >
              {c === "all" ? "ทุกอีเวนต์" : c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((ev) => {
          const isSaved = savedEvents.has(ev.id);
          return (
            <article
              key={ev.id}
              className="rounded-3xl overflow-hidden bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 w-12 h-12 rounded-xl bg-kkc-orange text-white flex flex-col items-center justify-center shadow-md">
                  <strong className="font-display text-lg font-extrabold leading-none">{ev.day}</strong>
                  <span className="text-[10px] font-bold">{ev.month}</span>
                </div>
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-kkc-navy/85 text-white text-xs font-semibold">
                  {ev.price}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1 gap-2">
                <h2 className="font-bold text-lg text-kkc-navy dark:text-white leading-snug">{ev.title}</h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <KkcIcon name="map-pin" className="w-3.5 h-3.5" /> {ev.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <KkcIcon name="clock" className="w-3.5 h-3.5" /> {ev.time}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{ev.desc}</p>
                <div className="mt-auto pt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => toggleSaveEvent(ev.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                      isSaved
                        ? "bg-kkc-orange text-white border-kkc-orange"
                        : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-200 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {isSaved ? "✓ บันทึกไว้แล้ว" : "+ บันทึกอีเวนต์"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
