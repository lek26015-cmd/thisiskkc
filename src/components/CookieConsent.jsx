"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "../context/AppContext";

export const COOKIE_CONSENT_KEY = "thisiskkc-cookie-consent-v1";

/**
 * Compact, PDPA-friendly Cookie Consent mini-bar (TH / EN / 中文).
 * Coordinates with InstallAppBanner so they never overlap on mobile or desktop.
 */
export default function CookieConsent() {
  const { lang, showToast } = useApp();
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const saveConsent = (prefs, toastMsg) => {
    try {
      localStorage.setItem(
        COOKIE_CONSENT_KEY,
        JSON.stringify({
          necessary: true,
          analytics: prefs.analytics,
          marketing: prefs.marketing,
          updatedAt: new Date().toISOString()
        })
      );
      window.dispatchEvent(new Event("thisiskkc-cookie-updated"));
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    setShowSettings(false);
    showToast(toastMsg);
  };

  if (!visible) return null;

  const copy =
    lang === "en"
      ? {
          title: "Thisiskkc uses cookies (PDPA)",
          desc: "We use cookies to improve site performance, language settings, and hotel/car rental deals.",
          policy: "Cookie Policy",
          acceptAll: "Accept All",
          necessaryOnly: "Necessary Only",
          settings: "Settings",
          save: "Save Preferences",
          catNecessary: "Strictly Necessary (Always On)",
          catAnalytics: "Analytics & Performance",
          catMarketing: "Hotel & Car Rental Partner Deals",
          savedToast: "Cookie preferences saved."
        }
      : lang === "zh"
      ? {
          title: "Thisiskkc 使用 Cookie (PDPA)",
          desc: "我们使用 Cookie 以优化语言偏好、网站体验及酒店/租车优惠推荐。",
          policy: "Cookie 政策",
          acceptAll: "全部接受",
          necessaryOnly: "仅必要",
          settings: "设置",
          save: "保存偏好",
          catNecessary: "必要 Cookie（始终开启）",
          catAnalytics: "统计与性能分析",
          catMarketing: "酒店与租车合作优惠",
          savedToast: "已保存 Cookie 偏好设置"
        }
      : {
          title: "Thisiskkc ใช้คุกกี้เพื่อประสบการณ์ที่ดีขึ้น (PDPA)",
          desc: "เราใช้คุกกี้เพื่อจดจำภาษา วิเคราะห์การใช้งาน และแสดงดีลที่พัก/รถเช่าขอนแก่นที่ตรงใจคุณ",
          policy: "นโยบายคุกกี้",
          acceptAll: "ยอมรับทั้งหมด",
          necessaryOnly: "เฉพาะที่จำเป็น",
          settings: "ตั้งค่า",
          save: "บันทึกการตั้งค่า",
          catNecessary: "คุกกี้ที่จำเป็น (เปิดใช้งานตลอด)",
          catAnalytics: "คุกกี้วิเคราะห์และสถิติการใช้งาน",
          catMarketing: "คุกกี้ดีลพาร์ตเนอร์ที่พัก & รถเช่า",
          savedToast: "บันทึกการยินยอมคุกกี้เรียบร้อยแล้ว"
        };

  return (
    <aside
      aria-label={copy.title}
      className="fixed left-3 right-3 md:left-auto md:right-4 bottom-[86px] md:bottom-4 z-[48] md:w-[390px] animate-sheet-up"
    >
      <div className="rounded-2xl bg-white/97 dark:bg-kkc-card-dark/97 backdrop-blur-md text-kkc-navy dark:text-slate-50 border border-slate-200/90 dark:border-slate-700/90 shadow-[0_12px_32px_rgba(18,49,91,0.18)] p-3.5 space-y-2.5">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-bold text-kkc-navy dark:text-white">{copy.title}</h2>
            <Link
              href="/cookies"
              className="text-[11px] font-semibold text-kkc-orange hover:underline shrink-0"
            >
              {copy.policy} →
            </Link>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            {copy.desc}
          </p>
        </div>

        {showSettings && (
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 text-[11px]">
            <label className="flex items-center justify-between gap-2 opacity-75">
              <span className="font-semibold">{copy.catNecessary}</span>
              <input type="checkbox" checked disabled className="accent-kkc-orange" />
            </label>
            <label className="flex items-center justify-between gap-2 cursor-pointer">
              <span className="font-semibold">{copy.catAnalytics}</span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="accent-kkc-orange w-4 h-4 cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between gap-2 cursor-pointer">
              <span className="font-semibold">{copy.catMarketing}</span>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="accent-kkc-orange w-4 h-4 cursor-pointer"
              />
            </label>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-1.5 pt-0.5">
          <button
            type="button"
            onClick={() => setShowSettings((v) => !v)}
            className="px-2.5 py-1.5 rounded-full text-[11px] font-bold text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            {copy.settings}
          </button>
          <button
            type="button"
            onClick={() => saveConsent({ analytics: false, marketing: false }, copy.savedToast)}
            className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[11px] font-bold transition cursor-pointer"
          >
            {copy.necessaryOnly}
          </button>
          {showSettings ? (
            <button
              type="button"
              onClick={() => saveConsent({ analytics, marketing }, copy.savedToast)}
              className="px-3.5 py-1.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-[11px] font-bold shadow-xs active:scale-95 transition cursor-pointer"
            >
              {copy.save}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => saveConsent({ analytics: true, marketing: true }, copy.savedToast)}
              className="px-3.5 py-1.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-[11px] font-bold shadow-xs active:scale-95 transition cursor-pointer"
            >
              {copy.acceptAll}
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
