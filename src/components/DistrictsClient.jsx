"use client";

import { useState } from "react";
import Link from "next/link";
import { KKC_DISTRICTS } from "../data/districtData";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";
import Reveal from "./Reveal";
import CarRentalAdBanner from "./CarRentalAdBanner";

export default function DistrictsClient() {
  const { lang, showToast } = useApp();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  const filtered = KKC_DISTRICTS.filter((d) => {
    const matchesFilter =
      filter === "all"
        ? true
        : filter === "under-1h" || filter === "1-2h"
        ? d.range === filter
        : d.vibe === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.enName.toLowerCase().includes(q) ||
      d.vibe.toLowerCase().includes(q) ||
      d.spots.some((s) => s.toLowerCase().includes(q));
    return matchesFilter && matchesQuery;
  });

  const toggleDistrict = (district) => {
    const exists = selectedIds.includes(district.id);
    if (exists) {
      setSelectedIds((prev) => prev.filter((id) => id !== district.id));
    } else {
      setSelectedIds((prev) => [...prev, district.id]);
      showToast(`เพิ่ม ${district.name} เข้าแพลนเที่ยวแล้ว`);
    }
  };

  const selectedDistricts = selectedIds
    .map((id) => KKC_DISTRICTS.find((d) => d.id === id))
    .filter(Boolean);

  const title =
    lang === "en"
      ? "20 Districts of Khon Kaen"
      : lang === "zh"
      ? "孔敬20县深度游与行程规划"
      : "เที่ยวขอนแก่นครบ 20 อำเภอ";

  return (
    <div className={`max-w-6xl mx-auto px-4 py-5 md:py-8 space-y-5 ${selectedIds.length > 0 ? "pb-28" : ""}`}>
      {/* Compact Visual Header */}
      <div className="relative h-44 md:h-52 rounded-3xl overflow-hidden shadow-md flex flex-col justify-end p-5 text-white">
        <img
          src="/assets/zone-lake.jpg"
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-kkc-navy/92 via-kkc-navy/65 to-transparent" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full bg-kkc-orange text-[11px] font-bold mb-1.5">
              20 DISTRICTS • MIX & MATCH TRIP
            </span>
            <h1 className="text-2xl md:text-4xl font-bold leading-tight">{title}</h1>
            <p className="text-xs md:text-sm text-blue-100/90 mt-1">
              แตะเลือกหลายอำเภอพร้อมกันเพื่อรวมเป็นแพลนเที่ยวเดียวได้เลย
            </p>
          </div>
          <Link
            href="/trip"
            className="self-start md:self-auto shrink-0 px-4 py-2 rounded-full bg-white/95 text-kkc-navy hover:bg-kkc-orange hover:text-white text-xs font-bold shadow-md transition"
          >
            ไปหน้าวางแผนทริป →
          </Link>
        </div>
      </div>

      {/* Search + Filter Pills */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <KkcIcon name="search" className="w-4 h-4 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาอำเภอหรือจุดเที่ยว เช่น ภูผาม่าน, สวนสัตว์, น้ำพอง, ชุมแพ..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs font-bold text-slate-400 hover:text-kkc-orange cursor-pointer"
            >
              ล้าง
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: "all", label: `ทั้งหมด (${KKC_DISTRICTS.length} อำเภอ)` },
            { id: "under-1h", label: "ไม่เกิน 1 ชม." },
            { id: "1-2h", label: "1–2 ชม." },
            { id: "ภูเขา & ธรรมชาติ", label: "ภูเขา & ธรรมชาติ" },
            { id: "ไหว้พระ & วัฒนธรรม", label: "ไหว้พระ & วัฒนธรรม" },
            { id: "ครอบครัว & อาหาร", label: "ครอบครัว & อาหาร" },
            { id: "คาเฟ่ & แลนด์มาร์ก", label: "คาเฟ่ & แลนด์มาร์ก" }
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold active:scale-95 transition cursor-pointer ${
                filter === f.id
                  ? "bg-kkc-navy text-white dark:bg-kkc-orange shadow-xs"
                  : "bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 text-kkc-navy dark:text-slate-300"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sponsored Car Rental Ad Banner */}
      <CarRentalAdBanner placement="districts" />

      {/* Visual-First Photo Cards (All 20 Districts) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((d, idx) => {
          const isSelected = selectedIds.includes(d.id);
          return (
            <Reveal key={d.id} delay={Math.min(idx * 30, 240)}>
              <article
                className={`h-full group rounded-[28px] overflow-hidden bg-white dark:bg-kkc-card-dark border transition-all duration-300 flex flex-col ${
                  isSelected
                    ? "border-kkc-orange ring-2 ring-kkc-orange/30 shadow-lg"
                    : "border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1"
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/90 via-kkc-navy/20 to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-kkc-navy/85 text-white text-[11px] font-bold">
                    <KkcIcon name="car" className="w-3.5 h-3.5 text-white" /> {d.driveTime}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-kkc-orange text-white text-[10px] font-bold">
                    {d.vibe}
                  </span>
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                    <h2 className="text-xl font-bold leading-tight">{d.name}</h2>
                    <span className="text-[11px] text-blue-200">{d.enName}</span>
                  </div>
                </div>

                <div className="p-4 flex flex-col flex-1 gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {d.spots.map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-kkc-ice dark:bg-slate-800 text-xs font-semibold text-kkc-navy dark:text-slate-200"
                      >
                        <KkcIcon name="map-pin" className="w-3 h-3 shrink-0" /> {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-2 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleDistrict(d)}
                      className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition active:scale-95 cursor-pointer ${
                        isSelected
                          ? "bg-kkc-navy text-white dark:bg-white dark:text-kkc-navy"
                          : "bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange hover:bg-kkc-orange hover:text-white"
                      }`}
                    >
                      {isSelected ? "✓ อยู่ในแพลนแล้ว" : "+ เพิ่มเข้าแพลนเที่ยว"}
                    </button>
                    <a
                      href={d.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-kkc-navy hover:text-white text-kkc-navy dark:text-slate-200 text-xs font-bold transition shrink-0"
                    >
                      แผนที่ ↗
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Floating Multi-District Trip Builder Bar (Positioned cleanly ABOVE mobile dock) */}
      {selectedDistricts.length > 0 && (
        <div className="fixed left-3 right-3 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl bottom-[96px] md:bottom-6 z-40 animate-sheet-up">
          <div className="rounded-3xl bg-kkc-navy dark:bg-kkc-card-dark text-white border border-white/15 shadow-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2 py-0.5 rounded-full bg-kkc-orange text-[10px] font-bold">
                  เลือกแล้ว {selectedDistricts.length} อำเภอ
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="text-[11px] text-blue-200 hover:text-white underline cursor-pointer"
                >
                  ล้างทั้งหมด
                </button>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {selectedDistricts.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => toggleDistrict(d)}
                    className="shrink-0 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[11px] font-semibold cursor-pointer"
                  >
                    {d.name} ✕
                  </button>
                ))}
              </div>
            </div>

            <Link
              href={`/trip?districts=${selectedIds.join(",")}`}
              className="shrink-0 text-center px-5 py-2.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs font-bold shadow-md active:scale-95 transition"
            >
              วางแผนเที่ยวรวม ({selectedDistricts.length}) →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
