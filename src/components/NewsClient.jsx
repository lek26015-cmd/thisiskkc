"use client";

import { NEWS_BRIEFS } from "../data/kkcData";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";

export default function NewsClient() {
  const { setUtilityModal } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10 space-y-6">
      <div className="bg-white dark:bg-kkc-card-dark rounded-3xl p-5 md:p-7 shadow-sm border border-slate-200/70 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-1.5">
          <KkcIcon name="megaphone" className="w-6 h-6" />
          <span className="font-display text-xs font-extrabold tracking-widest text-kkc-orange">
            KKC DAILY BRIEF
          </span>
        </div>
        <h1 className="text-2xl md:text-4xl font-bold text-kkc-navy dark:text-white">
          ข่าวสั้นขอนแก่น อ่านจบใน 1 นาที
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          คัดเฉพาะเรื่องที่คนขอนแก่นต้องรู้ ไม่มีโฆษณา AdSense เด้งบังหน้าจอ
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          <button
            type="button"
            onClick={() => setUtilityModal("weather")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-kkc-ice dark:bg-slate-800 hover:bg-kkc-orange hover:text-white text-xs font-semibold transition cursor-pointer"
          >
            <KkcIcon name="sun" className="w-4 h-4" /> อากาศ & PM2.5 ขอนแก่น
          </button>
          <button
            type="button"
            onClick={() => setUtilityModal("oil")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-kkc-ice dark:bg-slate-800 hover:bg-kkc-orange hover:text-white text-xs font-semibold transition cursor-pointer"
          >
            <KkcIcon name="fuel" className="w-4 h-4" /> ราคาน้ำมันขอนแก่น
          </button>
          <button
            type="button"
            onClick={() => setUtilityModal("lottery")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-kkc-ice dark:bg-slate-800 hover:bg-kkc-orange hover:text-white text-xs font-semibold transition cursor-pointer"
          >
            <KkcIcon name="ticket" className="w-4 h-4" /> ตรวจสลากกินแบ่งฯ
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {NEWS_BRIEFS.map((n) => (
          <article
            key={n.id}
            className="bg-white dark:bg-kkc-card-dark rounded-3xl p-5 md:p-6 shadow-sm border border-slate-200/80 dark:border-slate-800"
          >
            <div className="flex items-center justify-between gap-2 text-xs mb-2">
              <span className="px-3 py-1 rounded-full bg-blue-100/80 dark:bg-blue-500/20 text-kkc-blue dark:text-blue-300 font-bold">
                {n.category}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <KkcIcon name="clock" className="w-3.5 h-3.5" /> {n.publishedAt} • {n.readTime}
              </span>
            </div>
            <h2 className="text-lg md:text-xl font-bold text-kkc-navy dark:text-white mb-2">{n.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">{n.summary}</p>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 bg-kkc-ice/60 dark:bg-kkc-dark rounded-2xl p-4">
              {n.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="text-kkc-orange font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
