"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "../context/AppContext";
import { COOKIE_CONSENT_KEY } from "./CookieConsent";

export default function CookiesClient() {
  const { lang, showToast } = useApp();
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);
  const [updatedAt, setUpdatedAt] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setAnalytics(Boolean(parsed.analytics));
        setMarketing(Boolean(parsed.marketing));
        if (parsed.updatedAt) setUpdatedAt(parsed.updatedAt);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSave = (nextAnalytics, nextMarketing) => {
    const now = new Date().toISOString();
    setAnalytics(nextAnalytics);
    setMarketing(nextMarketing);
    setUpdatedAt(now);
    try {
      localStorage.setItem(
        COOKIE_CONSENT_KEY,
        JSON.stringify({
          necessary: true,
          analytics: nextAnalytics,
          marketing: nextMarketing,
          updatedAt: now
        })
      );
      window.dispatchEvent(new Event("thisiskkc-cookie-updated"));
    } catch {
      // ignore
    }
    showToast(
      lang === "en"
        ? "Cookie preferences saved."
        : lang === "zh"
        ? "已保存您的 Cookie 偏好设置"
        : "บันทึกการตั้งค่าคุกกี้เรียบร้อยแล้ว"
    );
  };

  const copy =
    lang === "en"
      ? {
          badge: "PDPA • COOKIE POLICY & CONSENT",
          title: "Cookie Policy & Preferences",
          sub: "Manage how Thisiskkc uses cookies to personalize your Khon Kaen travel experience.",
          necessaryTitle: "1. Strictly Necessary Cookies",
          necessaryDesc:
            "Required for core functionality such as language selection (TH / EN / 中文), dark mode, login sessions, and saved trip plans.",
          analyticsTitle: "2. Analytics & Performance Cookies",
          analyticsDesc:
            "Helps us understand which districts, cafes, and arrival guides are most helpful so we can improve Thisiskkc.",
          marketingTitle: "3. Partner & Affiliate Cookies",
          marketingDesc:
            "Used to display accurate hotel price comparisons (Agoda, Trip.com, Traveloka, Booking.com) and Khon Kaen car rental deals.",
          alwaysOn: "Always Active",
          saveBtn: "Save My Preferences",
          acceptAllBtn: "Accept All Cookies",
          backHome: "← Back to Home"
        }
      : lang === "zh"
      ? {
          badge: "PDPA • COOKIE 政策与偏好",
          title: "Cookie 政策与同意管理",
          sub: "您可以随时在此管理 Thisiskkc 的 Cookie 授权设置。",
          necessaryTitle: "1. 必要 Cookie",
          necessaryDesc:
            "用于维持网站基本功能，包括语言切换 (TH / EN / 中文)、深色模式、登录状态与行程保存。",
          analyticsTitle: "2. 统计与性能 Cookie",
          analyticsDesc:
            "帮助我们了解旅客最常浏览的孔敬县区、咖啡馆及交通指南，持续优化内容。",
          marketingTitle: "3. 合作与推广 Cookie",
          marketingDesc:
            "用于提供酒店比价（Agoda、Trip.com、Traveloka、Booking.com）及孔敬租车优惠。",
          alwaysOn: "始终开启",
          saveBtn: "保存我的设置",
          acceptAllBtn: "全部接受",
          backHome: "← 返回首页"
        }
      : {
          badge: "PDPA • นโยบายคุกกี้และการยินยอม",
          title: "การตั้งค่าและนโยบายคุกกี้",
          sub: "คุณสามารถตรวจสอบและปรับเปลี่ยนการยินยอมใช้คุกกี้ของ Thisiskkc (PDPA) ได้ตลอดเวลา",
          necessaryTitle: "1. คุกกี้ที่มีความจำเป็นอย่างยิ่ง (Strictly Necessary)",
          necessaryDesc:
            "จำเป็นต่อการทำงานพื้นฐานของเว็บ เช่น การจดจำภาษาที่เลือก (TH / EN / 中文), โหมดมืด/สว่าง, ระบบเข้าสู่ระบบ และการบันทึกแพลนเที่ยว",
          analyticsTitle: "2. คุกกี้เพื่อการวิเคราะห์และสถิติ (Analytics)",
          analyticsDesc:
            "ช่วยให้เราทราบว่าอำเภอ คาเฟ่ และข้อมูลเดินทางหน้าใดมีประโยชน์มากที่สุด เพื่อนำมาพัฒนาเว็บให้ดียิ่งขึ้น",
          marketingTitle: "3. คุกกี้การตลาดและพาร์ตเนอร์ (Marketing & Affiliates)",
          marketingDesc:
            "ใช้เพื่อแสดงตารางเปรียบเทียบราคาที่พัก (Agoda, Trip.com, Traveloka, Booking.com) และป้ายดีลรถเช่าขอนแก่นที่ตรงกับทริปของคุณ",
          alwaysOn: "เปิดใช้งานตลอด",
          saveBtn: "บันทึกการตั้งค่าที่เลือก",
          acceptAllBtn: "ยอมรับคุกกี้ทั้งหมด",
          backHome: "← กลับหน้าหลัก"
        };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 md:py-10 space-y-5">
      {/* Legal Cross-Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <Link
          href="/privacy"
          className="shrink-0 px-4 py-2 rounded-full text-xs font-bold bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 text-kkc-navy dark:text-slate-300 hover:border-kkc-orange transition"
        >
          {lang === "en" ? "PDPA & Privacy" : lang === "zh" ? "PDPA 隐私政策" : "PDPA & ความเป็นส่วนตัว"}
        </Link>
        <Link
          href="/terms"
          className="shrink-0 px-4 py-2 rounded-full text-xs font-bold bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 text-kkc-navy dark:text-slate-300 hover:border-kkc-orange transition"
        >
          {lang === "en" ? "Terms of Use" : lang === "zh" ? "使用条款" : "เงื่อนไขการใช้เว็บ"}
        </Link>
        <Link
          href="/cookies"
          className="shrink-0 px-4 py-2 rounded-full text-xs font-bold bg-kkc-navy text-white dark:bg-kkc-orange shadow-xs transition"
        >
          {lang === "en" ? "Cookies" : lang === "zh" ? "Cookie 设置" : "ตั้งค่าคุกกี้"}
        </Link>
      </div>

      <div className="rounded-3xl bg-kkc-navy text-white p-6 md:p-8 shadow-md space-y-2">
        <span className="inline-block px-3 py-1 rounded-full bg-kkc-orange text-[11px] font-bold">
          {copy.badge}
        </span>
        <h1 className="text-2xl md:text-3xl font-bold">{copy.title}</h1>
        <p className="text-xs md:text-sm text-blue-100/90 leading-relaxed">{copy.sub}</p>
      </div>

      <div className="space-y-3">
        {/* Necessary */}
        <div className="rounded-3xl bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 p-5 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-bold text-sm md:text-base">{copy.necessaryTitle}</h2>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {copy.necessaryDesc}
            </p>
          </div>
          <span className="shrink-0 px-3 py-1 rounded-full bg-kkc-ice dark:bg-slate-800 text-[11px] font-bold text-kkc-navy dark:text-slate-200">
            {copy.alwaysOn}
          </span>
        </div>

        {/* Analytics */}
        <label className="rounded-3xl bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 p-5 flex items-start justify-between gap-4 cursor-pointer">
          <div className="space-y-1">
            <h2 className="font-bold text-sm md:text-base">{copy.analyticsTitle}</h2>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {copy.analyticsDesc}
            </p>
          </div>
          <input
            type="checkbox"
            checked={analytics}
            onChange={(e) => setAnalytics(e.target.checked)}
            className="mt-1 w-5 h-5 accent-kkc-orange shrink-0 cursor-pointer"
          />
        </label>

        {/* Marketing */}
        <label className="rounded-3xl bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 p-5 flex items-start justify-between gap-4 cursor-pointer">
          <div className="space-y-1">
            <h2 className="font-bold text-sm md:text-base">{copy.marketingTitle}</h2>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {copy.marketingDesc}
            </p>
          </div>
          <input
            type="checkbox"
            checked={marketing}
            onChange={(e) => setMarketing(e.target.checked)}
            className="mt-1 w-5 h-5 accent-kkc-orange shrink-0 cursor-pointer"
          />
        </label>
      </div>

      {updatedAt && (
        <p className="text-xs text-slate-400 px-1">
          Last updated: {new Date(updatedAt).toLocaleString()}
        </p>
      )}

      <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => handleSave(analytics, marketing)}
          className="w-full sm:flex-1 py-3 rounded-full bg-kkc-navy hover:bg-kkc-orange dark:bg-slate-800 text-white font-bold text-sm transition cursor-pointer"
        >
          {copy.saveBtn}
        </button>
        <button
          type="button"
          onClick={() => handleSave(true, true)}
          className="w-full sm:flex-1 py-3 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white font-bold text-sm shadow-md shadow-kkc-orange/25 transition cursor-pointer"
        >
          {copy.acceptAllBtn}
        </button>
      </div>

      <div>
        <Link href="/" className="text-xs font-bold text-kkc-blue dark:text-blue-400 hover:underline">
          {copy.backHome}
        </Link>
      </div>
    </div>
  );
}
