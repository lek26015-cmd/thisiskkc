"use client";

import Link from "next/link";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";

/**
 * Premium Editorial Sponsored Ad Banner for Khon Kaen Car Rental partners (TH / EN / 中文).
 * Connects directly to /advertise?slot=car-rental and renders any Admin-approved live car rental ad!
 */
export default function CarRentalAdBanner({ placement = "general" }) {
  const { showToast, approvedAds, lang } = useApp();
  const liveAd = approvedAds.find((a) => a.slotId === "car-rental");
  const liveCopy = liveAd
    ? {
        headline: liveAd.copyByLang?.[lang]?.headline || liveAd.headline,
        subtext: liveAd.copyByLang?.[lang]?.subtext || liveAd.subtext,
        ctaLabel: liveAd.copyByLang?.[lang]?.ctaLabel || liveAd.ctaLabel
      }
    : null;

  const liveDesktopImg =
    liveAd?.imagesByLang?.[lang]?.desktop ||
    liveAd?.imagesByLang?.[lang]?.mobile ||
    liveAd?.imagesByLang?.th?.desktop ||
    liveAd?.imagesByLang?.th?.mobile ||
    "";
  const liveMobileImg =
    liveAd?.imagesByLang?.[lang]?.mobile ||
    liveAd?.imagesByLang?.[lang]?.desktop ||
    liveAd?.imagesByLang?.th?.mobile ||
    liveAd?.imagesByLang?.th?.desktop ||
    "";

  if (liveAd && (liveDesktopImg || liveMobileImg)) {
    return (
      <aside
        aria-label={`AD • ${liveAd.brandName}`}
        data-ad-placement={placement}
        className="relative overflow-hidden rounded-[28px] shadow-[0_14px_34px_rgba(18,49,91,0.14)] border border-slate-200/80 dark:border-slate-800"
      >
        <a href={liveAd.targetUrl} target="_blank" rel="noreferrer" className="block">
          <img
            src={liveDesktopImg || liveMobileImg}
            alt={liveAd.brandName}
            className="hidden md:block w-full h-auto object-cover"
          />
          <img
            src={liveMobileImg || liveDesktopImg}
            alt={liveAd.brandName}
            className="md:hidden w-full h-auto object-cover"
          />
        </a>
        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold">
          AD • {liveAd.brandName}
        </span>
      </aside>
    );
  }

  const copy =
    lang === "en"
      ? {
          badge: "AD • CAR RENTAL PARTNER",
          price: "From ฿790/day",
          title: "Khon Kaen Airport (KKC) & BKS 3 Car Rental",
          sub: "Free pickup at KKC Airport & BKS 3 • Drive freely across all 20 districts",
          cta: "View Deals",
          advertise: "Book this ad slot (Web 728×140 / Mobile 358×205)"
        }
      : lang === "zh"
      ? {
          badge: "广告 • 孔敬租车合作",
          price: "฿790/天起",
          title: "孔敬机场 (KKC) & 3号客运站租车服务",
          sub: "机场免费取还车 • 轻松自驾游孔敬20县与普帕曼山谷",
          cta: "查看优惠",
          advertise: "预订此广告位 (网页 728×140 / 手机 358×205)"
        }
      : {
          badge: "AD • พาร์ตเนอร์รถเช่าขอนแก่น",
          price: "เริ่ม ฿790/วัน",
          title: "รถเช่าสนามบิน KKC & บขส. 3 รับรถได้ทันที",
          sub: "รับ-ส่งฟรีที่สนามบินและ บขส. 3 • ขับเที่ยวครบ 20 อำเภอ (ภูผาม่าน / อุบลรัตน์)",
          cta: "ดูโปรรถเช่า",
          advertise: "จองป้ายนี้ (เว็บ 728×140 / มือถือ 358×205)"
        };

  return (
    <aside
      aria-label="ป้ายโฆษณารถเช่าขอนแก่น"
      data-ad-placement={placement}
      className="group relative overflow-hidden rounded-[28px] shadow-[0_14px_34px_rgba(18,49,91,0.16)] border border-white/15 text-white"
    >
      {/* Background Photo + Cinematic Navy Overlay */}
      <img
        src={liveAd?.bgImage || "/assets/zone-lake.jpg"}
        alt={liveAd ? liveAd.brandName : "Khon Kaen Car Rental"}
        className="absolute inset-0 w-full h-full object-cover scale-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3B]/95 via-[#12315B]/88 to-[#12315B]/60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-kkc-orange/30 blur-3xl"
      />

      <div className="relative z-10 p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 grid place-items-center shrink-0 shadow-inner">
            <KkcIcon name="car" className="w-7 h-7 text-white" />
          </span>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-kkc-orange text-white text-[10px] font-bold tracking-wide">
                {liveAd ? `AD • ${liveAd.brandName}` : copy.badge}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-bold text-orange-200">
                {liveAd ? "Verified Partner" : copy.price}
              </span>
            </div>
            <h3 className="text-base md:text-lg font-bold leading-snug text-white">
              {liveCopy ? liveCopy.headline : copy.title}
            </h3>
            <p className="text-xs text-blue-100/85 leading-relaxed">
              {liveCopy ? liveCopy.subtext : copy.sub}
            </p>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
          {liveCopy ? (
            <a
              href={liveAd.targetUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs font-bold shadow-lg shadow-kkc-orange/30 active:scale-95 transition whitespace-nowrap"
            >
              <span>{liveCopy.ctaLabel}</span>
              <span className="w-7 h-7 rounded-full bg-white text-kkc-navy grid place-items-center font-bold">
                →
              </span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                showToast("ตัวอย่างป้ายโฆษณารถเช่า KKC — กดลิงก์จองป้ายด้านล่างเพื่อลงโฆษณาจริงได้เลย")
              }
              className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs font-bold shadow-lg shadow-kkc-orange/30 active:scale-95 transition cursor-pointer whitespace-nowrap"
            >
              <span>{copy.cta}</span>
              <span className="w-7 h-7 rounded-full bg-white text-kkc-navy grid place-items-center font-bold">
                →
              </span>
            </button>
          )}
          <Link
            href="/advertise?slot=car-rental"
            className="text-[11px] text-blue-200/85 hover:text-white underline underline-offset-2 whitespace-nowrap"
          >
            {copy.advertise}
          </Link>
        </div>
      </div>
    </aside>
  );
}
