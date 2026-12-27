"use client";

import Link from "next/link";
import { useApp } from "../context/AppContext";
import { ADMIN_EMAIL } from "../lib/firebase";
import KkcIcon from "./KkcIcon";

export default function AdminClient() {
  const { user, setAuthModalOpen, pendingSubmissions, approveSubmission, rejectSubmission, cafes, approvedAds } =
    useApp();

  if (!user?.isAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 md:py-16">
        <div className="rounded-[32px] bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 shadow-xl p-6 md:p-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-kkc-navy text-white mx-auto grid place-items-center shadow-md">
            <KkcIcon name="user" className="w-8 h-8 text-white" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange text-[11px] font-bold">
            ADMIN ACCESS ONLY
          </span>
          <h1 className="text-xl md:text-2xl font-bold text-kkc-navy dark:text-white">
            สงวนสิทธิ์เฉพาะผู้ดูแลระบบ (Admin)
          </h1>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            กรุณาเข้าสู่ระบบด้วยบัญชีแอดมิน ({ADMIN_EMAIL}) ผ่าน Google หรืออีเมล เพื่อตรวจสอบยอดโอนเงิน สลิป ป้ายโฆษณา 3 ภาษา รีวิว และร้านคาเฟ่บนฐานข้อมูลจริง
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="w-full py-3.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-sm font-bold shadow-lg shadow-kkc-orange/25 active:scale-[0.98] transition cursor-pointer"
          >
            เข้าสู่ระบบแอดมิน ({ADMIN_EMAIL}) →
          </button>
          <div>
            <Link href="/" className="text-xs font-bold text-slate-400 hover:text-kkc-navy dark:hover:text-white">
              ← กลับหน้าหลัก
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-10 space-y-6">
      <div className="bg-kkc-navy text-white rounded-3xl p-6 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-kkc-orange text-xs font-bold mb-2">
            ADMIN MODERATION & PAYMENT QUEUE
          </span>
          <h1 className="text-2xl md:text-3xl font-bold">ระบบตรวจสอบรายการ & สลิปโฆษณา</h1>
          <p className="text-xs md:text-sm text-blue-100 mt-1">
            ตรวจสอบยอดโอนเงิน ข้อความบนป้ายโฆษณา ร้านคาเฟ่ และแพลนเที่ยวก่อนอนุมัติปล่อยขึ้นเว็บจริง
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <div className="px-3.5 py-2.5 rounded-2xl bg-white/10 text-center">
            <strong className="block font-display text-2xl text-kkc-orange leading-none">
              {pendingSubmissions.length}
            </strong>
            <span className="text-[11px] text-blue-100">รอตรวจ</span>
          </div>
          <div className="px-3.5 py-2.5 rounded-2xl bg-white/10 text-center">
            <strong className="block font-display text-2xl text-emerald-300 leading-none">
              {approvedAds.length}
            </strong>
            <span className="text-[11px] text-blue-100">ป้ายออนไลน์</span>
          </div>
          <div className="px-3.5 py-2.5 rounded-2xl bg-white/10 text-center">
            <strong className="block font-display text-2xl text-white leading-none">{cafes.length}</strong>
            <span className="text-[11px] text-blue-100">คาเฟ่</span>
          </div>
        </div>
      </div>

      {pendingSubmissions.length === 0 ? (
        <div className="bg-white dark:bg-kkc-card-dark rounded-3xl p-10 text-center border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-kkc-ice dark:bg-slate-800 mx-auto grid place-items-center">
            <KkcIcon name="megaphone" className="w-7 h-7" />
          </div>
          <h2 className="font-bold text-lg text-kkc-navy dark:text-white">ไม่มีรายการรอตรวจสอบ</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            เมื่อผู้ลงโฆษณาแจ้งโอนเงิน หรือสมาชิกส่งร้านคาเฟ่/แพลนเที่ยวเข้ามา รายการจะเด้งมาให้ตรวจที่นี่
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Link
              href="/advertise"
              className="px-5 py-2.5 rounded-full bg-kkc-orange text-white text-xs font-bold"
            >
              ไปหน้าจองป้ายโฆษณา →
            </Link>
            <Link
              href="/cafes"
              className="px-5 py-2.5 rounded-full bg-kkc-navy text-white text-xs font-bold"
            >
              ไปหน้าแผนที่คาเฟ่ →
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingSubmissions.map((item) => (
            <article
              key={item.id}
              className="bg-white dark:bg-kkc-card-dark rounded-3xl p-5 shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-col gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        item.kind === "ad"
                          ? "bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange"
                          : "bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300"
                      }`}
                    >
                      รอตรวจสอบ •{" "}
                      {item.kind === "ad"
                        ? "ป้ายโฆษณา & ยอดโอนเงิน"
                        : item.kind === "review"
                        ? "รีวิวโรงแรมใหม่"
                        : item.kind === "cafe"
                        ? "ร้านคาเฟ่ใหม่"
                        : item.kind === "trip"
                        ? "แพลนเที่ยวใหม่"
                        : "ประกาศงาน"}
                    </span>
                    <span className="text-xs text-slate-400">{item.submittedAt}</span>
                  </div>

                  <h2 className="font-bold text-lg text-kkc-navy dark:text-white">
                    {item.kind === "ad"
                      ? `${item.data.brandName} — ${item.data.headline}`
                      : item.kind === "review"
                      ? `${item.data.stayName} (${item.data.rating}/5 ดาว)`
                      : item.data.name || item.data.label || item.data.title}
                  </h2>

                  {item.kind === "ad" ? (
                    <div className="space-y-2 pt-1 text-xs">
                      {item.data.hasCustomArtwork && item.data.imagesByLang && (
                        <div className="grid grid-cols-3 gap-2 p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
                          {["th", "en", "zh"].map((lc) => {
                            const img =
                              item.data.imagesByLang[lc]?.desktop ||
                              item.data.imagesByLang[lc]?.mobile;
                            return (
                              <div key={lc} className="space-y-1">
                                <span className="block text-[10px] font-bold text-kkc-orange uppercase">
                                  ภาพป้าย {lc}
                                </span>
                                {img ? (
                                  <img
                                    src={img}
                                    alt={`Ad ${lc}`}
                                    className="w-full h-16 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
                                  />
                                ) : (
                                  <div className="w-full h-16 rounded-xl bg-slate-200/60 dark:bg-slate-800 grid place-items-center text-[10px] text-slate-400">
                                    ใช้ภาพ TH
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                      {item.data.copyByLang ? (
                        <div className="space-y-1 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
                          <span className="block text-[10px] font-bold text-kkc-orange uppercase">
                            ข้อความบนป้าย 3 ภาษา (TH / EN / 中文)
                          </span>
                          <p>
                            <strong>TH:</strong> {item.data.copyByLang.th?.headline} —{" "}
                            <span className="text-slate-500">{item.data.copyByLang.th?.subtext}</span>
                          </p>
                          <p>
                            <strong>EN:</strong> {item.data.copyByLang.en?.headline} —{" "}
                            <span className="text-slate-500">{item.data.copyByLang.en?.subtext}</span>
                          </p>
                          <p>
                            <strong>中文:</strong> {item.data.copyByLang.zh?.headline} —{" "}
                            <span className="text-slate-500">{item.data.copyByLang.zh?.subtext}</span>
                          </p>
                        </div>
                      ) : (
                        <p className="text-slate-600 dark:text-slate-300">
                          <strong>ข้อความบนป้าย:</strong> {item.data.subtext}
                        </p>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 rounded-2xl bg-kkc-ice dark:bg-kkc-dark">
                        <div>
                          <span className="text-slate-400 block">ตำแหน่ง & ขนาดป้าย</span>
                          <strong>{item.data.slotName}</strong>
                          <span className="block text-[11px] text-slate-500">
                            เว็บ {item.data.desktopSize} • มือถือ {item.data.mobileSize}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">ยอดโอน & หลักฐานสลิป</span>
                          <strong className="text-kkc-orange font-display text-base">
                            ฿{item.data.amount?.toLocaleString()}
                          </strong>{" "}
                          <span className="text-slate-500">({item.data.durationLabel})</span>
                          <span className="block text-[11px] text-slate-500">
                            สลิป: {item.data.slipName} • {item.data.transferRef}
                          </span>
                        </div>
                      </div>
                      {item.data.slipPreview && (
                        <img
                          src={item.data.slipPreview}
                          alt="สลิปโอนเงิน"
                          className="max-h-40 rounded-2xl border border-slate-200 dark:border-slate-700 object-contain"
                        />
                      )}
                    </div>
                  ) : item.kind === "review" ? (
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      <strong>{item.data.tripType}</strong> • &ldquo;{item.data.comment}&rdquo;
                    </p>
                  ) : (
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {item.kind === "trip"
                        ? `${item.data.duration} • ${item.data.stops?.length || 0} จุดแวะเที่ยว`
                        : `โซน${item.data.zone} • ${item.data.signature || item.data.salaryText}${
                            item.data.lat ? ` • พิกัด ${item.data.lat}, ${item.data.lng}` : ""
                          }`}
                    </p>
                  )}

                  <p className="text-[11px] text-slate-400">
                    ส่งโดย: <strong>{item.submittedBy}</strong> ({item.submittedEmail})
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => rejectSubmission(item.id)}
                    className="px-4 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-red-50 hover:text-red-600 text-xs font-bold transition cursor-pointer"
                  >
                    ✕ ปฏิเสธ
                  </button>
                  <button
                    type="button"
                    onClick={() => approveSubmission(item.id)}
                    className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm active:scale-95 transition cursor-pointer"
                  >
                    {item.kind === "ad" ? "✓ ยืนยันเงิน & ปล่อยป้ายขึ้นเว็บ" : "✓ อนุมัติขึ้นเว็บ"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
