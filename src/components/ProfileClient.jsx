"use client";

import Link from "next/link";
import { useApp } from "../context/AppContext";
import { KKC_STAYS, EVENTS_LIST } from "../data/kkcData";
import KkcIcon from "./KkcIcon";

export default function ProfileClient() {
  const { user, logout, setAuthModalOpen, savedEvents, savedStays, pendingSubmissions, lang } = useApp();

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-14 text-center space-y-5">
        <div className="w-20 h-20 rounded-full bg-white dark:bg-kkc-card-dark shadow-md border border-slate-200 dark:border-slate-800 mx-auto grid place-items-center">
          <KkcIcon name="user" className="w-10 h-10" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-kkc-navy dark:text-white">
            {lang === "en" ? "Sign in to Thisiskkc" : lang === "zh" ? "登录 Thisiskkc" : "เข้าสู่ระบบ Thisiskkc"}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {lang === "en"
              ? "Save your favorite Khon Kaen stays, events, and cafe pins"
              : lang === "zh"
              ? "收藏您喜爱的孔敬住宿、活动与咖啡馆"
              : "บันทึกที่พักขอนแก่น อีเวนต์ และจัดการร้านคาเฟ่ของคุณ"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAuthModalOpen(true)}
          className="px-7 py-3 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white font-bold text-sm shadow-md shadow-kkc-orange/25 active:scale-95 transition cursor-pointer"
        >
          {lang === "en" ? "Sign In / Sign Up" : lang === "zh" ? "登录 / 注册" : "เข้าสู่ระบบ / สมัครสมาชิก"}
        </button>
      </div>
    );
  }

  const savedStayItems = KKC_STAYS.filter((s) => savedStays.has(s.id));
  const savedEventItems = EVENTS_LIST.filter((e) => savedEvents.has(e.id));

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 md:py-10 space-y-6">
      <div className="bg-white dark:bg-kkc-card-dark rounded-3xl p-6 shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-kkc-orange to-kkc-navy text-white font-display font-extrabold text-2xl grid place-items-center shadow-md shrink-0">
            {user.name.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange text-[11px] font-bold mb-1">
              {user.role === "partner" ? "KKC Partner" : "KKC Traveler"} • {user.provider}
            </span>
            <h1 className="text-xl font-bold text-kkc-navy dark:text-white">{user.name}</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={logout}
          className="px-5 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-red-50 hover:text-red-600 text-xs font-bold transition cursor-pointer"
        >
          {lang === "en" ? "Sign Out" : lang === "zh" ? "退出登录" : "ออกจากระบบ"}
        </button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/cafes"
          className="p-4 rounded-3xl bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 hover:border-kkc-orange transition flex items-center gap-3"
        >
          <span className="w-11 h-11 rounded-2xl bg-kkc-ice dark:bg-slate-800 grid place-items-center shrink-0">
            <KkcIcon name="cafe" className="w-6 h-6" />
          </span>
          <div>
            <strong className="block text-sm">เพิ่มร้านคาเฟ่</strong>
            <span className="text-xs text-slate-400">ปักหมุดฟรี</span>
          </div>
        </Link>
        <Link
          href="/trip"
          className="p-4 rounded-3xl bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 hover:border-kkc-orange transition flex items-center gap-3"
        >
          <span className="w-11 h-11 rounded-2xl bg-kkc-ice dark:bg-slate-800 grid place-items-center shrink-0">
            <KkcIcon name="map-pin" className="w-6 h-6" />
          </span>
          <div>
            <strong className="block text-sm">จัดทริปขอนแก่น</strong>
            <span className="text-xs text-slate-400">ส่งให้เพื่อนใน LINE</span>
          </div>
        </Link>
      </div>

      {/* Admin Queue Shortcut & My Pending Submissions */}
      <div className="bg-white dark:bg-kkc-card-dark rounded-3xl p-5 shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <strong className="block text-sm text-kkc-navy dark:text-white">
            ระบบตรวจสอบรายการ (Admin Review)
          </strong>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            มีรายการรอแอดมินอนุมัติ {pendingSubmissions.length} รายการ
          </span>
        </div>
        <Link
          href="/admin"
          className="px-4 py-2 rounded-full bg-kkc-navy hover:bg-kkc-orange dark:bg-kkc-orange text-white text-xs font-bold transition"
        >
          เปิดหน้าแอดมิน ({pendingSubmissions.length}) →
        </Link>
      </div>

      {/* Saved Items Summary */}
      <div className="bg-white dark:bg-kkc-card-dark rounded-3xl p-5 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-3">
        <h2 className="font-bold text-base">รายการที่บันทึกไว้ ({savedStayItems.length + savedEventItems.length})</h2>
        {savedStayItems.length === 0 && savedEventItems.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ยังไม่มีรายการที่บันทึกไว้ ลองสำรวจ{" "}
            <Link href="/stays" className="text-kkc-orange font-semibold underline">
              ที่พักขอนแก่น
            </Link>{" "}
            หรือ{" "}
            <Link href="/events" className="text-kkc-orange font-semibold underline">
              อีเวนต์ขอนแก่น
            </Link>
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {savedStayItems.map((s) => (
              <Link
                key={s.id}
                href={`/stays/${s.id}`}
                className="flex items-center gap-3 p-2.5 rounded-2xl bg-kkc-ice dark:bg-kkc-dark"
              >
                <img src={s.image} alt={s.name} className="w-14 h-12 rounded-xl object-cover" />
                <div className="min-w-0">
                  <strong className="block text-sm truncate">{s.name}</strong>
                  <span className="text-xs text-kkc-orange font-bold">฿{s.price.toLocaleString()}/คืน</span>
                </div>
              </Link>
            ))}
            {savedEventItems.map((e) => (
              <Link
                key={e.id}
                href="/events"
                className="flex items-center gap-3 p-2.5 rounded-2xl bg-kkc-ice dark:bg-kkc-dark"
              >
                <img src={e.image} alt={e.title} className="w-14 h-12 rounded-xl object-cover" />
                <div className="min-w-0">
                  <strong className="block text-sm truncate">{e.title}</strong>
                  <span className="text-xs text-slate-500">{e.dateText}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
