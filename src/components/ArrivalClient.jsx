"use client";

import { useState } from "react";
import Link from "next/link";
import { KKC_STAYS } from "../data/kkcData";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";
import Reveal from "./Reveal";
import CarRentalAdBanner from "./CarRentalAdBanner";

const HUBS = [
  {
    id: "bks3",
    label: "บขส. 3",
    sub: "นอกเมือง",
    icon: "bus",
    stats: [
      { icon: "bus", value: "฿15–20", label: "ซิตี้บัสแอร์" },
      { icon: "car", value: "฿100–150", label: "Grab เข้าเมือง" },
      { icon: "clock", value: "15 นาที", label: "ถึงเซ็นทรัล" }
    ],
    stayZones: ["ในเมือง / เซ็นทรัล", "ริมบึงแก่นนคร"]
  },
  {
    id: "airport",
    label: "สนามบิน KKC",
    sub: "ใกล้เมือง",
    icon: "plane",
    stats: [
      { icon: "clock", value: "10 นาที", label: "ถึง มข." },
      { icon: "car", value: "฿790/วัน", label: "รถเช่าสนามบิน" },
      { icon: "bus", value: "฿120–180", label: "Grab เข้าเมือง" }
    ],
    stayZones: ["ใกล้สนามบิน KKC", "ใกล้ มข. / กังสดาล"]
  },
  {
    id: "train",
    label: "สถานีรถไฟ",
    sub: "กลางเมือง",
    icon: "map-pin",
    stats: [
      { icon: "clock", value: "5 นาที", label: "ถึงเซ็นทรัล" },
      { icon: "bus", value: "฿10", label: "สองแถวสาย 8" },
      { icon: "car", value: "฿70–120", label: "Grab ไป มข." }
    ],
    stayZones: ["ในเมือง / เซ็นทรัล", "ริมบึงแก่นนคร"]
  }
];

export default function ArrivalClient() {
  const { t } = useApp();
  const [activeHubId, setActiveHubId] = useState("bks3");
  const hub = HUBS.find((h) => h.id === activeHubId) || HUBS[0];
  const recommendedStays = KKC_STAYS.filter((s) => hub.stayZones.includes(s.zone)).slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 py-5 md:py-8 space-y-5">
      {/* Compact Visual Header */}
      <div className="relative h-40 md:h-48 rounded-3xl overflow-hidden shadow-md flex flex-col justify-end p-5 text-white">
        <img
          src="/assets/hero-khonkaen.jpg"
          alt="การเดินทางเข้าเมืองขอนแก่น"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-kkc-navy/92 via-kkc-navy/70 to-kkc-navy/30" />
        <div className="relative z-10">
          <span className="inline-block px-3 py-0.5 rounded-full bg-kkc-orange text-[11px] font-bold mb-1.5">
            KKC TRANSPORT
          </span>
          <h1 className="text-2xl md:text-4xl font-bold">{t("transportTitle")}</h1>
        </div>
      </div>

      {/* 3 Big Visual Hub Icon Selector */}
      <div className="grid grid-cols-3 gap-2.5">
        {HUBS.map((h) => {
          const active = activeHubId === h.id;
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => setActiveHubId(h.id)}
              className={`flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl border-2 active:scale-95 transition cursor-pointer ${
                active
                  ? "bg-kkc-navy text-white border-kkc-orange shadow-md"
                  : "bg-white dark:bg-kkc-card-dark border-slate-200/80 dark:border-slate-800 text-kkc-navy dark:text-slate-200"
              }`}
            >
              <KkcIcon name={h.icon} className={`w-8 h-8 ${active ? "text-white" : ""}`} />
              <strong className="text-xs md:text-sm leading-none">{h.label}</strong>
              <span className={`text-[10px] ${active ? "text-blue-200" : "text-slate-400"}`}>{h.sub}</span>
            </button>
          );
        })}
      </div>

      {/* Big Visual Icon Stat Tiles (Instant Scan, Zero Paragraphs) */}
      <div className="grid grid-cols-3 gap-3">
        {hub.stats.map((st, idx) => (
          <Reveal key={`${hub.id}-${idx}`} delay={idx * 50}>
            <div className="bg-white dark:bg-kkc-card-dark rounded-3xl p-4 md:p-5 text-center border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col items-center gap-1.5">
              <span className="w-11 h-11 rounded-2xl bg-kkc-ice dark:bg-slate-800 grid place-items-center">
                <KkcIcon name={st.icon} className="w-6 h-6" />
              </span>
              <strong className="font-display text-base md:text-xl font-extrabold text-kkc-orange">
                {st.value}
              </strong>
              <span className="text-[11px] md:text-xs font-semibold text-slate-600 dark:text-slate-300">
                {st.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Sponsored Car Rental Ad Banner */}
      <CarRentalAdBanner placement="kkc-airport" />

      {/* Recommended Stays — Visual Photo Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <KkcIcon name="bed" className="w-5 h-5" />
            <h2 className="text-base md:text-lg font-bold">ที่พักใกล้ง่ายจาก{hub.label}</h2>
          </div>
          <Link href="/stays" className="text-xs font-semibold text-kkc-blue dark:text-blue-400 hover:underline">
            ทั้งหมด →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {recommendedStays.map((stay) => (
            <Link
              key={stay.id}
              href={`/stays/${stay.id}`}
              className="group relative aspect-[16/10] rounded-3xl overflow-hidden shadow-sm border border-slate-200/80 dark:border-slate-800"
            >
              <img
                src={stay.image}
                alt={stay.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/95 via-kkc-navy/30 to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                <div className="min-w-0">
                  <h3 className="font-bold text-sm truncate">{stay.name}</h3>
                  <span className="text-[11px] text-blue-200">{stay.zone}</span>
                </div>
                <strong className="shrink-0 px-2.5 py-1 rounded-full bg-kkc-orange text-white font-display text-xs">
                  ฿{stay.price.toLocaleString()}
                </strong>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
