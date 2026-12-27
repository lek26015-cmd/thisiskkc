"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "../context/AppContext";
import GlobalModals from "./GlobalModals";
import AuthModal from "./AuthModal";
import KkcIcon from "./KkcIcon";
import PageTransition from "./PageTransition";
import InstallAppBanner from "./InstallAppBanner";
import CookieConsent from "./CookieConsent";
import PopupAdModal from "./PopupAdModal";

export default function SiteShell({ children }) {
  const { darkMode, toggleDarkMode, lang, setLang, t, user, setAuthModalOpen, setUtilityModal, toast } =
    useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const navLinkClass = (href) =>
    isActive(href)
      ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-kkc-orange text-white text-sm font-semibold shadow-sm shadow-kkc-orange/30 transition"
      : "px-3.5 py-2 rounded-full text-sm font-medium text-kkc-navy dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 transition";

  const bottomLinkClass = (href) =>
    `relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-200 active:scale-90 ${
      isActive(href)
        ? "bg-kkc-orange text-white shadow-md shadow-kkc-orange/40 scale-105"
        : "text-slate-300 hover:text-white"
    }`;

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Sticky Clean Brand Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-kkc-card-dark/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-[0_2px_12px_rgba(18,49,91,0.04)]">
        <div className="max-w-6xl mx-auto px-4 h-[60px] md:h-[72px] flex items-center justify-between gap-3">
          <Link href="/" className="inline-flex items-center gap-2 shrink-0" aria-label="Thisiskkc หน้าแรก">
            <img src="/assets/logo-duotone.png" alt="Thisiskkc Logo" className="h-9 md:h-11 w-auto object-contain dark:hidden" />
            <img src="/assets/logo-white.png" alt="Thisiskkc Logo" className="h-9 md:h-11 w-auto object-contain hidden dark:block" />
            <span className="font-display font-extrabold text-[1.35rem] md:text-2xl tracking-tight whitespace-nowrap">
              <span className="text-kkc-navy dark:text-white">Thisis</span>
              <span className="text-kkc-orange">kkc</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="เมนูหลัก">
            <Link href="/" className={navLinkClass("/")}>
              {t("navHome")}
            </Link>
            <Link href="/stays" className={navLinkClass("/stays")}>
              {t("navStays")}
            </Link>
            <Link href="/trip" className={navLinkClass("/trip")}>
              {t("navTrip")}
            </Link>
            <Link href="/districts" className={navLinkClass("/districts")}>
              ต่างอำเภอ
            </Link>
            <Link href="/cafes" className={navLinkClass("/cafes")}>
              {t("navCafes")}
            </Link>
            <Link href="/kkc-airport" className={navLinkClass("/kkc-airport")}>
              {t("navTransport")}
            </Link>
            <Link href="/events" className={navLinkClass("/events")}>
              {t("navEvents")}
            </Link>
          </nav>

          <div className="flex items-center gap-1.5 md:gap-2">
            {/* 3-Language Pill Switcher: TH | EN | 中文 */}
            <div
              className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200/80 dark:border-slate-700"
              role="group"
              aria-label="เปลี่ยนภาษา"
            >
              {[
                { code: "th", label: "TH" },
                { code: "en", label: "EN" },
                { code: "zh", label: "中文" }
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`whitespace-nowrap px-1.5 md:px-2 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                    lang === item.code
                      ? "bg-kkc-navy text-white dark:bg-kkc-orange shadow-xs"
                      : "text-slate-500 dark:text-slate-400 hover:text-kkc-navy dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="สลับโหมดมืด/สว่าง"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 grid place-items-center transition cursor-pointer"
            >
              <KkcIcon name={darkMode ? "sun" : "moon"} className="w-4.5 h-4.5" />
            </button>

            {user ? (
              <Link
                href="/profile"
                aria-label="โปรไฟล์สมาชิก"
                className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-kkc-orange to-kkc-navy text-white font-display font-extrabold text-sm grid place-items-center shadow-sm active:scale-95 transition"
                title={user.name}
              >
                {user.name.slice(0, 1).toUpperCase()}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                aria-label="เข้าสู่ระบบ"
                className="inline-flex items-center gap-1.5 h-9 md:h-10 px-2.5 md:px-4 rounded-full bg-kkc-navy hover:bg-kkc-orange dark:bg-kkc-orange text-white text-xs font-bold shadow-xs active:scale-95 transition cursor-pointer"
              >
                <KkcIcon name="user" className="w-4 h-4 text-white" />
                <span className="hidden md:inline">
                  {lang === "en" ? "Sign In" : lang === "zh" ? "登录" : "เข้าสู่ระบบ"}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="เปิดเมนู"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 grid place-items-center cursor-pointer"
            >
              <KkcIcon name={mobileMenuOpen ? "close" : "menu"} className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden px-4 pb-4 pt-2 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-kkc-card-dark flex flex-col gap-1">
            {[
              { href: "/", label: "หน้าหลัก", icon: "home" },
              { href: "/stays", label: "ที่พักขอนแก่น (KKC Stays)", icon: "bed" },
              { href: "/trip", label: "ขอนแก่น เที่ยวไหนดี? (แพลนเที่ยว)", icon: "map-pin" },
              { href: "/districts", label: "เที่ยวต่างอำเภอ (ภูผาม่าน / อุบลรัตน์ / ภูเวียง)", icon: "car" },
              { href: "/cafes", label: "แผนที่คาเฟ่ขอนแก่น (+ เพิ่มร้านฟรี)", icon: "cafe" },
              { href: "/kkc-airport", label: "การเดินทาง: บขส. 3 / สนามบิน KKC / รถไฟ", icon: "bus" },
              { href: "/events", label: "อีเวนต์ขอนแก่นช่วงนี้", icon: "calendar" },
              { href: "/zones", label: "โซนเด็ดน่าเช็กอิน", icon: "food" }
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-semibold hover:bg-kkc-ice dark:hover:bg-slate-800"
              >
                <KkcIcon name={item.icon} className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setInstallGuideOpen(true);
              }}
              className="mt-1 flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-semibold bg-kkc-ice dark:bg-slate-800 text-kkc-navy dark:text-white cursor-pointer"
            >
              <img
                src="/assets/app-icon-192.png"
                alt="Thisiskkc Icon"
                className="w-6 h-6 rounded-md object-cover shrink-0"
              />
              <span>
                {lang === "en"
                  ? "Pin to Home Screen (App Icon)"
                  : lang === "zh"
                  ? "添加到手机桌面快捷方式"
                  : "ปักเว็บเป็นทางลัดในมือถือ"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setUtilityModal("sponsor");
              }}
              className="mt-2 w-full py-2.5 rounded-full bg-kkc-orange text-white font-semibold shadow-md shadow-kkc-orange/25 cursor-pointer"
            >
              + ฝากที่พัก / โปรโมตร้านกับ Thisiskkc
            </button>
          </div>
        )}
      </header>

      <CookieConsent />
      <InstallAppBanner
        externalOpen={installGuideOpen}
        onExternalClose={() => setInstallGuideOpen(false)}
      />

      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>

      {/* Footer */}
      <footer className="mt-8 bg-kkc-navy text-slate-300 border-t-4 border-kkc-orange">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src="/assets/logo-white.png" alt="Thisiskkc" className="h-10 w-auto object-contain" />
            <div>
              <div className="font-display font-extrabold text-xl leading-none">
                <span className="text-white">Thisis</span>
                <span className="text-kkc-orange">kkc</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{t("footerDesc")}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setUtilityModal("sponsor")}
              className="px-4 py-2 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white font-semibold cursor-pointer"
            >
              {t("partnerBtn")}
            </button>
            <Link href="/stays" className="px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
              {t("navStays")}
            </Link>
            <Link href="/trip" className="px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
              {t("navTrip")}
            </Link>
            <Link href="/cafes" className="px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
              {t("navCafes")}
            </Link>
            <Link href="/kkc-airport" className="px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
              {t("navTransport")}
            </Link>
            <Link href="/privacy" className="px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
              {lang === "en" ? "PDPA & Privacy" : lang === "zh" ? "PDPA 隐私政策" : "PDPA & ความเป็นส่วนตัว"}
            </Link>
            <Link href="/terms" className="px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
              {lang === "en" ? "Terms of Use" : lang === "zh" ? "使用条款" : "เงื่อนไขการใช้เว็บ"}
            </Link>
            <Link href="/cookies" className="px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
              {lang === "en" ? "Cookies" : lang === "zh" ? "Cookie 设置" : "ตั้งค่าคุกกี้"}
            </Link>
            <span className="text-slate-400 ml-1">© 2026 Thisiskkc</span>
          </div>
        </div>
      </footer>

      {/* Floating Pill Mobile Bottom Dock (z-40 so all modals z-[70] always sit cleanly above) */}
      <nav
        className="md:hidden fixed bottom-[calc(14px+env(safe-area-inset-bottom,0px))] left-1/2 -translate-x-1/2 z-40 flex items-center justify-between gap-1.5 w-[min(330px,calc(100vw-2rem))] bg-kkc-navy/95 dark:bg-[#0F172A]/95 backdrop-blur-xl border border-white/10 rounded-full px-2.5 py-2 shadow-[0_14px_34px_rgba(18,49,91,0.38)]"
        aria-label="แถบนำทางมือถือ"
      >
        <Link href="/" className={bottomLinkClass("/")} aria-label="หน้าแรก" title="หน้าแรก">
          <KkcIcon name="home" className="w-5.5 h-5.5 text-white" />
        </Link>
        <Link href="/stays" className={bottomLinkClass("/stays")} aria-label="ที่พักขอนแก่น" title="ที่พักขอนแก่น">
          <KkcIcon name="bed" className="w-5.5 h-5.5 text-white" />
        </Link>
        <Link href="/trip" className={bottomLinkClass("/trip")} aria-label="เที่ยวไหนดี" title="เที่ยวไหนดี">
          <KkcIcon name="map-pin" className="w-5.5 h-5.5 text-white" />
        </Link>
        <Link href="/cafes" className={bottomLinkClass("/cafes")} aria-label="แผนที่คาเฟ่" title="แผนที่คาเฟ่">
          <KkcIcon name="cafe" className="w-5.5 h-5.5 text-white" />
        </Link>
        <Link href="/kkc-airport" className={bottomLinkClass("/kkc-airport")} aria-label="การเดินทาง" title="การเดินทาง">
          <KkcIcon name="bus" className="w-5.5 h-5.5 text-white" />
        </Link>
      </nav>

      <PopupAdModal />
      <GlobalModals />
      <AuthModal />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed left-4 right-4 md:left-auto md:right-5 bottom-[calc(92px+env(safe-area-inset-bottom,0px))] md:bottom-5 z-[80] bg-kkc-navy text-white border-l-4 border-kkc-orange px-4 py-3 rounded-2xl shadow-2xl text-sm md:max-w-sm"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
