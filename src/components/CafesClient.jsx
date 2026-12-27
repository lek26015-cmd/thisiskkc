"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { CAFE_VIBES, CAFE_ZONES } from "../data/cafeData";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";
import KkcSelect from "./KkcSelect";
import Reveal from "./Reveal";

const KhonKaenRealMap = dynamic(() => import("./KhonKaenRealMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-kkc-ice dark:bg-kkc-navy grid place-items-center text-sm font-semibold text-slate-500">
      กำลังโหลดแผนที่ขอนแก่น...
    </div>
  )
});

export default function CafesClient() {
  const { showToast, t, darkMode, cafes, requireLogin, submitForReview } = useApp();
  const [zone, setZone] = useState("all");
  const [vibe, setVibe] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("c1");

  // Add Cafe Flow: Must login -> Tap on real map (pickMode) -> Submit to Admin Review Queue
  const [pickMode, setPickMode] = useState(false);
  const [pickedCoords, setPickedCoords] = useState({ lat: 16.445, lng: 102.831 });
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newCafeZone, setNewCafeZone] = useState("กังสดาล");
  const [pickedTags, setPickedTags] = useState(["Specialty Coffee"]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cafes.filter((c) => {
      const matchZone = zone === "all" || c.zone === zone;
      const matchVibe = vibe === "all" || c.tags.includes(vibe);
      const matchQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.zone.toLowerCase().includes(q) ||
        c.signature.toLowerCase().includes(q);
      return matchZone && matchVibe && matchQ;
    });
  }, [cafes, zone, vibe, query]);

  const selectedCafe =
    filtered.find((c) => c.id === selectedId) || filtered[0] || cafes[0];

  const togglePickedTag = (tag) => {
    setPickedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleAddCafeSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = String(fd.get("name") || "").trim();
    const chosenZone = String(fd.get("zone") || "ในเมือง / ศรีจันทร์");
    const hours = String(fd.get("hours") || "08:00 – 19:00 น.").trim();
    const signature = String(fd.get("signature") || "กาแฟคั่วสด & ขนมโฮมเมด").trim();
    const mapsUrl =
      String(fd.get("mapsUrl") || "").trim() ||
      `https://maps.google.com/?q=${pickedCoords.lat},${pickedCoords.lng}`;

    const newCafe = {
      id: `custom-${Date.now()}`,
      name,
      zone: chosenZone,
      hours,
      signature,
      tags: pickedTags.length > 0 ? pickedTags : ["Specialty Coffee"],
      rating: "ใหม่",
      lat: pickedCoords.lat,
      lng: pickedCoords.lng,
      image: "/assets/zone-cafe.jpg",
      mapsUrl,
      isCustom: true
    };

    const ok = await submitForReview("cafe", newCafe);
    if (ok) {
      setAddModalOpen(false);
      setPickMode(false);
      setPickedTags(["Specialty Coffee"]);
    }
  };

  return (
    <div className="pb-10">
      {/* FULL-WIDTH BIG GOOGLE-MAPS-STYLE INTERACTIVE MAP AT THE VERY TOP */}
      <section className="relative w-full h-[62dvh] md:h-[68dvh] min-h-[430px] overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <KhonKaenRealMap
          cafes={filtered}
          selectedId={selectedCafe?.id}
          onSelectCafe={(id) => setSelectedId(id)}
          pickMode={pickMode}
          pickedCoords={pickedCoords}
          onPickCoords={(coords) => {
            setPickedCoords(coords);
          }}
          darkMode={darkMode}
        />

        {/* Floating Google-Maps-Style Search Bar + Zone Chips Overlaid on Top of Map */}
        <div className="pointer-events-none absolute top-3 inset-x-3 md:top-4 md:left-1/2 md:-translate-x-1/2 md:w-[min(680px,calc(100%-2rem))] z-[400] space-y-2">
          <div className="pointer-events-auto flex items-center gap-2 bg-white/95 dark:bg-kkc-card-dark/95 backdrop-blur-md rounded-full px-4 py-2.5 shadow-[0_8px_28px_rgba(18,49,91,0.18)] border border-slate-200/80 dark:border-slate-700">
            <KkcIcon name="search" className="w-4.5 h-4.5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาคาเฟ่ขอนแก่น กังสดาล หลัง มข. ศรีจันทร์..."
              className="flex-1 min-w-0 bg-transparent outline-none text-base md:text-sm text-kkc-navy dark:text-white"
            />
            <span className="px-2.5 py-0.5 rounded-full bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange text-xs font-bold shrink-0">
              {filtered.length} ร้าน
            </span>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {CAFE_ZONES.map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZone(z)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md active:scale-95 transition cursor-pointer ${
                  zone === z
                    ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                    : "bg-white/95 dark:bg-kkc-card-dark/95 text-kkc-navy dark:text-slate-200 border border-slate-200/60 dark:border-slate-700"
                }`}
              >
                {z === "all" ? t("allZones") : z}
              </button>
            ))}
          </div>
        </div>

        {/* Pick Mode Banner OR Floating "+ เพิ่มร้าน" Action Button */}
        {pickMode ? (
          <div className="absolute bottom-4 inset-x-3 md:left-1/2 md:-translate-x-1/2 md:w-[min(520px,calc(100%-2rem))] z-[400] bg-kkc-navy/95 text-white backdrop-blur-md rounded-3xl p-3.5 shadow-2xl border border-white/15 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <strong className="block text-xs md:text-sm text-orange-300">
                แตะบนแผนที่เพื่อปักหมุดร้านของคุณ
              </strong>
              <span className="text-[11px] text-slate-300">
                พิกัด: {pickedCoords.lat}, {pickedCoords.lng}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setPickMode(false)}
                className="px-3 py-2 rounded-full bg-white/15 text-xs font-semibold cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={() => setAddModalOpen(true)}
                className="px-4 py-2 rounded-full bg-kkc-orange text-white text-xs font-bold shadow-md cursor-pointer"
              >
                ยืนยันหมุดนี้ →
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (!requireLogin("กรุณาเข้าสู่ระบบก่อนเพิ่มร้านคาเฟ่ลงแผนที่")) return;
              setPickMode(true);
              showToast("แตะตำแหน่งร้านของคุณบนแผนที่ได้เลย แล้วกดยืนยันหมุด");
            }}
            className="absolute bottom-4 right-3 md:right-6 z-[400] inline-flex items-center gap-2 px-4 py-3 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs md:text-sm font-bold shadow-[0_10px_28px_rgba(235,107,38,0.45)] active:scale-95 transition cursor-pointer"
          >
            <KkcIcon name="cafe" className="w-4 h-4 text-white" />
            <span>+ เพิ่มร้านของคุณ</span>
          </button>
        )}
      </section>

      {/* BELOW THE BIG MAP: Selected Cafe Spotlight Card + Vibe Filters + Directory */}
      <div className="max-w-6xl mx-auto px-4 pt-5 space-y-5">
        {/* Selected Cafe Spotlight Card */}
        {selectedCafe && (
          <article className="bg-white dark:bg-kkc-card-dark rounded-3xl overflow-hidden shadow-md border-2 border-kkc-orange/40 grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-4 relative h-44 md:h-auto bg-slate-200">
              <img
                src={selectedCafe.image}
                alt={selectedCafe.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-kkc-orange text-white text-[11px] font-bold">
                {selectedCafe.zone}
              </span>
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-kkc-navy/85 text-white text-xs font-bold">
                <KkcIcon name="star" className="w-3.5 h-3.5" /> {selectedCafe.rating}
              </span>
            </div>

            <div className="md:col-span-8 p-4 md:p-5 flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h1 className="text-lg md:text-2xl font-bold text-kkc-navy dark:text-white leading-snug">
                    {selectedCafe.name}
                  </h1>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <KkcIcon name="clock" className="w-3.5 h-3.5" /> {selectedCafe.hours}
                    </span>
                    <span className="inline-flex items-center gap-1 text-kkc-orange font-semibold">
                      <KkcIcon name="cafe" className="w-3.5 h-3.5" /> {selectedCafe.signature}
                    </span>
                  </div>
                </div>
                {selectedCafe.isCustom && (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold shrink-0">
                    เพิ่งเพิ่มใหม่
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {selectedCafe.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-kkc-ice dark:bg-slate-800 text-xs font-semibold text-kkc-navy dark:text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={selectedCafe.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs md:text-sm font-bold shadow-sm transition"
                >
                  {t("cafeNavBtn")}
                </a>
              </div>
            </div>
          </article>
        )}

        {/* Vibe Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setVibe("all")}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
              vibe === "all"
                ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                : "bg-white dark:bg-kkc-card-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
            }`}
          >
            ทุกสไตล์
          </button>
          {CAFE_VIBES.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVibe(v)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                vibe === v
                  ? "bg-kkc-orange text-white"
                  : "bg-white dark:bg-kkc-card-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        {/* Visual Cafe Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
          {filtered.map((cafe, idx) => (
            <Reveal key={cafe.id} delay={idx * 40}>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(cafe.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`w-full text-left group relative aspect-[4/3] rounded-[24px] overflow-hidden shadow-sm border-2 transition cursor-pointer ${
                  selectedCafe?.id === cafe.id
                    ? "border-kkc-orange shadow-md"
                    : "border-transparent"
                }`}
              >
                <img
                  src={cafe.image}
                  alt={cafe.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/95 via-kkc-navy/25 to-transparent" />
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-kkc-navy/80 text-white text-[10px] font-bold">
                  <KkcIcon name="star" className="w-3 h-3" /> {cafe.rating}
                </span>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] text-orange-300 font-bold">{cafe.zone}</span>
                  <h2 className="font-bold text-sm truncate leading-tight">{cafe.name}</h2>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Add Cafe Details Modal */}
      {addModalOpen && (
        <div
          className="animate-backdrop-in fixed inset-0 z-[500] bg-kkc-dark/70 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddModalOpen(false);
          }}
        >
          <div className="animate-sheet-up w-full md:max-w-lg bg-white dark:bg-kkc-card-dark text-kkc-navy dark:text-slate-50 border border-slate-200 dark:border-slate-700 rounded-t-3xl md:rounded-3xl p-5 md:p-6 max-h-[90dvh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange">
                ปักหมุดคาเฟ่ฟรี • {pickedCoords.lat}, {pickedCoords.lng}
              </span>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                aria-label="ปิดหน้าต่าง"
                className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 grid place-items-center cursor-pointer"
              >
                <KkcIcon name="close" className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-xl font-bold mb-3">กรอกข้อมูลร้านคาเฟ่ของคุณ</h2>

            <form onSubmit={handleAddCafeSubmit} className="space-y-3">
              <input
                type="text"
                name="name"
                required
                placeholder="ชื่อร้านคาเฟ่ เช่น KKC Brew Lab *"
                className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <KkcSelect
                  name="zone"
                  value={newCafeZone}
                  onChange={setNewCafeZone}
                  ariaLabel="โซนร้านคาเฟ่"
                  options={CAFE_ZONES.filter((z) => z !== "all").map((z) => ({
                    value: z,
                    label: `โซน${z}`
                  }))}
                />
                <input
                  type="text"
                  name="hours"
                  placeholder="เวลาเปิด-ปิด เช่น 08:00 - 19:00 น."
                  className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
                />
              </div>
              <input
                type="text"
                name="signature"
                required
                placeholder="เมนูแนะนำ / ซิกเนเจอร์ *"
                className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
              />
              <input
                type="url"
                name="mapsUrl"
                placeholder="ลิงก์ Google Maps ของร้าน (ถ้ามี)"
                className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
              />
              <div className="flex flex-wrap gap-1.5">
                {CAFE_VIBES.map((tag) => {
                  const active = pickedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => togglePickedTag(tag)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                        active
                          ? "bg-kkc-orange text-white"
                          : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-300"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {tag}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-sm font-semibold cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-sm font-bold shadow-md shadow-kkc-orange/25 cursor-pointer"
                >
                  ส่งให้แอดมินตรวจสอบ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
