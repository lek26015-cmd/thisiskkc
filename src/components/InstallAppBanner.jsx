"use client";

import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";
import { COOKIE_CONSENT_KEY } from "./CookieConsent";

const DISMISS_KEY = "thisiskkc-install-cookie-v3";

/**
 * Compact, non-blocking cookie-style "Add to Home Screen" mini-bar (TH / EN / 中文).
 * Waits until CookieConsent is answered so the two floating bars never overlap.
 */
export default function InstallAppBanner({ externalOpen = false, onExternalClose }) {
  const { lang, showToast } = useApp();
  const [dismissed, setDismissed] = useState(false);
  const [cookieDone, setCookieDone] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [osTab, setOsTab] = useState("ios");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const standalone =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    setIsStandalone(standalone);

    const ua = window.navigator.userAgent || "";
    if (/android/i.test(ua)) setOsTab("android");
    else setOsTab("ios");

    const syncState = () => {
      try {
        setCookieDone(Boolean(localStorage.getItem(COOKIE_CONSENT_KEY)));
        if (localStorage.getItem(DISMISS_KEY) === "1") setDismissed(true);
      } catch {
        setCookieDone(true);
      }
    };
    syncState();

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("thisiskkc-cookie-updated", syncState);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("thisiskkc-cookie-updated", syncState);
    };
  }, []);

  useEffect(() => {
    if (externalOpen) {
      setDismissed(false);
      setCookieDone(true);
      setExpanded(true);
    }
  }, [externalOpen]);

  const handleDismiss = () => {
    setDismissed(true);
    setExpanded(false);
    if (onExternalClose) onExternalClose();
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore storage errors
    }
  };

  const handlePrimaryClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      if (outcome === "accepted") {
        showToast(
          lang === "en"
            ? "Thisiskkc added to your Home Screen!"
            : lang === "zh"
            ? "已将 Thisiskkc 添加到桌面！"
            : "ปัก Thisiskkc ลงหน้าจอมือถือเรียบร้อยแล้ว!"
        );
        handleDismiss();
      }
      return;
    }
    setExpanded((v) => !v);
  };

  if (isStandalone || dismissed || !cookieDone) return null;

  const copy =
    lang === "en"
      ? {
          title: "Pin Thisiskkc to Home Screen",
          sub: "Quick 1-tap access like an app",
          btn: deferredPrompt ? "Install" : expanded ? "Hide" : "How to Pin",
          iosTip: 'Safari: Tap Share (↗) → "Add to Home Screen" → "Add"',
          androidTip: 'Chrome: Tap Menu (⋮) → "Add to Home screen" → "Install"'
        }
      : lang === "zh"
      ? {
          title: "添加 Thisiskkc 到手机桌面",
          sub: "像 App 一样一键打开孔敬指南",
          btn: deferredPrompt ? "安装" : expanded ? "收起" : "怎么添加",
          iosTip: "Safari：点底部“分享 (↗)” → “添加到主屏幕” → “添加”",
          androidTip: "Chrome：点右上角菜单 (⋮) → “添加到主屏幕” → “安装”"
        }
      : {
          title: "ปัก Thisiskkc ไว้หน้าจอมือถือ",
          sub: "เปิดใช้งานไวเหมือนแอป ไม่ต้องโหลด",
          btn: deferredPrompt ? "ติดตั้ง" : expanded ? "ซ่อน" : "วิธีปัก",
          iosTip: 'Safari: แตะปุ่มแชร์ (↗) → "เพิ่มไปยังหน้าจอโฮม" → "เพิ่ม"',
          androidTip: 'Chrome: แตะเมนู (⋮) → "เพิ่มลงในหน้าจอหลัก" → "ติดตั้ง"'
        };

  return (
    <aside
      aria-label={copy.title}
      className="fixed left-3 right-3 md:left-auto md:right-4 bottom-[86px] md:bottom-4 z-[45] md:w-[360px] animate-sheet-up"
    >
      <div className="rounded-2xl bg-white/95 dark:bg-kkc-card-dark/95 backdrop-blur-md text-kkc-navy dark:text-slate-50 border border-slate-200/90 dark:border-slate-700/90 shadow-[0_10px_28px_rgba(18,49,91,0.16)] px-3 py-2.5">
        {/* Compact Cookie-Style Single Row */}
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/assets/app-icon-192.png"
              alt="Thisiskkc App Icon"
              className="w-9 h-9 rounded-[10px] shadow-xs ring-1 ring-black/10 shrink-0 object-cover"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold leading-tight truncate">{copy.title}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{copy.sub}</p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="px-3 py-1.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-[11px] font-bold shadow-xs active:scale-95 transition cursor-pointer whitespace-nowrap"
            >
              {copy.btn}
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="ปิด"
              className="w-7 h-7 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 grid place-items-center text-slate-400 hover:text-kkc-navy dark:hover:text-white cursor-pointer"
            >
              <KkcIcon name="close" className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Inline Ultra-Compact Expandable Tip (No Screen-Blocking Modal!) */}
        {expanded && (
          <div className="mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-kkc-ice dark:bg-kkc-dark">
              <button
                type="button"
                onClick={() => setOsTab("ios")}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition cursor-pointer ${
                  osTab === "ios"
                    ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                iPhone
              </button>
              <button
                type="button"
                onClick={() => setOsTab("android")}
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition cursor-pointer ${
                  osTab === "android"
                    ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                Android
              </button>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 font-medium">
              {osTab === "ios" ? copy.iosTip : copy.androidTip}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
