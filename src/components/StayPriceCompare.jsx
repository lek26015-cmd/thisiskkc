"use client";

import { useApp } from "../context/AppContext";

const DEFAULT_OTAS = (basePrice) => [
  { provider: "Agoda", color: "#5392F9", price: basePrice, perk: "ยกเลิกฟรี", url: "https://www.agoda.com/search?city=17025" },
  { provider: "Trip.com", color: "#287DFA", price: basePrice + 40, perk: "รวมอาหารเช้า", url: "https://th.trip.com/hotels/list?city=1369" },
  { provider: "Booking.com", color: "#003580", price: basePrice + 80, perk: "จ่ายที่ที่พัก", url: "https://www.booking.com/city/th/khon-kaen.html" },
  { provider: "Traveloka", color: "#0194F3", price: basePrice + 60, perk: "โค้ดลดเพิ่ม", url: "https://www.traveloka.com/th-th/hotel/thailand/city/khon-kaen-10000180" }
];

function OtaLogo({ provider }) {
  switch (provider) {
    case "Agoda":
      return (
        <div
          className="inline-flex flex-col items-start justify-center px-2.5 py-1 rounded-lg bg-white border border-slate-200/80 shadow-2xs shrink-0"
          aria-label="Agoda"
        >
          <span className="font-display font-extrabold text-[13px] leading-none tracking-tight text-slate-900">
            agoda
          </span>
          <svg viewBox="0 0 46 6" className="w-10 h-1.5 mt-0.5" aria-hidden="true">
            <circle cx="4" cy="3" r="2.3" fill="#E53935" />
            <circle cx="13.5" cy="3" r="2.3" fill="#FB8C00" />
            <circle cx="23" cy="3" r="2.3" fill="#43A047" />
            <circle cx="32.5" cy="3" r="2.3" fill="#8E24AA" />
            <circle cx="42" cy="3" r="2.3" fill="#1E88E5" />
          </svg>
        </div>
      );

    case "Trip.com":
      return (
        <div
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#287DFA] text-white shadow-2xs shrink-0"
          aria-label="Trip.com"
        >
          <svg viewBox="0 0 18 18" className="w-3.5 h-3.5" aria-hidden="true">
            <circle cx="9" cy="9" r="7.5" fill="none" stroke="#fff" strokeWidth="1.8" />
            <circle cx="12.5" cy="5.5" r="2.3" fill="#FFB400" />
          </svg>
          <span className="font-display font-extrabold text-[12px] leading-none tracking-tight">
            Trip<span className="text-[#FFD24C]">.com</span>
          </span>
        </div>
      );

    case "Booking.com":
      return (
        <div
          className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-[#003580] text-white shadow-2xs shrink-0"
          aria-label="Booking.com"
        >
          <span className="font-display font-extrabold text-[12px] leading-none tracking-tight">
            Booking<span className="text-[#00AEEF]">.com</span>
          </span>
        </div>
      );

    case "Traveloka":
      return (
        <div
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0194F3] text-white shadow-2xs shrink-0"
          aria-label="Traveloka"
        >
          <svg viewBox="0 0 20 20" className="w-3.5 h-3.5" aria-hidden="true">
            <path
              d="M3 13.5c3.2-1 5.8-3.2 8.2-6.5l2.3 1.4 3.5-1.1-2.1 2.9c-1.4 3.4-4.8 5.8-9.1 5.8-1 0-2-.2-2.8-.5v-2Z"
              fill="#fff"
            />
          </svg>
          <span className="font-display font-extrabold text-[12px] leading-none tracking-tight">
            traveloka
          </span>
        </div>
      );

    default:
      return <strong className="text-sm">{provider}</strong>;
  }
}

export default function StayPriceCompare({ stay }) {
  const { showToast } = useApp();
  const list = [...(stay.otaPrices || DEFAULT_OTAS(stay.price))].sort((a, b) => a.price - b.price);
  const lowest = list[0];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-kkc-navy dark:text-white">เทียบราคาจาก 4 เว็บจอง</span>
        <span className="px-2.5 py-0.5 rounded-full bg-kkc-orange text-white text-[10px] font-bold">
          ถูกสุดที่ {lowest.provider}
        </span>
      </div>

      <div className="space-y-2">
        {list.map((ota, idx) => {
          const isBest = idx === 0;
          return (
            <a
              key={ota.provider}
              href={ota.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => showToast(`กำลังเปิดเช็กราคา ${stay.name} บน ${ota.provider}`)}
              className={`flex items-center justify-between gap-2 p-3 rounded-2xl border transition hover:-translate-y-0.5 ${
                isBest
                  ? "bg-white dark:bg-kkc-card-dark border-2 border-kkc-orange shadow-sm"
                  : "bg-white/80 dark:bg-kkc-card-dark/70 border-slate-200 dark:border-slate-700 hover:border-kkc-blue"
              }`}
            >
              <div className="min-w-0 flex flex-col items-start gap-1">
                <div className="flex items-center gap-1.5">
                  <OtaLogo provider={ota.provider} />
                  {isBest && (
                    <span className="px-1.5 py-0.5 rounded bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange text-[10px] font-bold">
                      ถูกสุด
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">{ota.perk}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <strong className={`font-display text-base ${isBest ? "text-kkc-orange" : "text-kkc-navy dark:text-white"}`}>
                  ฿{ota.price.toLocaleString()}
                </strong>
                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                    isBest
                      ? "bg-kkc-orange text-white"
                      : "bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-slate-200"
                  }`}
                >
                  จอง →
                </span>
              </div>
            </a>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => showToast(`กำลังเปิดห้องแชต LINE จองตรง ${stay.name}`)}
        className="w-full py-2.5 rounded-full bg-white dark:bg-kkc-card-dark border border-slate-200 dark:border-slate-700 hover:border-kkc-navy text-xs font-semibold cursor-pointer transition"
      >
        หรือติดต่อจองตรงผ่าน LINE ที่พัก
      </button>

      <p className="text-[10px] text-slate-400 text-center">
        ราคาอ้างอิงเบื้องต้น • รองรับ Agoda & Trip.com Affiliate API
      </p>
    </div>
  );
}
