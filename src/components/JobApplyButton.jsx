"use client";

import { useApp } from "../context/AppContext";

export default function JobApplyButton({ job }) {
  const { setApplyJob, showToast } = useApp();

  return (
    <div className="flex flex-wrap gap-2.5">
      <button
        type="button"
        onClick={() => setApplyJob(job)}
        className="px-6 py-3 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white font-semibold text-sm shadow-md shadow-kkc-orange/25 cursor-pointer"
      >
        สมัครงานตำแหน่งนี้ใน 1 คลิก
      </button>
      <button
        type="button"
        onClick={() => showToast(`คัดลอกลิงก์งาน "${job.title}" สำหรับแชร์ใน LINE แล้ว`)}
        className="px-5 py-3 rounded-full bg-kkc-ice dark:bg-slate-800 font-semibold text-sm cursor-pointer"
      >
        แชร์งานนี้ให้เพื่อน
      </button>
    </div>
  );
}
