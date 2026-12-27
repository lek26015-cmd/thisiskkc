"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";
import Reveal from "./Reveal";

export default function JobsClient({ initialQuery = "" }) {
  const { jobs, setApplyJob, setPostJobOpen } = useApp();
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = jobs.filter((j) => {
      const matchType = type === "all" || j.type === type;
      const matchQ =
        !q ||
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.zone.toLowerCase().includes(q);
      return matchType && matchQ;
    });
    if (sort === "salary") return [...list].sort((a, b) => b.salaryMin - a.salaryMin);
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [jobs, query, type, sort]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10 space-y-6">
      <div className="bg-white dark:bg-kkc-card-dark rounded-3xl p-5 md:p-7 shadow-sm border border-slate-200/70 dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <KkcIcon name="briefcase" className="w-6 h-6" />
              <span className="font-display text-xs font-extrabold tracking-widest text-kkc-orange">
                KKC JOBS 2.0
              </span>
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-kkc-navy dark:text-white">
              หางานขอนแก่น สมัครใน 1 คลิก
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              ซ่อนงานหมดอายุอัตโนมัติ 100% แสดงเงินเดือนและโซนขอนแก่นชัดเจน
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPostJobOpen(true)}
            className="w-full md:w-auto px-5 py-3 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-sm font-semibold shadow-md shadow-kkc-orange/25 cursor-pointer shrink-0"
          >
            + ลงประกาศงานฟรี (ขึ้นเว็บทันที)
          </button>
        </div>

        <div className="mt-5 flex items-center gap-2.5 bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-2.5">
          <KkcIcon name="search" className="w-4 h-4" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาตำแหน่งงาน บริษัท หรือโซน เช่น กังสดาล, Barista..."
            className="w-full bg-transparent outline-none text-base md:text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {["all", "งานประจำ", "พาร์ทไทม์", "งาน มข. / ราชการ", "ฝึกงาน"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`shrink-0 min-h-[36px] px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold transition cursor-pointer ${
                  type === t
                    ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                    : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-300"
                }`}
              >
                {t === "all" ? "ทุกประเภทงาน" : t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSort("featured")}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                sort === "featured"
                  ? "bg-kkc-orange text-white"
                  : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-300"
              }`}
            >
              <KkcIcon name="star" className="w-3.5 h-3.5" /> แนะนำ
            </button>
            <button
              type="button"
              onClick={() => setSort("salary")}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                sort === "salary"
                  ? "bg-kkc-orange text-white"
                  : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-300"
              }`}
            >
              <KkcIcon name="wallet" className="w-3.5 h-3.5" /> เงินเดือนสูงสุด
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((j, idx) => (
          <Reveal key={j.id} delay={idx * 55}>
          <article
            className={`h-full p-5 rounded-3xl border flex flex-col gap-3 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${
              j.featured
                ? "bg-gradient-to-b from-kkc-orange-soft/70 to-white dark:from-kkc-orange/15 dark:to-kkc-card-dark border-kkc-orange"
                : "bg-white dark:bg-kkc-card-dark border-slate-200/80 dark:border-slate-800"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-blue-100/80 dark:bg-blue-500/20 flex flex-col items-center justify-center shrink-0">
                  <strong className="font-display text-base font-extrabold text-kkc-navy dark:text-blue-200 leading-none">
                    {j.day}
                  </strong>
                  <span className="text-[10px] font-bold text-kkc-blue dark:text-blue-300">{j.month}</span>
                </div>
                <div>
                  <Link href={`/jobs/${j.id}`} className="font-bold text-base text-kkc-navy dark:text-white leading-snug hover:text-kkc-orange transition">
                    {j.title}
                  </Link>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {j.company}{" "}
                    {j.verified && <span className="text-kkc-blue dark:text-blue-400 font-bold">✓</span>}
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                  j.featured
                    ? "bg-kkc-orange text-white"
                    : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-300"
                }`}
              >
                {j.featured ? "ปักหมุด" : j.type}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-kkc-ice dark:bg-slate-800 text-xs">
                <KkcIcon name="map-pin" className="w-3.5 h-3.5" /> {j.zone}
              </span>
              {(j.tags || []).map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-full bg-kkc-ice dark:bg-slate-800 text-xs">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <strong className="text-sm md:text-base text-kkc-blue dark:text-blue-400">{j.salaryText}</strong>
              <button
                type="button"
                onClick={() => setApplyJob(j)}
                className="px-5 py-2 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs md:text-sm font-semibold shadow-sm cursor-pointer"
              >
                สมัครเลย
              </button>
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
