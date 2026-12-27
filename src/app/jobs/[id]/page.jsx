import Link from "next/link";
import { notFound } from "next/navigation";
import { INITIAL_JOBS } from "../../../data/kkcData";
import KkcIcon from "../../../components/KkcIcon";
import JobApplyButton from "../../../components/JobApplyButton";

export function generateStaticParams() {
  return INITIAL_JOBS.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const job = INITIAL_JOBS.find((j) => j.id === id);
  if (!job) return { title: "หางานขอนแก่น" };
  return {
    title: `${job.title} — ${job.company} (หางานขอนแก่น)`,
    description: `รับสมัคร ${job.title} ที่ ${job.company} โซน${job.zone} เงินเดือน ${job.salaryText} สมัครงานขอนแก่นใน 1 คลิกบน Thisiskkc`
  };
}

export default async function JobDetailPage({ params }) {
  const { id } = await params;
  const job = INITIAL_JOBS.find((j) => j.id === id);
  if (!job) notFound();

  const jobPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `รับสมัครตำแหน่ง ${job.title} ที่ ${job.company} โซน${job.zone} จังหวัดขอนแก่น เงินเดือน ${job.salaryText}`,
    datePosted: "2026-12-07",
    employmentType: job.type === "พาร์ทไทม์" ? "PART_TIME" : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: job.company
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Khon Kaen",
        addressRegion: "Khon Kaen",
        addressCountry: "TH"
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-10 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }}
      />

      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-kkc-blue dark:text-blue-400 hover:underline"
      >
        ← กลับไปหน้ารวมหางานขอนแก่น
      </Link>

      <article className="bg-white dark:bg-kkc-card-dark rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200/70 dark:border-slate-800 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange text-xs font-bold mb-2">
              {job.type}
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-kkc-navy dark:text-white">{job.title}</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              {job.company} {job.verified && <span className="text-kkc-blue dark:text-blue-400 font-bold">✓ ยืนยันตัวตนแล้ว</span>}
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-500 block">ค่าตอบแทน</span>
            <strong className="text-xl font-bold text-kkc-orange">{job.salaryText}</strong>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-kkc-ice dark:bg-slate-800 font-medium">
            <KkcIcon name="map-pin" className="w-4 h-4" /> {job.zone}
          </span>
          {(job.tags || []).map((t) => (
            <span key={t} className="px-3 py-1.5 rounded-full bg-kkc-ice dark:bg-slate-800 font-medium">
              {t}
            </span>
          ))}
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <JobApplyButton job={job} />
        </div>
      </article>
    </div>
  );
}
