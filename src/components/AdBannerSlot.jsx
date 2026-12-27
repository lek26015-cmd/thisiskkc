"use client";

import Link from "next/link";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";

/**
 * Premium Editorial Photo + Glassmorphic Sponsored Ad Banner (TH / EN / 中文).
 * Displays Desktop & Mobile dimensions clearly, links to /advertise?slot=... for booking & payment,
 * and automatically renders any Admin-approved live ad for this slot!
 */
export default function AdBannerSlot({ placement = "home-leaderboard" }) {
  const { lang, approvedAds } = useApp();

  const isStays = placement.includes("stays");
  const slotKey = isStays ? "stays-top" : "home-leaderboard";
  const liveAd = approvedAds.find((a) => a.slotId === slotKey);
  const liveCopy = liveAd
    ? {
        headline: liveAd.copyByLang?.[lang]?.headline || liveAd.headline,
        subtext: liveAd.copyByLang?.[lang]?.subtext || liveAd.subtext,
        ctaLabel: liveAd.copyByLang?.[lang]?.ctaLabel || liveAd.ctaLabel
      }
    : null;

  // Ready-made 3-language artwork support (Desktop & Mobile separate images!)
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
        aria-label={`SPONSORED • ${liveAd.brandName}`}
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

  const desktopSize = isStays ? "728×140 px" : "970×180 px";
  const mobileSize = isStays ? "358×200 px" : "358×260 px";
  const bgImage = liveAd?.bgImage || (isStays ? "/assets/hotel-grand.jpg" : "/assets/event-concert.jpg");

  const copy =
    lang === "en"
      ? {
          badge: "SPONSORED • AD",
          headlinePrefix: "Showcase Your Brand on",
          headlineAccent: "Thisiskkc",
          sub: "Reach travelers planning Khon Kaen hotels, cafes & 20-district road trips.",
          pills: [`Web ${desktopSize}`, `Mobile ${mobileSize}`, "TH / EN / 中文"],
          cta: "Book Ad Space"
        }
      : lang === "zh"
      ? {
          badge: "品牌赞助 • 广告位",
          headlinePrefix: "在孔敬首选旅游指南展示您的品牌",
          headlineAccent: "Thisiskkc",
          sub: "精准触达计划预订酒店、咖啡馆和20县自驾游的泰国及国际旅客。",
          pills: [`网页 ${desktopSize}`, `手机 ${mobileSize}`, "TH / EN / 中文"],
          cta: "预订广告位"
        }
      : {
          badge: "SPONSORED • พื้นที่โฆษณา",
          headlinePrefix: "โปรโมตโรงแรม คาเฟ่ หรืออีเวนต์ของคุณบน",
          headlineAccent: "Thisiskkc",
          sub: "เข้าถึงนักท่องเที่ยวต่างจังหวัดและต่างชาติที่กำลังค้นหาที่พักและวางแผนเที่ยวขอนแก่นโดยตรง",
          pills: [`เว็บ ${desktopSize}`, `มือถือ ${mobileSize}`, "รองรับ 3 ภาษา"],
          cta: "จองพื้นที่โฆษณา"
        };

  return (
    <aside
      aria-label={copy.badge}
      data-ad-placement={placement}
      className="group relative overflow-hidden rounded-[28px] shadow-[0_14px_34px_rgba(18,49,91,0.16)] border border-white/15 transition-all duration-300"
    >
      {/* Editorial Background Photo */}
      <img
        src={bgImage}
        alt={liveAd ? liveAd.brandName : "Thisiskkc Partner Ad Banner"}
        className="absolute inset-0 w-full h-full object-cover scale-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out"
      />

      {/* Rich Deep Navy Cinematic Gradient + Warm Orange Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3B]/96 via-[#12315B]/88 to-[#12315B]/55" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-kkc-orange/35 blur-3xl"
      />

      {/* Content */}
      <div className="relative z-10 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-white">
        <div className="space-y-2.5 max-w-xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[10px] font-bold tracking-wider uppercase text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-kkc-orange animate-pulse" />
              {liveAd ? `SPONSORED • ${liveAd.brandName}` : copy.badge}
            </span>
            <span className="text-[10px] font-semibold tracking-wide text-blue-200/85">
              เว็บ {desktopSize} • มือถือ {mobileSize}
            </span>
          </div>

          {liveAd ? (
            <>
              <h3 className="text-lg md:text-2xl font-bold leading-snug tracking-tight">
                {liveCopy.headline}
              </h3>
              <p className="text-xs md:text-sm text-blue-100/90 leading-relaxed">
                {liveCopy.subtext}
              </p>
            </>
          ) : (
            <>
              <h3 className="text-lg md:text-2xl font-bold leading-snug tracking-tight">
                {copy.headlinePrefix}{" "}
                <span className="font-display text-kkc-orange">{copy.headlineAccent}</span>
              </h3>
              <p className="text-xs md:text-sm text-blue-100/85 leading-relaxed">{copy.sub}</p>
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {copy.pills.map((pill) => (
                  <span
                    key={pill}
                    className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/15 text-[11px] font-semibold text-white/95"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        {/* CTA Button -> Live Advertiser Link OR /advertise Booking & Payment Portal */}
        <div className="shrink-0 flex items-center md:flex-col md:items-end justify-between gap-2">
          {liveAd ? (
            <a
              href={liveAd.targetUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white font-bold text-xs md:text-sm shadow-lg shadow-kkc-orange/30 transition"
            >
              <span>{liveCopy.ctaLabel}</span>
              <span className="w-8 h-8 rounded-full bg-white text-kkc-navy grid place-items-center font-bold">
                →
              </span>
            </a>
          ) : (
            <Link
              href={`/advertise?slot=${slotKey}`}
              className="inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white font-bold text-xs md:text-sm shadow-lg shadow-kkc-orange/30 transition"
            >
              <span>{copy.cta}</span>
              <span className="w-8 h-8 rounded-full bg-white text-kkc-navy grid place-items-center font-bold group-hover:translate-x-0.5 transition">
                →
              </span>
            </Link>
          )}

          <Link
            href={`/advertise?slot=${slotKey}`}
            className="inline-flex items-center gap-1 text-[11px] text-blue-200/85 hover:text-white underline underline-offset-2 font-medium"
          >
            <KkcIcon name="megaphone" className="w-3.5 h-3.5 text-orange-300" />
            {liveAd ? "ลงโฆษณาตำแหน่งนี้" : "โอนเงิน & แนบสลิปออนไลน์"}
          </Link>
        </div>
      </div>
    </aside>
  );
}
