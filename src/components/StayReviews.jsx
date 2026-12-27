"use client";

import { useState } from "react";
import Link from "next/link";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";

const TRIP_TYPES = {
  th: ["มาเที่ยว", "มาสอบ / รับปริญญา มข.", "มาทำงาน / สัมมนา", "ครอบครัว"],
  en: ["Leisure Trip", "KKU Exam / Graduation", "Business / MICE", "Family"],
  zh: ["旅游度假", "孔敬大学考试/毕业", "商务出差", "亲子家庭"]
};

export default function StayReviews({ stay }) {
  const { lang, user, requireLogin, submitForReview, stayReviews, pendingSubmissions } = useApp();
  const [rating, setRating] = useState(5);
  const [tripType, setTripType] = useState(TRIP_TYPES.th[0]);
  const [comment, setComment] = useState("");

  const reviewsForStay = stayReviews.filter((r) => r.stayId === stay.id);
  const pendingForStay = pendingSubmissions.filter(
    (s) => s.kind === "review" && s.data.stayId === stay.id
  );

  const avgRating =
    reviewsForStay.length > 0
      ? (
          (stay.rating * 5 + reviewsForStay.reduce((acc, r) => acc + r.rating, 0)) /
          (5 + reviewsForStay.length)
        ).toFixed(1)
      : stay.rating;

  const copy =
    lang === "en"
      ? {
          title: "Guest Reviews",
          subtitle: "Verified traveler reviews (moderated by Thisiskkc admin)",
          writeTitle: "Write a Review for This Hotel",
          ratingLabel: "Your Rating",
          placeholder: "Share your experience: cleanliness, location, parking, or breakfast...",
          submitBtn: "Submit Review for Admin Approval",
          loginBtn: "Sign In to Write a Review",
          pendingNotice: "Your review is waiting for admin approval before publishing.",
          empty: "Be the first traveler to share a review for this hotel!"
        }
      : lang === "zh"
      ? {
          title: "住客真实评价",
          subtitle: "经 Thisiskkc 管理员审核的真实旅客评价",
          writeTitle: "为这家酒店写评价",
          ratingLabel: "您的评分",
          placeholder: "分享您的入住体验：卫生、位置、停车或早餐...",
          submitBtn: "提交评价（等待管理员审核）",
          loginBtn: "登录后写评价",
          pendingNotice: "您的评价已提交，正在等待管理员审核上线。",
          empty: "成为第一位分享这家酒店体验的旅客！"
        }
      : {
          title: "รีวิวจากผู้เข้าพักจริง",
          subtitle: "ทุกรีวิวต้องเข้าสู่ระบบและผ่านการตรวจสอบโดยแอดมินก่อนแสดงบนเว็บ",
          writeTitle: "เขียนรีวิวโรงแรมนี้",
          ratingLabel: "ให้คะแนนความประทับใจ",
          placeholder: "เล่าประสบการณ์เข้าพัก เช่น ความสะอาด ทำเลใกล้ มข./เซ็นทรัล ที่จอดรถ หรืออาหารเช้า...",
          submitBtn: "ส่งรีวิวให้แอดมินตรวจสอบ",
          loginBtn: "เข้าสู่ระบบเพื่อเขียนรีวิว",
          pendingNotice: "มีรีวิวรอแอดมินตรวจสอบก่อนเผยแพร่บนหน้านี้",
          empty: "ยังไม่มีรีวิวจากสมาชิก — เป็นคนแรกที่รีวิวที่พักนี้ได้เลย!"
        };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!requireLogin("กรุณาเข้าสู่ระบบก่อนเขียนรีวิวโรงแรม")) return;
    if (!comment.trim()) return;

    const ok = await submitForReview("review", {
      id: `rev-${Date.now()}`,
      stayId: stay.id,
      stayName: stay.name,
      rating,
      tripType,
      comment: comment.trim()
    });
    if (ok) {
      setComment("");
      setRating(5);
    }
  };

  const tripOptions = TRIP_TYPES[lang] || TRIP_TYPES.th;

  return (
    <section className="bg-white dark:bg-kkc-card-dark rounded-3xl p-5 md:p-7 shadow-sm border border-slate-200/70 dark:border-slate-800 space-y-6">
      {/* Header & Score */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg md:text-xl font-bold text-kkc-navy dark:text-white">
            {copy.title} ({stay.reviews + reviewsForStay.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{copy.subtitle}</p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200/80 dark:border-slate-700">
          <KkcIcon name="star" className="w-5 h-5" />
          <strong className="font-display text-xl font-extrabold text-kkc-navy dark:text-white">
            {avgRating}
          </strong>
          <span className="text-xs text-slate-400">/ 5.0</span>
        </div>
      </div>

      {/* Write a Review Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-kkc-ice/70 dark:bg-kkc-dark/70 border border-slate-200/80 dark:border-slate-800 p-4 md:p-5 space-y-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-kkc-navy dark:text-white">{copy.writeTitle}</h3>
          <div className="flex items-center gap-1" role="radiogroup" aria-label={copy.ratingLabel}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`${star} ดาว`}
                aria-checked={rating === star}
                className="p-0.5 active:scale-90 transition cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`w-6 h-6 transition ${
                    star <= rating ? "text-kkc-orange fill-kkc-orange" : "text-slate-300 dark:text-slate-600 fill-none"
                  }`}
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 2.7l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.5 6.2 20.6l1.1-6.5-4.7-4.6 6.5-.9L12 2.7z" />
                </svg>
              </button>
            ))}
            <span className="ml-1.5 text-xs font-bold text-kkc-orange">{rating}/5</span>
          </div>
        </div>

        {/* Trip Type Pills */}
        <div className="flex flex-wrap gap-1.5">
          {tripOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setTripType(opt)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                tripType === opt
                  ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                  : "bg-white dark:bg-kkc-card-dark text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required={Boolean(user)}
          placeholder={copy.placeholder}
          className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-kkc-card-dark border border-slate-200 dark:border-slate-700 text-base md:text-sm outline-none focus:border-kkc-orange"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          {user ? (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              รีวิวในชื่อ: <strong>{user.name}</strong>
            </span>
          ) : (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              ต้องเข้าสู่ระบบก่อนส่งรีวิว
            </span>
          )}

          {user ? (
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs font-bold shadow-md shadow-kkc-orange/25 active:scale-95 transition cursor-pointer"
            >
              {copy.submitBtn}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => requireLogin("กรุณาเข้าสู่ระบบก่อนเขียนรีวิวโรงแรม")}
              className="px-5 py-2.5 rounded-full bg-kkc-navy hover:bg-kkc-orange text-white text-xs font-bold shadow-sm active:scale-95 transition cursor-pointer"
            >
              {copy.loginBtn}
            </button>
          )}
        </div>
      </form>

      {/* Pending Review Notice */}
      {pendingForStay.length > 0 && (
        <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-amber-800 dark:text-amber-200">
            {copy.pendingNotice} ({pendingForStay.length})
          </span>
          <Link href="/admin" className="font-bold text-kkc-orange hover:underline">
            ตรวจอนุมัติใน /admin →
          </Link>
        </div>
      )}

      {/* Approved Reviews List */}
      {reviewsForStay.length === 0 ? (
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 text-center py-4">
          {copy.empty}
        </p>
      ) : (
        <div className="space-y-3">
          {reviewsForStay.map((rev) => (
            <article
              key={rev.id}
              className="p-4 rounded-2xl bg-kkc-ice/50 dark:bg-kkc-dark/60 border border-slate-200/70 dark:border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-gradient-to-br from-kkc-navy to-kkc-orange text-white font-display font-bold text-xs grid place-items-center shrink-0">
                    {rev.author.slice(0, 1).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <strong className="block text-sm text-kkc-navy dark:text-white truncate">
                      {rev.author}
                    </strong>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                      <span>{rev.tripType}</span>
                      <span>•</span>
                      <span>{rev.date}</span>
                    </div>
                  </div>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-700 text-xs font-bold text-kkc-orange">
                  <KkcIcon name="star" className="w-3.5 h-3.5" /> {rev.rating}.0
                </span>
              </div>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {rev.comment}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
