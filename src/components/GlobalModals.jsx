"use client";

import { useState } from "react";
import { useApp } from "../context/AppContext";
import KkcSelect from "./KkcSelect";

function ModalShell({ onClose, badge, title, subtitle, children }) {
  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-[70] bg-kkc-dark/70 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-sheet-up w-full md:max-w-lg bg-white dark:bg-kkc-card-dark text-kkc-navy dark:text-slate-50 border border-slate-200 dark:border-slate-700 rounded-t-3xl md:rounded-3xl p-5 md:p-6 max-h-[88dvh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange">
            {badge}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 grid place-items-center cursor-pointer"
          >
            ✕
          </button>
        </div>
        <h3 className="text-lg md:text-xl font-bold mb-1">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}

export default function GlobalModals() {
  const {
    applyJob,
    setApplyJob,
    postJobOpen,
    setPostJobOpen,
    submitForReview,
    utilityModal,
    setUtilityModal,
    showToast
  } = useApp();

  const [lotteryInput, setLotteryInput] = useState("");
  const [lotteryResult, setLotteryResult] = useState("");
  const [postJobType, setPostJobType] = useState("งานประจำ");

  const handleApplySubmit = (e) => {
    e.preventDefault();
    const title = applyJob?.title;
    setApplyJob(null);
    showToast(`ส่งใบสมัครตำแหน่ง "${title}" เรียบร้อยแล้ว!`);
  };

  const handlePostJobSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const salaryText = String(fd.get("salaryText") || "").trim();
    const numeric = parseInt(salaryText.replace(/[^0-9]/g, ""), 10) || 18000;
    const ok = await submitForReview("job", {
      id: `j-${Date.now()}`,
      day: "ใหม่",
      month: "วันนี้",
      title: String(fd.get("title") || "").trim(),
      company: String(fd.get("company") || "").trim(),
      verified: true,
      featured: true,
      zone: String(fd.get("zone") || "").trim(),
      type: String(fd.get("type") || "งานประจำ"),
      salaryMin: numeric,
      salaryText,
      tags: ["ประกาศใหม่", "สมัคร 1 คลิก"]
    });
    if (ok) setPostJobOpen(false);
  };

  const handleLotteryCheck = (e) => {
    e.preventDefault();
    const v = lotteryInput.trim();
    if (v === "458145") {
      setLotteryResult("🎉 ยินดีด้วย! ถูกรางวัลที่ 1 (6,000,000 บาท)");
    } else if (v.endsWith("59")) {
      setLotteryResult("🎉 ยินดีด้วย! ถูกเลขท้าย 2 ตัว (2,000 บาท)");
    } else {
      setLotteryResult("งวดนี้ยังไม่ถูกรางวัล ลองใหม่งวดหน้านะครับ");
    }
  };

  const rowCls =
    "flex justify-between p-3 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-sm";

  return (
    <>
      {applyJob && (
        <ModalShell
          onClose={() => setApplyJob(null)}
          badge="สมัครงานใน 1 คลิก"
          title={applyJob.title}
          subtitle={`${applyJob.company} • 📍 ${applyJob.zone} • ${applyJob.salaryText}`}
        >
          <form onSubmit={handleApplySubmit} className="space-y-3 mt-3">
            <input
              type="text"
              required
              placeholder="ชื่อ-นามสกุล *"
              className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="tel"
                required
                placeholder="เบอร์โทร *"
                className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
              />
              <input
                type="text"
                placeholder="LINE ID"
                className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
              />
            </div>
            <textarea
              rows={3}
              placeholder="แนะนำตัวสั้นๆ หรือลิงก์ Resume..."
              className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setApplyJob(null)}
                className="px-4 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-sm font-semibold cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-kkc-orange text-white text-sm font-semibold shadow-md shadow-kkc-orange/25 cursor-pointer"
              >
                ส่งใบสมัครเลย
              </button>
            </div>
          </form>
        </ModalShell>
      )}

      {postJobOpen && (
        <ModalShell
          onClose={() => setPostJobOpen(false)}
          badge="SELF-SERVE JOB POST"
          title="ลงประกาศรับสมัครงานขอนแก่นฟรี"
          subtitle="ขึ้นหน้าเว็บทันที ไม่ต้องรอแอดมินอนุมัติ"
        >
          <form onSubmit={handlePostJobSubmit} className="space-y-3 mt-2">
            <input
              type="text"
              name="title"
              required
              placeholder="ตำแหน่งงาน เช่น Barista / พนักงานขาย *"
              className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                name="company"
                required
                placeholder="ชื่อบริษัท / ร้านค้า *"
                className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
              />
              <input
                type="text"
                name="zone"
                required
                placeholder="โซน เช่น กังสดาล, ขอนแก่น *"
                className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <KkcSelect
                name="type"
                value={postJobType}
                onChange={setPostJobType}
                ariaLabel="ประเภทงาน"
                options={["งานประจำ", "พาร์ทไทม์", "งาน มข. / ราชการ", "ฝึกงาน"]}
              />
              <input
                type="text"
                name="salaryText"
                required
                placeholder="เงินเดือน เช่น 18,000 - 25,000 บาท *"
                className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPostJobOpen(false)}
                className="px-4 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-sm font-semibold cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-kkc-orange text-white text-sm font-semibold shadow-md shadow-kkc-orange/25 cursor-pointer"
              >
                เผยแพร่งานทันที
              </button>
            </div>
          </form>
        </ModalShell>
      )}

      {utilityModal && (
        <ModalShell
          onClose={() => {
            setUtilityModal(null);
            setLotteryResult("");
          }}
          badge={
            utilityModal === "sponsor"
              ? "FOR KHON KAEN BUSINESSES"
              : utilityModal === "lottery"
              ? "ตรวจสลากกินแบ่งฯ"
              : utilityModal === "oil"
              ? "ราคาน้ำมันขอนแก่น"
              : "KKC LIVE RADAR"
          }
          title={
            utilityModal === "sponsor"
              ? "ลงโฆษณา / ฝากที่พักขอนแก่นกับ Thisiskkc"
              : utilityModal === "lottery"
              ? "ตรวจสลากฯ ไว ไม่มีโฆษณาเด้ง"
              : utilityModal === "oil"
              ? "ราคาน้ำมันวันนี้ (พื้นที่ขอนแก่น)"
              : "สภาพอากาศ & ฝุ่น PM2.5 ขอนแก่นวันนี้"
          }
        >
          <div className="space-y-2.5 mt-3">
            {utilityModal === "weather" && (
              <>
                <div className={rowCls}>
                  <span>อุณหภูมิขอนแก่น</span>
                  <strong>28°C (แจ่มใส)</strong>
                </div>
                <div className={rowCls}>
                  <span>PM2.5 เทศบาลนครขอนแก่น</span>
                  <strong className="text-emerald-600">22 µg/m³ (ดีมาก)</strong>
                </div>
                <div className={rowCls}>
                  <span>PM2.5 มหาวิทยาลัยขอนแก่น (มข.)</span>
                  <strong className="text-emerald-600">19 µg/m³ (ดีมาก)</strong>
                </div>
              </>
            )}
            {utilityModal === "oil" && (
              <>
                <div className={rowCls}>
                  <span>แก๊สโซฮอล์ 95</span>
                  <strong>36.15 บาท/ลิตร</strong>
                </div>
                <div className={rowCls}>
                  <span>แก๊สโซฮอล์ 91</span>
                  <strong>35.78 บาท/ลิตร</strong>
                </div>
                <div className={rowCls}>
                  <span>ดีเซล B7</span>
                  <strong>33.14 บาท/ลิตร</strong>
                </div>
              </>
            )}
            {utilityModal === "lottery" && (
              <>
                <div className={rowCls}>
                  <span>รางวัลที่ 1 (งวดล่าสุด)</span>
                  <strong className="text-kkc-orange">458145</strong>
                </div>
                <div className={rowCls}>
                  <span>เลขท้าย 2 ตัว</span>
                  <strong>59</strong>
                </div>
                <form onSubmit={handleLotteryCheck} className="flex gap-2 pt-1">
                  <input
                    type="text"
                    maxLength={6}
                    value={lotteryInput}
                    onChange={(e) => setLotteryInput(e.target.value)}
                    placeholder="กรอกเลข 6 หลัก เช่น 458145"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-kkc-orange text-white text-sm font-semibold cursor-pointer"
                  >
                    ตรวจเลย
                  </button>
                </form>
                {lotteryResult && <p className="text-sm font-semibold text-kkc-orange">{lotteryResult}</p>}
              </>
            )}
            {utilityModal === "sponsor" && (
              <>
                <div className={rowCls}>
                  <span>ปักหมุดหางาน 2.0 (14 วัน)</span>
                  <strong>฿299</strong>
                </div>
                <div className={rowCls}>
                  <span>ลิสต์ที่พักขอนแก่น + ปุ่มจองตรง LINE</span>
                  <strong>฿1,500 / ปี</strong>
                </div>
                <div className={rowCls}>
                  <span>Native Spotlight (Web + TikTok + IG)</span>
                  <strong>฿3,900</strong>
                </div>
                <div className={rowCls}>
                  <span>ติดต่อทีมงาน (ออกใบกำกับภาษีได้)</span>
                  <strong>LINE: @thisiskkc</strong>
                </div>
              </>
            )}
          </div>
        </ModalShell>
      )}
    </>
  );
}
