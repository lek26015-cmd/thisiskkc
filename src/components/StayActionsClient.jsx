"use client";

import { useApp } from "../context/AppContext";

export default function StayActionsClient({ stayName }) {
  const { showToast } = useApp();

  return (
    <div className="space-y-2.5">
      <button
        type="button"
        onClick={() => showToast(`กำลังเปิดห้องแชต LINE จองตรง ${stayName}`)}
        className="w-full py-3 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white font-semibold text-sm shadow-md shadow-kkc-orange/25 cursor-pointer"
      >
        จองตรงผ่าน LINE ที่พัก
      </button>
      <button
        type="button"
        onClick={() => showToast(`กำลังเช็กราคา ${stayName} บน Agoda / Booking`)}
        className="w-full py-3 rounded-full bg-white dark:bg-kkc-card-dark border border-slate-200 dark:border-slate-700 font-semibold text-sm cursor-pointer"
      >
        เทียบราคา Agoda / Booking
      </button>
    </div>
  );
}
