"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";

const POPUP_SEEN_KEY = "thisiskkc-popup-ad-seen-v1";

/**
 * High-Impact Editorial Popup Ad Modal (TH / EN / 中文).
 * Shows once per session on the Homepage (/) and automatically displays
 * any Admin-approved "popup-splash" advertiser campaign in 3 languages.
 */
export default function PopupAdModal() {
  const pathname = usePathname();
  const { lang, approvedAds, authModalOpen } = useApp();
  const [open, setOpen] = useState(false);

  const liveAd = approvedAds.find((a) => a.slotId === "popup-splash");
  const liveCopy = liveAd
    ? {
        headline: liveAd.copyByLang?.[lang]?.headline || liveAd.headline,
        subtext: liveAd.copyByLang?.[lang]?.subtext || liveAd.subtext,
        ctaLabel: liveAd.copyByLang?.[lang]?.ctaLabel || liveAd.ctaLabel
      }
    : null;

  const liveArtwork =
    liveAd?.imagesByLang?.[lang]?.mobile ||
    liveAd?.imagesByLang?.[lang]?.desktop ||
    liveAd?.imagesByLang?.th?.mobile ||
    liveAd?.imagesByLang?.th?.desktop ||
    "";

  useEffect(() => {
    if (pathname !== "/") return;
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem(POPUP_SEEN_KEY) === "1") return;
    } catch {
      // ignore
    }
    const timer = setTimeout(() => {
      setOpen(true);
    }, 700);
    return () => clearTimeout(timer);
  }, [pathname]);

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(POPUP_SEEN_KEY, "1");
    } catch {
      // ignore
    }
  };

  if (!open || authModalOpen || pathname !== "/") return null;

  const copy =
    lang === "en"
      ? {
          badge: "POPUP AD • HIGH IMPACT",
          size: "Web 520×600 px • Mobile 340×440 px",
          title: "Spotlight Your Brand First on Thisiskkc",
          sub: "High-visibility welcome popup reaching Khon Kaen visitors across TH / EN / 中文.",
          cta: "Book This Popup Slot",
          skip: "Close & Enter Site"
        }
      : lang === "zh"
      ? {
          badge: "弹窗广告位 • 高曝光",
          size: "网页 520×600 px • 手机 340×440 px",
          title: "在 Thisiskkc 开屏弹窗抢占第一眼曝光",
          sub: "面向泰语、英语、中文孔敬旅客的高转化首页开屏广告位。",
          cta: "预订弹窗广告位",
          skip: "关闭并浏览网站"
        }
      : {
          badge: "POPUP AD • ป้ายโฆษณาเด่นกลางจอ",
          size: "เว็บ 520×600 px • มือถือ 340×440 px",
          title: "ป้าย Popup เปิดเว็บ เห็นทันทีตั้งแต่เข้าหน้าแรก",
          sub: "พื้นที่โฆษณาเด่นที่สุดของ Thisiskkc รองรับครบ 3 ภาษา (TH / EN / 中文) เหมาะกับโรงแรม อีเวนต์ และโปรแรง",
          cta: "จองพื้นที่ป้าย Popup",
          skip: "ปิดหน้าต่างนี้"
        };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-[65] bg-kkc-dark/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="ป้ายโฆษณา Popup"
    >
      <div className="animate-sheet-up relative w-full max-w-[340px] md:max-w-[440px] rounded-[30px] overflow-hidden shadow-2xl border border-white/20 bg-kkc-navy text-white">
        {/* Top Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="ปิดป้ายโฆษณา"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-md border border-white/25 text-white grid place-items-center active:scale-90 transition cursor-pointer"
        >
          <KkcIcon name="close" className="w-4 h-4 text-white" />
        </button>

        {/* Ready-Made Uploaded Popup Artwork OR Editorial Fallback */}
        {liveArtwork ? (
          <a
            href={liveAd.targetUrl}
            target="_blank"
            rel="noreferrer"
            onClick={handleClose}
            className="block relative"
          >
            <img
              src={liveArtwork}
              alt={liveAd.brandName}
              className="w-full h-auto max-h-[75dvh] object-cover block"
            />
            <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold">
              AD • {liveAd.brandName}
            </span>
          </a>
        ) : (
          <>
            {/* Editorial Hero Visual */}
            <div className="relative h-52 md:h-60 overflow-hidden">
              <img
                src={liveAd?.bgImage || "/assets/hero-khonkaen.jpg"}
                alt={liveAd ? liveAd.brandName : "Thisiskkc Popup Ad"}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3B] via-[#0B1F3B]/35 to-black/25" />
              <div className="absolute top-3.5 left-3.5 right-14 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-kkc-orange text-white text-[10px] font-bold tracking-wide shadow-sm">
                  {liveAd ? `SPONSORED • ${liveAd.brandName}` : copy.badge}
                </span>
              </div>
              <span className="absolute bottom-3 left-4 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[10px] font-semibold text-blue-100">
                {copy.size}
              </span>
            </div>

            {/* Popup Content & CTA */}
            <div className="p-5 md:p-6 bg-gradient-to-b from-[#0B1F3B] to-[#12315B] space-y-3.5 text-center">
              <h2 className="text-lg md:text-xl font-bold leading-snug">
                {liveCopy ? liveCopy.headline : copy.title}
              </h2>
              <p className="text-xs md:text-sm text-blue-100/85 leading-relaxed">
                {liveCopy ? liveCopy.subtext : copy.sub}
              </p>

              <div className="pt-1 space-y-2">
                {liveCopy ? (
                  <a
                    href={liveAd.targetUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={handleClose}
                    className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-sm font-bold shadow-lg shadow-kkc-orange/30 transition"
                  >
                    <span>{liveCopy.ctaLabel}</span>
                    <span>→</span>
                  </a>
                ) : (
                  <Link
                    href="/advertise?slot=popup-splash"
                    onClick={handleClose}
                    className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-sm font-bold shadow-lg shadow-kkc-orange/30 transition"
                  >
                    <span>{copy.cta}</span>
                    <span>→</span>
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-2 text-xs font-semibold text-blue-200/80 hover:text-white cursor-pointer"
                >
                  {copy.skip}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
