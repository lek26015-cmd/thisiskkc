"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { KKC_STAYS } from "../data/kkcData";
import { INITIAL_CAFES } from "../data/cafeData";
import { KKC_DISTRICTS } from "../data/districtData";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";
import KkcSelect from "./KkcSelect";
import CarRentalAdBanner from "./CarRentalAdBanner";

const ARRIVAL_STEPS = {
  bks3: {
    label: "บขส. 3",
    icon: "bus",
    time: "เริ่ม • บขส. 3",
    place: "ต่อซิตี้บัส (฿20) หรือรับรถเช่า/Grab",
    zone: "15 นาทีเข้าเมือง",
    tip: "ซิตี้บัสแอร์ ฿20 หรือ Grab ฿100–150 เข้าตัวเมือง หรือเช่ารถขับเที่ยวต่างอำเภอได้ทันที",
    image: "/assets/hero-khonkaen.jpg"
  },
  airport: {
    label: "สนามบิน KKC",
    icon: "plane",
    time: "เริ่ม • สนามบิน KKC",
    place: "รับรถเช่าที่สนามบิน ขับเที่ยวได้ทุกอำเภอ",
    zone: "10 นาทีเข้าเมือง",
    tip: "รถเช่าที่สนามบินเริ่ม ฿790/วัน สะดวกที่สุดสำหรับทริปขับรถข้ามอำเภอในขอนแก่น",
    image: "/assets/hero-khonkaen.jpg"
  },
  train: {
    label: "รถไฟ",
    icon: "map-pin",
    time: "เริ่ม • สถานีรถไฟ",
    place: "เดินเที่ยวในเมือง หรือเช่ารถออกต่างอำเภอ",
    zone: "ใจกลางเมือง",
    tip: "อยู่ใจกลางเมือง ต่อสองแถวสาย 8 หรือรับรถเช่าหน้าสถานีขับไปต่างอำเภอสะดวกมาก",
    image: "/assets/hero-khonkaen.jpg"
  }
};

function buildMultiDistrictStops(districtIds) {
  const chosen = districtIds
    .map((id) => KKC_DISTRICTS.find((d) => d.id === id))
    .filter(Boolean);

  const stops = [];
  let hour = 9;
  let day = 1;

  chosen.forEach((d) => {
    d.spots.slice(0, 2).forEach((spot, spotIdx) => {
      if (hour >= 19) {
        day += 1;
        hour = 9;
      }
      const timeLabel =
        chosen.length > 2
          ? `วันที่ ${day} • ${String(hour).padStart(2, "0")}:00`
          : `${String(hour).padStart(2, "0")}:00`;
      stops.push({
        time: timeLabel,
        place: spot,
        zone: `${d.name} (${d.driveTime})`,
        tip:
          spotIdx === 0
            ? `ไฮไลต์ห้ามพลาดของ${d.name} (${d.vibe}) — จุดแนะนำอื่นในอำเภอนี้: ${d.spots.join(", ")}`
            : `แวะเก็บจุดที่ 2 ใน${d.name} ก่อนเดินทางต่อไปอำเภอถัดไป`,
        image: d.image
      });
      hour += 2;
    });
  });

  return stops;
}

