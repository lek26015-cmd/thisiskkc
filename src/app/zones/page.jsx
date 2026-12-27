import Link from "next/link";
import { HOT_ZONES } from "../../data/kkcData";
import KkcIcon from "../../components/KkcIcon";
import Reveal from "../../components/Reveal";

export const metadata = {
  title: "โซนเด็ดในขอนแก่น — คาเฟ่ ถนนคนเดิน บึงแก่นนคร ร้านอร่อย",
  description:
    "คู่มือสำรวจโซนยอดนิยมในเมืองขอนแก่น (KKC) ทั้งถนนคนเดินขอนแก่น, คาเฟ่กังสดาล & หลัง มข., สวนสาธารณะบึงแก่นนคร และร้านอาหารเด็ด"
};

export default function ZonesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10 space-y-6">
      <div className="bg-white dark:bg-kkc-card-dark rounded-3xl p-5 md:p-7 shadow-sm border border-slate-200/70 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-1.5">
          <KkcIcon name="map-pin" className="w-6 h-6" />
          <span className="font-display text-xs font-extrabold tracking-widest text-kkc-orange">
            KKC ZONE GUIDE
          </span>
        </div>
        <h1 className="text-2xl md:text-4xl font-bold text-kkc-navy dark:text-white">
          โซนเด็ดในขอนแก่นที่ต้องไปเช็กอิน
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          คัดพิกัดจริงโดยคนพื้นที่ขอนแก่น ทั้งกิน เที่ยว นั่งทำงาน และออกกำลังกาย
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {HOT_ZONES.map((z, idx) => (
          <Reveal key={z.id} delay={idx * 75}>
          <article
            className="h-full group rounded-3xl overflow-hidden bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-kkc-orange/70 transition-all duration-300 flex flex-col"
          >
            <div className="h-52 overflow-hidden">
              <img src={z.image} alt={z.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" />
            </div>
            <div className="p-5 flex flex-col flex-1 gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-bold text-xl text-kkc-navy dark:text-white">{z.title}</h2>
                <span className="px-2.5 py-1 rounded-full bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange text-xs font-bold">
                  {z.subtitle}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{z.desc}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {z.spots.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-kkc-ice dark:bg-slate-800 text-xs font-medium"
                  >
                    <KkcIcon name="map-pin" className="w-3.5 h-3.5" /> {s}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-3">
                <Link
                  href="/stays"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-kkc-blue dark:text-blue-400 hover:underline"
                >
                  ดูที่พักขอนแก่นใกล้โซนนี้ →
                </Link>
              </div>
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
