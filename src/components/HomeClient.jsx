"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KKC_STAYS } from "../data/kkcData";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";
import Reveal from "./Reveal";
import AdBannerSlot from "./AdBannerSlot";
import CarRentalAdBanner from "./CarRentalAdBanner";

export default function HomeClient() {
  const { t } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [stayZone, setStayZone] = useState("all");
  const router = useRouter();

  const COLLECTIONS = [
    { href: "/stays", label: t("colStays"), count: "6", image: "/assets/hotel-grand.jpg" },
    { href: "/trip", label: t("colTrip"), count: "3+", image: "/assets/hero-khonkaen.jpg" },
    { href: "/districts", label: "ต่างอำเภอ", count: "ภูผาม่าน", image: "/assets/zone-lake.jpg" },
    { href: "/cafes", label: t("colCafes"), count: "6+", image: "/assets/zone-cafe.jpg" },
    { href: "/kkc-airport", label: t("colTransport"), count: "บขส.3", image: "/assets/hotel-connect.jpg" },
    { href: "/events", label: t("colEvents"), count: "LIVE", image: "/assets/event-concert.jpg" }
  ];

  const filteredStays =
    stayZone === "all" ? KKC_STAYS : KKC_STAYS.filter((s) => s.zone === stayZone);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      router.push("/stays");
      return;
    }
    if (q.includes("คาเฟ่") || q.includes("กาแฟ")) router.push("/cafes");
    else if (q.includes("เที่ยว") || q.includes("แพลน")) router.push("/trip");
    else if (q.includes("บขส") || q.includes("สนามบิน")) router.push("/kkc-airport");
    else router.push(`/stays?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pt-5 pb-10 space-y-7">
      {/* Minimal Editorial Hero Greeting + Pill Search (Matching 2026 Travel App Reference) */}
      <section className="space-y-4 animate-fade-up">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-[2rem] md:text-5xl font-bold tracking-tight leading-[1.12] text-kkc-navy dark:text-white">
              <span className="font-display">
                This is <span className="text-kkc-orange">KKC.</span>
              </span>
            </h1>
            <p className="text-base md:text-xl font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
              {t("tagline")}
            </p>
          </div>
          <Link
            href="/cafes"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-kkc-card-dark border border-slate-200 dark:border-slate-700 text-xs font-semibold shadow-xs hover:border-kkc-orange transition"
          >
            <KkcIcon name="cafe" className="w-4 h-4" />
            <span>{t("openCafeMap")}</span>
          </Link>
        </div>

        {/* Clean White Search Pill with Circular Navy Action Button */}
        <form
          onSubmit={handleSearch}
          role="search"
          className="flex items-center gap-2 bg-white dark:bg-kkc-card-dark rounded-full p-1.5 pl-4 shadow-[0_8px_24px_rgba(18,49,91,0.06)] border border-slate-200/70 dark:border-slate-800 max-w-xl"
        >
          <KkcIcon name="search" className="w-4.5 h-4.5" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label="Search Thisiskkc"
            className="flex-1 min-w-0 bg-transparent outline-none text-base md:text-sm text-kkc-navy dark:text-white"
          />
          <button
            type="submit"
            aria-label="ค้นหา"
            className="w-10 h-10 rounded-full bg-kkc-navy dark:bg-kkc-orange text-white grid place-items-center shrink-0 active:scale-90 transition cursor-pointer"
          >
            <span className="text-sm font-bold">→</span>
          </button>
        </form>
      </section>

      {/* Circular Photo Collections Row (Image 2 Style) */}
      <section aria-label="หมวดหมู่แนะนำ">
        <div className="flex items-start gap-4 overflow-x-auto no-scrollbar pb-1">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.href}
              href={col.href}
              className="group flex flex-col items-center gap-1.5 shrink-0 w-[74px] md:w-24 text-center"
            >
              <div className="w-[70px] h-[70px] md:w-22 md:h-22 rounded-full p-0.5 bg-gradient-to-tr from-kkc-orange to-kkc-blue shadow-sm group-active:scale-95 transition">
                <img
                  src={col.image}
                  alt={col.label}
                  className="w-full h-full rounded-full object-cover border-2 border-white dark:border-kkc-dark group-hover:scale-105 transition duration-500"
                />
              </div>
              <strong className="text-xs font-bold text-kkc-navy dark:text-white leading-tight">
                {col.label}
              </strong>
              <span className="text-[10px] text-slate-400 leading-none">{col.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Tall Portrait Swipeable Showcase Cards — ที่พักขอนแก่น (Image 1 Left Phone Style!) */}
      <Reveal>
        <section className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg md:text-2xl font-bold text-kkc-navy dark:text-white">
              {t("staysTitle")}
            </h2>
            <Link href="/stays" className="text-xs md:text-sm font-semibold text-kkc-orange hover:underline">
              {t("seeAll")}
            </Link>
          </div>

          {/* Minimal Dark/White Zone Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {["all", "ในเมือง / เซ็นทรัล", "ใกล้ มข. / กังสดาล", "ใกล้สนามบิน KKC", "ริมบึงแก่นนคร"].map(
              (z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setStayZone(z)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold active:scale-95 transition cursor-pointer ${
                    stayZone === z
                      ? "bg-kkc-navy text-white dark:bg-kkc-orange shadow-sm"
                      : "bg-white dark:bg-kkc-card-dark text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800"
                  }`}
                >
                  {z === "all" ? t("all") : z.split(" /")[0]}
                </button>
              )
            )}
          </div>

          {/* Tall Portrait Cards with Frosted Glass CTA Pill */}
          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
            {filteredStays.map((stay) => (
              <Link
                key={stay.id}
                href={`/stays/${stay.id}`}
                className="group relative min-w-[275px] sm:min-w-[290px] md:min-w-[300px] aspect-[3/4] rounded-[30px] overflow-hidden snap-start shadow-lg shadow-kkc-navy/10 shrink-0"
              >
                <img
                  src={stay.image}
                  alt={stay.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/95 via-kkc-navy/25 to-transparent" />

                {/* Top Right Glass Price Pill */}
                <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-display font-bold text-xs">
                  ฿{stay.price.toLocaleString()}{t("perNight")}
                </span>

                {/* Bottom Overlay Info + Frosted Glass "ดูที่พัก" Pill with Circular White Arrow */}
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-3">
                  <div>
                    <span className="text-[11px] font-medium text-blue-200">{stay.zone}</span>
                    <h3 className="text-xl font-bold leading-tight mt-0.5 line-clamp-1">{stay.name}</h3>
                    <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-white/90">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-xs font-bold">
                        <KkcIcon name="star" className="w-3 h-3" /> {stay.rating}
                      </span>
                      <span className="text-white/75">{stay.reviews} {t("reviews")}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-full bg-kkc-navy/55 backdrop-blur-md border border-white/20 pl-5 pr-1.5 py-1.5">
                    <span className="text-xs font-semibold">{t("seeMore")}</span>
                    <span className="w-9 h-9 rounded-full bg-white text-kkc-navy grid place-items-center font-bold group-hover:bg-kkc-orange group-hover:text-white transition">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Sponsored Ad Banner Slot (Homepage Mid-Feed) */}
      <AdBannerSlot placement="home-leaderboard" />

      {/* Editorial 2-Column Asymmetric Photo Masonry — Explore KKC (Image 2 Left Phone Style!) */}
      <Reveal delay={80}>
        <section className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg md:text-2xl font-bold text-kkc-navy dark:text-white">{t("exploreTitle")}</h2>
            <Link href="/trip" className="text-xs md:text-sm font-semibold text-kkc-orange hover:underline">
              {t("planTrip")}
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[155px] md:auto-rows-[185px]">
            {/* Tall Feature Tile (row-span-2) */}
            <Link
              href="/trip"
              className="group relative row-span-2 rounded-[26px] overflow-hidden shadow-sm"
            >
              <img
                src="/assets/hero-khonkaen.jpg"
                alt={t("tileTrip")}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/90 via-transparent to-kkc-navy/35" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="text-[10px] font-bold tracking-wider uppercase opacity-90">ITINERARY</span>
                <span className="text-sm font-bold">↗</span>
              </div>
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <h3 className="text-xl md:text-2xl font-bold leading-tight">{t("tileTrip")}</h3>
              </div>
            </Link>

            {/* Square Tile 1: Cafe Map */}
            <Link
              href="/cafes"
              className="group relative rounded-[26px] overflow-hidden shadow-sm"
            >
              <img
                src="/assets/zone-cafe.jpg"
                alt={t("tileCafe")}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/90 via-transparent to-kkc-navy/30" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="text-[10px] font-bold tracking-wider uppercase opacity-90">CAFE MAP</span>
                <span className="text-sm font-bold">↗</span>
              </div>
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <h3 className="text-lg font-bold leading-tight">{t("tileCafe")}</h3>
              </div>
            </Link>

            {/* Square Tile 2: Outside Districts (Phu Pha Man / Ubolratana) */}
            <Link
              href="/districts"
              className="group relative rounded-[26px] overflow-hidden shadow-sm"
            >
              <img
                src="/assets/zone-lake.jpg"
                alt="เที่ยวต่างอำเภอขอนแก่น"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/90 via-transparent to-kkc-navy/30" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="text-[10px] font-bold tracking-wider uppercase opacity-90">DISTRICTS</span>
                <span className="text-sm font-bold">↗</span>
              </div>
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <h3 className="text-lg font-bold leading-tight">ต่างอำเภอ</h3>
              </div>
            </Link>

            {/* Square Tile 3: Arrival บขส. 3 / Airport */}
            <Link
              href="/kkc-airport"
              className="group relative rounded-[26px] overflow-hidden shadow-sm"
            >
              <img
                src="/assets/hotel-connect.jpg"
                alt={t("tileTransport")}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/90 via-transparent to-kkc-navy/30" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="text-[10px] font-bold tracking-wider uppercase opacity-90">TRANSPORT</span>
                <span className="text-sm font-bold">↗</span>
              </div>
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <h3 className="text-lg font-bold leading-tight">{t("tileTransport")}</h3>
              </div>
            </Link>

            {/* Square Tile 4: Events */}
            <Link
              href="/events"
              className="group relative rounded-[26px] overflow-hidden shadow-sm"
            >
              <img
                src="/assets/event-concert.jpg"
                alt={t("tileEvents")}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/90 via-transparent to-kkc-navy/30" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="text-[10px] font-bold tracking-wider uppercase opacity-90">EVENTS</span>
                <span className="text-sm font-bold">↗</span>
              </div>
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <h3 className="text-lg font-bold leading-tight">{t("tileEvents")}</h3>
              </div>
            </Link>

            {/* Square Tile 5: Isan Food */}
            <Link
              href="/zones"
              className="group relative col-span-2 md:col-span-2 rounded-[26px] overflow-hidden shadow-sm"
            >
              <img
                src="/assets/event-food.jpg"
                alt={t("tileFood")}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kkc-navy/90 via-transparent to-kkc-navy/30" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="text-[10px] font-bold tracking-wider uppercase opacity-90">LOCAL FOOD</span>
                <span className="text-sm font-bold">↗</span>
              </div>
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <h3 className="text-lg md:text-xl font-bold leading-tight">{t("tileFood")}</h3>
              </div>
            </Link>
          </div>
        </section>
      </Reveal>

      {/* Car Rental Sponsored Ad Banner */}
      <CarRentalAdBanner placement="home-bottom" />
    </div>
  );
}