export default function TripClient() {
  const { showToast, t, trips, requireLogin, submitForReview } = useApp();
  const [arrival, setArrival] = useState("bks3");
  const [budget, setBudget] = useState("budget");
  const [activeId, setActiveId] = useState(trips[0]?.id || "city-1day");
  const [openStop, setOpenStop] = useState(0);

  // 20-District Multi-Select Planner State
  const [selectedDistrictIds, setSelectedDistrictIds] = useState([]);
  const [showAllDistricts, setShowAllDistricts] = useState(false);

  // Create Trip Builder Modal State
  const [createOpen, setCreateOpen] = useState(false);
  const [tripName, setTripName] = useState("");
  const [tripDuration, setTripDuration] = useState("1 วัน");
  const [modalDistrictId, setModalDistrictId] = useState(KKC_DISTRICTS[0].id);
  const [draftStops, setDraftStops] = useState([
    { time: "09:00", place: "คาเฟ่ Specialty โซนกังสดาล", zone: "อ.เมืองขอนแก่น", tip: "เริ่มต้นเช้าด้วยกาแฟดีๆ", image: "/assets/zone-cafe.jpg" },
    { time: "16:30", place: "พระมหาธาตุแก่นนคร (วัดหนองแวง)", zone: "อ.เมืองขอนแก่น", tip: "ชมวิวพระอาทิตย์ตกริมบึง", image: "/assets/zone-lake.jpg" }
  ]);
  const [newStopTime, setNewStopTime] = useState("19:00");
  const [newStopPlace, setNewStopPlace] = useState("");

  // Sync ?districts=... from URL (e.g. from /districts page)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("districts");
    if (raw) {
      const validIds = raw
        .split(",")
        .map((id) => id.trim())
        .filter((id) => KKC_DISTRICTS.some((d) => d.id === id));
      if (validIds.length > 0) {
        setSelectedDistrictIds(validIds);
        setShowAllDistricts(true);
        setOpenStop(1);
      }
    }
  }, []);

  const isMultiDistrictMode = selectedDistrictIds.length > 0;
  const selectedDistricts = useMemo(
    () => selectedDistrictIds.map((id) => KKC_DISTRICTS.find((d) => d.id === id)).filter(Boolean),
    [selectedDistrictIds]
  );

  const multiDistrictStops = useMemo(
    () => buildMultiDistrictStops(selectedDistrictIds),
    [selectedDistrictIds]
  );

  const trip = trips.find((item) => item.id === activeId) || trips[0];
  const arrivalStep = ARRIVAL_STEPS[arrival];

  const matchedStay = useMemo(
    () => KKC_STAYS.find((s) => s.budget === budget) || KKC_STAYS[0],
    [budget]
  );

  const matchedCafe = useMemo(() => {
    if (activeId === "foodie") return INITIAL_CAFES[0];
    if (activeId === "classic-2d1n") return INITIAL_CAFES[3];
    return INITIAL_CAFES[2];
  }, [activeId]);

  const fullStops = isMultiDistrictMode
    ? [arrivalStep, ...multiDistrictStops]
    : [arrivalStep, ...(trip?.stops || [])];

  const modalDistrict =
    KKC_DISTRICTS.find((d) => d.id === modalDistrictId) || KKC_DISTRICTS[0];

  const toggleDistrict = (id) => {
    setSelectedDistrictIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setOpenStop(1);
  };

  const copyText = async (text, msg) => {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(text);
      showToast(msg);
    } catch {
      showToast(msg);
    }
  };

  const handleShareToFriend = () => {
    const planTitle = isMultiDistrictMode
      ? `แพลนข้ามอำเภอ (${selectedDistricts.map((d) => d.name).join(" + ")})`
      : trip.label;
    const shareText = `ขอนแก่น เที่ยวไหนดี? (${arrivalStep.label} • ${planTitle})\n${fullStops
      .map((s) => `• ${s.time}: ${s.place} (${s.zone})`)
      .join("\n")}\nที่พักแนะนำ: ${matchedStay.name} (฿${matchedStay.price}/คืน)\n${window.location.href}`;
    copyText(shareText, "คัดลอกแพลนส่งให้เพื่อนใน LINE แล้ว!");
  };

  const openCreateModalWithCurrentPlan = () => {
    if (!requireLogin("กรุณาเข้าสู่ระบบก่อนสร้างและแชร์แพลนเที่ยว")) return;
    if (isMultiDistrictMode) {
      setTripName(`ทริป${selectedDistricts.map((d) => d.name).slice(0, 3).join(" - ")}${selectedDistricts.length > 3 ? ` +${selectedDistricts.length - 3} อำเภอ` : ""}`);
      setTripDuration(selectedDistricts.length <= 2 ? "1 วัน" : selectedDistricts.length <= 4 ? "2 วัน 1 คืน" : "3 วัน 2 คืน");
      setDraftStops(multiDistrictStops);
    }
    setCreateOpen(true);
  };

  const handleAddDraftStop = () => {
    if (!newStopPlace.trim()) return;
    setDraftStops((prev) => [
      ...prev,
      {
        time: newStopTime || "12:00",
        place: newStopPlace.trim(),
        zone: modalDistrict.name,
        tip: `จุดแวะใน${modalDistrict.name}`,
        image: modalDistrict.image
      }
    ]);
    setNewStopPlace("");
  };

  const handleQuickAddDistrictSpot = (spotName, district) => {
    setDraftStops((prev) => [
      ...prev,
      {
        time: `${Math.min(9 + prev.length * 2, 21)}:00`,
        place: spotName,
        zone: district.name,
        tip: `จุดเช็กอินแนะนำใน${district.name} (${district.driveTime})`,
        image: district.image
      }
    ]);
  };

  const handleSubmitCustomTrip = async (e) => {
    e.preventDefault();
    if (!tripName.trim() || draftStops.length === 0) return;

    const newTrip = {
      id: `trip-${Date.now()}`,
      label: tripName.trim(),
      tag: "แชร์โดยสมาชิก",
      duration: tripDuration,
      summary: `แพลนเที่ยวขอนแก่น ${tripDuration} (${draftStops.length} จุดแวะ)`,
      recommendedStayId: matchedStay.id,
      stops: draftStops
    };

    const ok = await submitForReview("trip", newTrip);
    if (ok) {
      setCreateOpen(false);
      setTripName("");
    }
  };

  const handleShareDraftDirectly = () => {
    const title = tripName.trim() || "แพลนเที่ยวขอนแก่นของฉัน";
    const text = `${title} (${tripDuration}) — สร้างบน Thisiskkc\n${draftStops
      .map((s) => `• ${s.time} — ${s.place} (${s.zone})`)
      .join("\n")}\nhttps://thisiskkc.com/trip`;
    copyText(text, "คัดลอกแพลนที่คุณสร้างส่งให้เพื่อนใน LINE แล้ว!");
  };

  const visibleDistricts = showAllDistricts ? KKC_DISTRICTS : KKC_DISTRICTS.slice(0, 8);

  return (
    <div className="max-w-3xl mx-auto pb-12">
      {/* Full-Bleed Top Scenic Header */}
      <div className="relative h-60 md:h-72 overflow-hidden">
        <img
          src="/assets/hero-khonkaen.jpg"
          alt="ขอนแก่น เที่ยวไหนดี"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/85 via-kkc-navy/25 to-kkc-navy/35" />

        {/* Floating Top Controls */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <Link
            href="/"
            aria-label="กลับหน้าหลัก"
            className="w-10 h-10 rounded-full bg-white/90 text-kkc-navy grid place-items-center shadow-md font-bold active:scale-90 transition"
          >
            ←
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCreateModalWithCurrentPlan}
              className="px-3.5 py-2 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs font-bold shadow-md active:scale-95 transition cursor-pointer"
            >
              + สร้างแพลนเที่ยว
            </button>
            <button
              type="button"
              onClick={handleShareToFriend}
              aria-label="แชร์แพลนให้เพื่อน"
              className="w-10 h-10 rounded-full bg-white/90 text-kkc-navy grid place-items-center shadow-md active:scale-90 transition cursor-pointer"
            >
              <KkcIcon name="megaphone" className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-11 left-5 right-5 text-white">
          <span className="inline-block px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-semibold mb-1.5">
            {isMultiDistrictMode
              ? `ทริปข้ามอำเภอ • ${selectedDistricts.length} อำเภอที่เลือก`
              : trip?.author
              ? `Community Plan • โดย ${trip.author}`
              : "Curated KKC Itinerary • 20 Districts"}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">{t("tripTitle")}</h1>
        </div>
      </div>

      {/* Overlapping Rounded Sheet */}
      <div className="relative z-10 -mt-7 rounded-t-[32px] bg-kkc-ice dark:bg-kkc-dark px-4 pt-5 space-y-5">
        <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto" />

        {/* Arrival Hub 3 Tiles */}
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(ARRIVAL_STEPS).map(([key, item]) => {
            const active = arrival === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setArrival(key)}
                className={`flex flex-col items-center gap-1 py-3 px-2 rounded-2xl border transition active:scale-95 cursor-pointer ${
                  active
                    ? "bg-kkc-navy text-white border-kkc-navy dark:bg-kkc-orange dark:border-kkc-orange shadow-md"
                    : "bg-white dark:bg-kkc-card-dark border-slate-200/80 dark:border-slate-800 text-kkc-navy dark:text-slate-200"
                }`}
              >
                <KkcIcon name={item.icon} className={`w-5 h-5 ${active ? "text-white" : ""}`} />
                <span className="text-xs font-bold">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* 20-District Mix & Match Trip Planner Card */}
        <div className="rounded-3xl bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-kkc-orange">
                <KkcIcon name="compass" className="w-3.5 h-3.5" /> วางแผนเที่ยวรวมได้ครบ 20 อำเภอ
              </span>
              <h2 className="text-sm md:text-base font-bold text-kkc-navy dark:text-white">
                แตะเลือกอำเภอที่อยากไปรวมในทริปเดียวกัน
              </h2>
            </div>
            {isMultiDistrictMode && (
              <button
                type="button"
                onClick={() => setSelectedDistrictIds([])}
                className="shrink-0 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:text-kkc-orange cursor-pointer"
              >
                ล้าง ({selectedDistricts.length})
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {visibleDistricts.map((d) => {
              const active = selectedDistrictIds.includes(d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => toggleDistrict(d.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition active:scale-95 cursor-pointer ${
                    active
                      ? "bg-kkc-orange text-white shadow-xs"
                      : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-200 hover:bg-kkc-navy hover:text-white"
                  }`}
                >
                  {active ? "✓ " : "+ "}
                  {d.name}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setShowAllDistricts((v) => !v)}
              className="px-3 py-1.5 rounded-full text-xs font-bold border border-dashed border-kkc-orange text-kkc-orange hover:bg-kkc-orange-soft dark:hover:bg-kkc-orange/15 cursor-pointer"
            >
              {showAllDistricts ? "ย่อรายการ ▲" : `ดูครบทั้ง ${KKC_DISTRICTS.length} อำเภอ ⌄`}
            </button>
          </div>

          {isMultiDistrictMode && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                จัดลำดับให้แล้ว <strong>{multiDistrictStops.length} จุดแวะ</strong> จาก{" "}
                <strong>{selectedDistricts.length} อำเภอ</strong>
              </span>
              <button
                type="button"
                onClick={openCreateModalWithCurrentPlan}
                className="px-3 py-1.5 rounded-full bg-kkc-navy dark:bg-kkc-orange text-white font-bold cursor-pointer"
              >
                ปรับแต่ง / ส่งขึ้นเว็บ →
              </button>
            </div>
          )}
        </div>

        {/* Preset Trip Tabs (when not overriding with custom districts, or tap to switch back) & Budget */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {trips.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedDistrictIds([]);
                setActiveId(item.id);
                setOpenStop(0);
              }}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold active:scale-95 transition cursor-pointer ${
                !isMultiDistrictMode && activeId === item.id
                  ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                  : "bg-white dark:bg-kkc-card-dark text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800"
              }`}
            >
              {item.isCustom ? `★ ${item.label}` : item.label.split(" (")[0]}
            </button>
          ))}
          {[
            { id: "budget", label: "≤฿900" },
            { id: "mid", label: "฿901–1.8k" },
            { id: "luxury", label: "5 ดาว" }
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBudget(b.id)}
              className={`shrink-0 px-3 py-2 rounded-full text-xs font-semibold active:scale-95 transition cursor-pointer ${
                budget === b.id
                  ? "bg-kkc-orange text-white"
                  : "bg-white dark:bg-kkc-card-dark text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-slate-800"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Expandable Itinerary Cards */}
        <div className="space-y-3">
          {fullStops.map((stop, idx) => {
            const isOpen = openStop === idx;
            return (
              <div
                key={`${arrival}-${isMultiDistrictMode ? selectedDistrictIds.join("-") : trip?.id}-${idx}`}
                className="bg-white dark:bg-kkc-card-dark rounded-3xl p-3.5 shadow-xs border border-slate-200/70 dark:border-slate-800 transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenStop(isOpen ? -1 : idx)}
                  className="w-full flex items-center gap-3.5 text-left cursor-pointer"
                >
                  <img
                    src={stop.image}
                    alt={stop.place}
                    className="w-16 h-14 rounded-2xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold text-kkc-orange">{stop.time}</span>
                    <h2 className="font-bold text-sm md:text-base text-kkc-navy dark:text-white leading-snug line-clamp-1">
                      {stop.place}
                    </h2>
                    <span className="text-[11px] text-slate-400">{stop.zone}</span>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-full bg-kkc-ice dark:bg-slate-800 grid place-items-center text-xs font-bold transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>
                {isOpen && stop.tip && (
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {stop.tip}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sponsored Car Rental Ad Banner */}
        <CarRentalAdBanner placement="trip-planner" />

        {/* Visual Matched Stay + Cafe Pair */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href={`/stays/${matchedStay.id}`}
            className="group relative aspect-[4/3] rounded-[24px] overflow-hidden shadow-sm"
          >
            <img
              src={matchedStay.image}
              alt={matchedStay.name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/95 via-kkc-navy/25 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <span className="text-[10px] font-bold text-orange-300">{t("recStay")}</span>
              <h3 className="font-bold text-sm truncate">{matchedStay.name}</h3>
              <strong className="font-display text-xs">฿{matchedStay.price.toLocaleString()}/คืน →</strong>
            </div>
          </Link>

          <Link
            href="/cafes"
            className="group relative aspect-[4/3] rounded-[24px] overflow-hidden shadow-sm"
          >
            <img
              src={matchedCafe.image}
              alt={matchedCafe.name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/95 via-kkc-navy/25 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <span className="text-[10px] font-bold text-blue-200">{t("recCafe")}</span>
              <h3 className="font-bold text-sm truncate">{matchedCafe.name}</h3>
              <span className="text-xs text-white/80">{matchedCafe.zone} →</span>
            </div>
          </Link>
        </div>

        {/* Bottom CTA Pair */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleShareToFriend}
            className="w-full py-3.5 rounded-full bg-kkc-navy hover:bg-kkc-orange dark:bg-kkc-orange text-white font-bold text-sm shadow-lg active:scale-[0.98] transition cursor-pointer"
          >
            {t("tripShare")}
          </button>
          <button
            type="button"
            onClick={openCreateModalWithCurrentPlan}
            className="w-full py-3.5 rounded-full bg-white dark:bg-kkc-card-dark border-2 border-kkc-orange text-kkc-orange font-bold text-sm active:scale-[0.98] transition cursor-pointer"
          >
            + สร้างและแชร์แพลนของคุณเอง
          </button>
        </div>
      </div>

      {/* Create & Share Custom Trip Modal (Login-Gated + Admin Moderation + 20 Districts Picker) */}
      {createOpen && (
        <div
          className="animate-backdrop-in fixed inset-0 z-[70] bg-kkc-dark/70 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCreateOpen(false);
          }}
        >
          <div className="animate-sheet-up w-full md:max-w-lg bg-white dark:bg-kkc-card-dark text-kkc-navy dark:text-slate-50 border border-slate-200 dark:border-slate-700 rounded-t-3xl md:rounded-3xl p-5 md:p-6 pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))] max-h-[90dvh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange">
                CREATE KKC TRIP • 20 DISTRICTS
              </span>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="ปิดหน้าต่าง"
                className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 grid place-items-center cursor-pointer"
              >
                <KkcIcon name="close" className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-xl font-bold mb-1">สร้างและแชร์แพลนเที่ยวขอนแก่น</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              เลือกจุดแวะได้ครบทั้ง 20 อำเภอ แชร์ให้เพื่อนทันที หรือส่งให้แอดมินตรวจสอบขึ้นหน้าหลัก
            </p>

            <form onSubmit={handleSubmitCustomTrip} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="text"
                  value={tripName}
                  onChange={(e) => setTripName(e.target.value)}
                  required
                  placeholder="ชื่อแพลน เช่น เที่ยว 3 อำเภอ น้ำพอง-อุบลรัตน์ *"
                  className="sm:col-span-2 px-4 py-2.5 rounded-2xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
                />
                <KkcSelect
                  value={tripDuration}
                  onChange={setTripDuration}
                  ariaLabel="จำนวนวันเที่ยว"
                  options={["1 วัน", "2 วัน 1 คืน", "3 วัน 2 คืน"]}
                />
              </div>

              {/* 20-District Quick Picker inside Modal */}
              <div className="space-y-2 p-3 rounded-2xl bg-kkc-ice/60 dark:bg-kkc-dark/60 border border-slate-200/70 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-kkc-navy dark:text-slate-200">
                    เลือกอำเภอ (ครบ 20 อำเภอ) เพื่อเพิ่มจุดแวะ:
                  </span>
                </div>
                <KkcSelect
                  value={modalDistrictId}
                  onChange={setModalDistrictId}
                  ariaLabel="เลือกอำเภอในขอนแก่น"
                  options={KKC_DISTRICTS.map((d) => ({
                    value: d.id,
                    label: `${d.name} (${d.driveTime})`
                  }))}
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {modalDistrict.spots.map((spotName) => (
                    <button
                      key={`${modalDistrict.id}-${spotName}`}
                      type="button"
                      onClick={() => handleQuickAddDistrictSpot(spotName, modalDistrict)}
                      className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 hover:bg-kkc-orange hover:text-white border border-slate-200/80 dark:border-slate-700 text-[11px] font-semibold transition cursor-pointer"
                    >
                      + {spotName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Manual Add Stop Row */}
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={newStopTime}
                  onChange={(e) => setNewStopTime(e.target.value)}
                  placeholder="เวลา"
                  className="w-20 px-2.5 py-2 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-sm outline-none"
                />
                <input
                  type="text"
                  value={newStopPlace}
                  onChange={(e) => setNewStopPlace(e.target.value)}
                  placeholder={`เพิ่มสถานที่เองใน${modalDistrict.name}...`}
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-sm outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddDraftStop}
                  className="px-3.5 py-2 rounded-xl bg-kkc-navy text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  + เพิ่ม
                </button>
              </div>

              {/* Draft Stops List */}
              <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                {draftStops.map((s, idx) => (
                  <div
                    key={`${s.place}-${idx}`}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-kkc-ice/80 dark:bg-kkc-dark text-xs"
                  >
                    <div className="min-w-0">
                      <strong className="text-kkc-orange mr-1.5">{s.time}</strong>
                      <span className="font-semibold">{s.place}</span>
                      <span className="block text-[10px] text-slate-400">{s.zone}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDraftStops((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-slate-400 hover:text-red-500 font-bold px-1.5 cursor-pointer"
                      aria-label="ลบจุดนี้"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              {/* Actions: Copy Share Now + Submit for Admin Review */}
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleShareDraftDirectly}
                  className="flex-1 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
                >
                  คัดลอกส่งเพื่อนเลย
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs font-bold shadow-md shadow-kkc-orange/25 cursor-pointer"
                >
                  ส่งให้แอดมินตรวจสอบขึ้นเว็บ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
