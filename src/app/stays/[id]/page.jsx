import Link from "next/link";
import { notFound } from "next/navigation";
import { KKC_STAYS } from "../../../data/kkcData";
import KkcIcon from "../../../components/KkcIcon";
import StayPriceCompare from "../../../components/StayPriceCompare";
import StayReviews from "../../../components/StayReviews";

export function generateStaticParams() {
  return KKC_STAYS.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const stay = KKC_STAYS.find((s) => s.id === id);
  if (!stay) return { title: "ที่พักขอนแก่น" };
  return {
    title: `${stay.name} — ที่พักขอนแก่น โซน${stay.zone}`,
    description: `${stay.name} ที่พักขอนแก่นเริ่มต้น ฿${stay.price}/คืน ${stay.distance} ${stay.description}`
  };
}

export default async function StayDetailPage({ params }) {
  const { id } = await params;
  const stay = KKC_STAYS.find((s) => s.id === id);
  if (!stay) notFound();

  const related = KKC_STAYS.filter((s) => s.id !== stay.id).slice(0, 3);

  const lodgingJsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: stay.name,
    description: stay.description,
    priceRange: `฿${stay.price}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Khon Kaen",
      addressRegion: "Khon Kaen",
      addressCountry: "TH"
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: stay.rating,
      reviewCount: stay.reviews
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 md:py-10 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd) }}
      />

      <Link
        href="/stays"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-kkc-blue dark:text-blue-400 hover:underline"
      >
        ← กลับไปหน้ารวมที่พักขอนแก่น
      </Link>

      <article className="bg-white dark:bg-kkc-card-dark rounded-3xl overflow-hidden shadow-sm border border-slate-200/70 dark:border-slate-800">
        <div className="relative h-64 md:h-96 bg-slate-200">
          <img src={stay.image} alt={stay.name} className="w-full h-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-kkc-navy/90 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 text-white">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-kkc-orange text-xs font-bold mb-2">
                {stay.zone}
              </span>
              <h1 className="text-2xl md:text-3xl font-bold">{stay.name}</h1>
              <p className="inline-flex items-center gap-1 text-xs md:text-sm text-blue-100 mt-0.5">
                <KkcIcon name="map-pin" className="w-3.5 h-3.5 text-orange-300" /> {stay.distance}
              </p>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-kkc-navy/80 backdrop-blur-xs text-right">
              <div className="inline-flex items-center gap-1 text-sm font-bold text-amber-300">
                <KkcIcon name="star" className="w-4 h-4" /> {stay.rating}
              </div>
              <div className="text-[11px] text-slate-300">{stay.reviews} รีวิว</div>
            </div>
          </div>
        </div>

        <div className="p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-5">
            <div>
              <h2 className="font-bold text-lg mb-2">รายละเอียดที่พัก</h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {stay.description}
              </p>
            </div>
            <div>
              <h2 className="font-bold text-lg mb-2">จุดเด่นจากคนพื้นที่ KKC</h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {stay.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="text-kkc-orange font-bold">✓</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              {stay.perks.map((p) => (
                <span
                  key={p}
                  className="px-3 py-1.5 rounded-full bg-kkc-ice dark:bg-slate-800 text-xs font-semibold text-kkc-navy dark:text-slate-200"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 rounded-2xl p-4 bg-kkc-ice/80 dark:bg-kkc-dark border border-slate-200 dark:border-slate-800 h-fit">
            <StayPriceCompare stay={stay} />
          </aside>
        </div>
      </article>

      {/* Guest Reviews & Rating Section (Login-Gated + Admin Moderated) */}
      <StayReviews stay={stay} />

      <div>
        <h2 className="font-bold text-lg mb-3">ที่พักขอนแก่นอื่นที่น่าสนใจ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {related.map((r) => (
            <Link
              key={r.id}
              href={`/stays/${r.id}`}
              className="rounded-2xl overflow-hidden bg-white dark:bg-kkc-card-dark border border-slate-200/70 dark:border-slate-800 hover:border-kkc-orange transition"
            >
              <img src={r.image} alt={r.name} className="w-full aspect-[4/3] object-cover" />
              <div className="p-3">
                <h3 className="font-bold text-sm truncate">{r.name}</h3>
                <div className="text-xs text-kkc-orange font-bold mt-1">
                  เริ่มต้น ฿{r.price.toLocaleString()}/คืน
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
