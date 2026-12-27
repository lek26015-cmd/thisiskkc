"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AD_DURATIONS, AD_PACKAGES, PAYMENT_INFO, calcAdPrice } from "../data/adPackages";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";
import KkcSelect from "./KkcSelect";
import { compressImageFile } from "../lib/imageUtils";

function PromptPayQrSvg() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-28 h-28 rounded-2xl bg-white p-2 border border-slate-200 shadow-xs shrink-0"
      aria-label="PromptPay QR Code"
    >
      <rect width="120" height="120" fill="#FFFFFF" />
      {/* Top-left finder */}
      <rect x="8" y="8" width="28" height="28" rx="4" fill="#12315B" />
      <rect x="13" y="13" width="18" height="18" rx="2" fill="#FFFFFF" />
      <rect x="17" y="17" width="10" height="10" rx="1" fill="#12315B" />
      {/* Top-right finder */}
      <rect x="84" y="8" width="28" height="28" rx="4" fill="#12315B" />
      <rect x="89" y="13" width="18" height="18" rx="2" fill="#FFFFFF" />
      <rect x="93" y="17" width="10" height="10" rx="1" fill="#12315B" />
      {/* Bottom-left finder */}
      <rect x="8" y="84" width="28" height="28" rx="4" fill="#12315B" />
      <rect x="13" y="89" width="18" height="18" rx="2" fill="#FFFFFF" />
      <rect x="17" y="93" width="10" height="10" rx="1" fill="#12315B" />
      {/* Data matrix pattern */}
      <rect x="44" y="12" width="8" height="8" fill="#12315B" />
      <rect x="56" y="12" width="12" height="8" fill="#12315B" />
      <rect x="44" y="24" width="16" height="8" fill="#12315B" />
      <rect x="68" y="24" width="8" height="12" fill="#12315B" />
      <rect x="12" y="44" width="12" height="8" fill="#12315B" />
      <rect x="28" y="44" width="8" height="16" fill="#12315B" />
      <rect x="12" y="60" width="8" height="16" fill="#12315B" />
      <rect x="24" y="68" width="16" height="8" fill="#12315B" />
      <rect x="84" y="44" width="12" height="8" fill="#12315B" />
      <rect x="100" y="44" width="12" height="16" fill="#12315B" />
      <rect x="84" y="60" width="8" height="16" fill="#12315B" />
      <rect x="96" y="68" width="16" height="8" fill="#12315B" />
      <rect x="44" y="84" width="12" height="8" fill="#12315B" />
      <rect x="64" y="84" width="12" height="12" fill="#12315B" />
      <rect x="84" y="84" width="16" height="8" fill="#12315B" />
      <rect x="44" y="100" width="20" height="10" fill="#12315B" />
      <rect x="72" y="100" width="16" height="10" fill="#12315B" />
      <rect x="96" y="96" width="14" height="14" fill="#12315B" />
      {/* Center KKC Orange Badge */}
      <rect x="45" y="45" width="30" height="30" rx="6" fill="#EB6B26" />
      <text
        x="60"
        y="64"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        KKC
      </text>
    </svg>
  );
}

export default function AdvertiseClient() {
  const {
    user,
    lang,
    openPartnerAuth,
    upgradeToPartner,
    submitForReview,
    pendingSubmissions,
    approvedAds,
    showToast
  } = useApp();

  const isPartner = user?.role === "partner";

  const [slotId, setSlotId] = useState(AD_PACKAGES[0].id);
  const [duration, setDuration] = useState("30d");
  const [previewMode, setPreviewMode] = useState("mobile"); // "mobile" | "desktop"
  const [adLangTab, setAdLangTab] = useState("th"); // "th" | "en" | "zh"

  // 3-Language Ad artwork (Desktop + Mobile) & optional fallback copy
  const [brandName, setBrandName] = useState("");
  const [imagesByLang, setImagesByLang] = useState({
    th: { desktop: "", mobile: "", desktopName: "", mobileName: "" },
    en: { desktop: "", mobile: "", desktopName: "", mobileName: "" },
    zh: { desktop: "", mobile: "", desktopName: "", mobileName: "" }
  });
  const [copyByLang, setCopyByLang] = useState({
    th: { headline: "", subtext: "", ctaLabel: "ดูโปรโมชั่น" },
    en: { headline: "", subtext: "", ctaLabel: "View Deal" },
    zh: { headline: "", subtext: "", ctaLabel: "查看优惠" }
  });
  const [targetUrl, setTargetUrl] = useState("https://line.me/ti/p/@yourshop");
  const [transferRef, setTransferRef] = useState("");
  const [slipName, setSlipName] = useState("");
  const [slipPreview, setSlipPreview] = useState("");

  const updateLangField = (field, val) => {
    setCopyByLang((prev) => ({
      ...prev,
      [adLangTab]: { ...prev[adLangTab], [field]: val }
    }));
  };

  const handleBannerUpload = async (device, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, device === "desktop" ? 970 : 600, 0.78);
      setImagesByLang((prev) => ({
        ...prev,
        [adLangTab]: {
          ...prev[adLangTab],
          [device]: compressed,
          [`${device}Name`]: file.name
        }
      }));
      showToast(
        `อัปโหลดภาพป้าย ${adLangTab.toUpperCase()} (${device === "desktop" ? "เว็บ" : "มือถือ"}) แล้ว`
      );
    } catch {
      showToast("ไม่สามารถอ่านไฟล์รูปภาพได้");
    }
  };

  const activeCopy = copyByLang[adLangTab];
  const activeImages = imagesByLang[adLangTab];
  const activePreviewImg =
    previewMode === "mobile"
      ? activeImages.mobile || activeImages.desktop || imagesByLang.th.mobile || imagesByLang.th.desktop
      : activeImages.desktop || activeImages.mobile || imagesByLang.th.desktop || imagesByLang.th.mobile;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const qSlot = params.get("slot");
    if (qSlot && AD_PACKAGES.some((p) => p.id === qSlot)) {
      setSlotId(qSlot);
    }
  }, []);

  const selectedPkg = useMemo(
    () => AD_PACKAGES.find((p) => p.id === slotId) || AD_PACKAGES[0],
    [slotId]
  );
  const totalPrice = calcAdPrice(selectedPkg, duration);
  const durationObj = AD_DURATIONS.find((d) => d.value === duration) || AD_DURATIONS[1];

  const myPendingAds = pendingSubmissions.filter((s) => s.kind === "ad");

  const handleSlipUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSlipName(file.name);
    try {
      const compressed = await compressImageFile(file, 720, 0.75);
      setSlipPreview(compressed);
    } catch {
      showToast("ไม่สามารถอ่านรูปสลิปได้");
    }
  };

  const handleCopyAccount = async () => {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(PAYMENT_INFO.accountNumber);
    } catch {
      // ignore
    }
    showToast(`คัดลอกเลขบัญชี ${PAYMENT_INFO.accountNumber} แล้ว!`);
  };

  const handleSubmitAdOrder = async (e) => {
    e.preventDefault();
    if (!user) {
      openPartnerAuth();
      showToast("กรุณาสมัครและเข้าสู่ระบบในฐานะผู้ประกอบการก่อนแจ้งโอนเงิน");
      return;
    }
    if (!isPartner) {
      showToast("กรุณาอัปเกรดหรือเข้าสู่ระบบด้วยบัญชีผู้ประกอบการ (Partner) ก่อนชำระเงิน");
      return;
    }
    const hasAnyArtwork = Boolean(
      imagesByLang.th.desktop ||
        imagesByLang.th.mobile ||
        imagesByLang.en.desktop ||
        imagesByLang.en.mobile ||
        imagesByLang.zh.desktop ||
        imagesByLang.zh.mobile
    );

    if (!brandName.trim() || (!hasAnyArtwork && !copyByLang.th.headline.trim())) {
      setAdLangTab("th");
      showToast("กรุณากรอกชื่อแบรนด์ และอัปโหลดภาพป้ายโฆษณา (หรือกรอกข้อความหัวข้อภาษาไทย)");
      return;
    }

    const thHeadline = copyByLang.th.headline.trim() || `${brandName.trim()} • ${selectedPkg.thName}`;
    const thSubtext =
      copyByLang.th.subtext.trim() ||
      "โปรโมชั่นพิเศษสำหรับนักท่องเที่ยวและผู้มาเยือนขอนแก่นจาก Thisiskkc";
    const thCta = copyByLang.th.ctaLabel.trim() || "ดูรายละเอียด";

    const normalizedCopy = {
      th: { headline: thHeadline, subtext: thSubtext, ctaLabel: thCta },
      en: {
        headline: copyByLang.en.headline.trim() || thHeadline,
        subtext: copyByLang.en.subtext.trim() || thSubtext,
        ctaLabel: copyByLang.en.ctaLabel.trim() || "View Deal"
      },
      zh: {
        headline: copyByLang.zh.headline.trim() || thHeadline,
        subtext: copyByLang.zh.subtext.trim() || thSubtext,
        ctaLabel: copyByLang.zh.ctaLabel.trim() || "查看优惠"
      }
    };

    const order = {
      id: `ad-${Date.now()}`,
      slotId: selectedPkg.id,
      slotName: selectedPkg.thName,
      desktopSize: selectedPkg.desktopSize,
      mobileSize: selectedPkg.mobileSize,
      durationLabel: durationObj.label,
      amount: totalPrice,
      brandName: brandName.trim(),
      headline: thHeadline,
      subtext: thSubtext,
      ctaLabel: thCta,
      copyByLang: normalizedCopy,
      imagesByLang,
      hasCustomArtwork: hasAnyArtwork,
      targetUrl: targetUrl.trim() || "https://thisiskkc.com",
      transferRef: transferRef.trim() || "แจ้งโอนผ่านพร้อมเพย์/กสิกรไทย",
      slipName: slipName || "slip-promptpay-demo.jpg",
      slipPreview: slipPreview || "",
      bgImage: selectedPkg.bgImage
    };

    const ok = await submitForReview("ad", order);
    if (ok) {
      setBrandName("");
      setImagesByLang({
        th: { desktop: "", mobile: "", desktopName: "", mobileName: "" },
        en: { desktop: "", mobile: "", desktopName: "", mobileName: "" },
        zh: { desktop: "", mobile: "", desktopName: "", mobileName: "" }
      });
      setCopyByLang({
        th: { headline: "", subtext: "", ctaLabel: "ดูโปรโมชั่น" },
        en: { headline: "", subtext: "", ctaLabel: "View Deal" },
        zh: { headline: "", subtext: "", ctaLabel: "查看优惠" }
      });
      setTransferRef("");
      setSlipName("");
      setSlipPreview("");
      showToast("แจ้งโอนเงินและส่งภาพป้าย 3 ภาษาให้แอดมินตรวจสอบแล้ว!");
    }
  };

  // Strict Full-Page Gate: Must be registered & signed in as Business Partner ("partner") to enter /advertise
  if (!isPartner) {
    const gateCopy =
      lang === "en"
        ? {
            badge: "BUSINESS PARTNER PORTAL ONLY",
            title: "Partner Account Required to Enter /advertise",
            desc: user
              ? `You are currently signed in as a Traveler (${user.name}). Please upgrade or sign in with a Business Partner account to access ad packages, dimensions, and payment.`
              : 'Please register or sign in as a "Cafe / Stay Owner (Business Partner)" first to enter the Advertiser Portal.',
            upgradeBtn: "Upgrade to Business Partner →",
            switchBtn: "Sign Up New Partner Account",
            loginBtn: "Sign Up / Sign In as Business Partner →",
            back: "← Back to Home"
          }
        : lang === "zh"
        ? {
            badge: "仅限商家合作伙伴访问",
            title: "请先注册并登录商家账号以进入广告后台",
            desc: user
              ? `您当前以游客身份登录 (${user.name})，请升级或切换为“店主 / 酒店商家”账号后查看广告尺寸与付款信息。`
              : "进入 Thisiskkc 广告投放后台前，请先注册或登录“店主 / 酒店商家”账号。",
            upgradeBtn: "立即升级为商家账号 →",
            switchBtn: "注册新商家账号",
            loginBtn: "注册 / 登录商家账号 →",
            back: "← 返回首页"
          }
        : {
            badge: "BUSINESS PARTNER PORTAL ONLY",
            title: "สงวนสิทธิ์หน้านี้เฉพาะผู้ประกอบการเท่านั้น",
            desc: user
              ? `บัญชีปัจจุบัน (${user.name}) เป็นสถานะ "นักท่องเที่ยว" กรุณาอัปเกรดหรือสมัครเข้าสู่ระบบด้วยบัญชี "เจ้าของร้าน / ผู้ประกอบการ" ก่อนเข้าใช้งานระบบจองป้ายโฆษณาและชำระเงิน`
              : 'กรุณาสมัครสมาชิกและเข้าสู่ระบบในฐานะ "เจ้าของร้าน / ผู้ประกอบการ" ก่อนเท่านั้น จึงจะสามารถเข้าหน้าจองป้ายโฆษณา ดูขนาดป้าย และข้อมูลการชำระเงินได้',
            upgradeBtn: "อัปเกรดเป็นบัญชีผู้ประกอบการทันที →",
            switchBtn: "สลับไปสมัครบัญชีผู้ประกอบการใหม่",
            loginBtn: "สมัคร / เข้าสู่ระบบแบบผู้ประกอบการ →",
            back: "← กลับหน้าหลัก"
          };

    return (
      <div className="max-w-lg mx-auto px-4 py-12 md:py-16">
        <div className="rounded-[32px] bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 shadow-xl p-6 md:p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-3xl bg-kkc-navy text-white mx-auto grid place-items-center shadow-md">
            <KkcIcon name="megaphone" className="w-8 h-8 text-white" />
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange text-[11px] font-bold tracking-wide">
              {gateCopy.badge}
            </span>
            <h1 className="text-xl md:text-2xl font-bold text-kkc-navy dark:text-white leading-snug">
              {gateCopy.title}
            </h1>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {gateCopy.desc}
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            {user ? (
              <>
                <button
                  type="button"
                  onClick={upgradeToPartner}
                  className="w-full py-3.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-sm font-bold shadow-lg shadow-kkc-orange/25 active:scale-[0.98] transition cursor-pointer"
                >
                  {gateCopy.upgradeBtn}
                </button>
                <button
                  type="button"
                  onClick={openPartnerAuth}
                  className="w-full py-2.5 rounded-full bg-kkc-ice dark:bg-slate-800 text-xs font-bold text-kkc-navy dark:text-slate-200 cursor-pointer"
                >
                  {gateCopy.switchBtn}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={openPartnerAuth}
                className="w-full py-3.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-sm font-bold shadow-lg shadow-kkc-orange/25 active:scale-[0.98] transition cursor-pointer"
              >
                {gateCopy.loginBtn}
              </button>
            )}
          </div>

          <div className="pt-2">
            <Link
              href="/"
              className="text-xs font-bold text-slate-400 hover:text-kkc-navy dark:hover:text-white"
            >
              {gateCopy.back}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 md:py-9 space-y-6">
      {/* Advertiser Portal Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0B1F3B] via-kkc-navy to-[#183F73] text-white p-6 md:p-7 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full bg-kkc-orange text-[11px] font-bold">
            ADVERTISER PORTAL • ระบบจองป้าย & ชำระเงิน
          </span>
          <h1 className="text-2xl md:text-3xl font-bold leading-tight">
            จองพื้นที่โฆษณา & แจ้งโอนเงิน Thisiskkc
          </h1>
          <p className="text-xs md:text-sm text-blue-100/90">
            เลือกตำแหน่งป้าย ตรวจขนาดทั้งมือถือ/เว็บ กรอกข้อความบนป้าย และโอนเงินรอแอดมินตรวจสอบก่อนปล่อยขึ้นเว็บจริง
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {!isPartner && (
            <button
              type="button"
              onClick={openPartnerAuth}
              className="px-4 py-2 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs font-bold shadow-md cursor-pointer"
            >
              สมัคร / เข้าสู่ระบบผู้ประกอบการ
            </button>
          )}
          <Link
            href="/admin"
            className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-bold transition"
          >
            หน้าแอดมินตรวจสลิป ({pendingSubmissions.length}) →
          </Link>
        </div>
      </div>

      {/* Step 1: Ad Packages with Exact Mobile + Web Dimensions */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-kkc-orange text-white font-display font-extrabold text-xs grid place-items-center">
            1
          </span>
          <h2 className="text-base md:text-lg font-bold">
            เลือกตำแหน่งป้ายโฆษณา (ระบุขนาดจริงทั้งเว็บ & มือถือ)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {AD_PACKAGES.map((pkg) => {
            const active = pkg.id === slotId;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setSlotId(pkg.id)}
                className={`text-left rounded-3xl p-4 border-2 transition active:scale-[0.99] cursor-pointer flex flex-col gap-3 ${
                  active
                    ? "bg-white dark:bg-kkc-card-dark border-kkc-orange ring-2 ring-kkc-orange/25 shadow-lg"
                    : "bg-white dark:bg-kkc-card-dark border-slate-200/80 dark:border-slate-800 hover:border-kkc-navy/40 shadow-xs"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange text-[10px] font-bold">
                    {pkg.badge}
                  </span>
                  <strong className="font-display text-base font-extrabold text-kkc-navy dark:text-white">
                    ฿{pkg.pricePerMonth.toLocaleString()}
                    <span className="text-[11px] font-normal text-slate-400">/เดือน</span>
                  </strong>
                </div>

                <div>
                  <h3 className="font-bold text-sm md:text-base text-kkc-navy dark:text-white leading-snug">
                    {pkg.thName}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {pkg.placementLabel}
                  </p>
                </div>

                {/* Exact Web + Mobile Dimension Spec Box */}
                <div className="mt-auto grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                  <div className="p-2 rounded-xl bg-kkc-ice dark:bg-kkc-dark">
                    <span className="block text-[10px] text-slate-400 font-semibold">
                      ขนาดเว็บ (Desktop)
                    </span>
                    <strong className="font-display text-kkc-navy dark:text-white">
                      {pkg.desktopSize}
                    </strong>
                  </div>
                  <div className="p-2 rounded-xl bg-kkc-ice dark:bg-kkc-dark">
                    <span className="block text-[10px] text-slate-400 font-semibold">
                      ขนาดมือถือ (Mobile)
                    </span>
                    <strong className="font-display text-kkc-orange">{pkg.mobileSize}</strong>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 2 & 3: Compose Ad Copy + Live Preview + Payment Transfer */}
      <form onSubmit={handleSubmitAdOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Ad Copy + Live Mobile/Desktop Preview */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-3xl bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-kkc-orange text-white font-display font-extrabold text-xs grid place-items-center">
                  2
                </span>
                <h2 className="text-base font-bold">อัปโหลดภาพป้ายสำเร็จรูปแยก 3 ภาษา</h2>
              </div>

              {/* 3-Language Ad Artwork & Copy Tabs */}
              <div
                className="inline-flex items-center p-0.5 rounded-full bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700"
                role="tablist"
                aria-label="เลือกภาษาของป้ายโฆษณา"
              >
                {[
                  { id: "th", label: "TH ไทย *" },
                  { id: "en", label: "EN อังกฤษ" },
                  { id: "zh", label: "中文 จีน" }
                ].map((tab) => {
                  const hasTabContent =
                    imagesByLang[tab.id].desktop ||
                    imagesByLang[tab.id].mobile ||
                    copyByLang[tab.id].headline.trim();
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={adLangTab === tab.id}
                      onClick={() => setAdLangTab(tab.id)}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                        adLangTab === tab.id
                          ? "bg-kkc-navy text-white dark:bg-kkc-orange shadow-xs"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {tab.label}
                      {hasTabContent ? " ✓" : ""}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                required
                placeholder="ชื่อแบรนด์ / โรงแรม / ร้านค้า *"
                className="px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base md:text-sm outline-none focus:border-kkc-orange"
              />
              <KkcSelect
                value={duration}
                onChange={setDuration}
                ariaLabel="ระยะเวลาลงโฆษณา"
                options={AD_DURATIONS.map((d) => ({ value: d.value, label: d.label }))}
              />
            </div>

            {/* Separate Desktop + Mobile Ready-Made Banner Uploads for Active Language */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col items-center justify-center gap-1.5 p-3.5 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-kkc-orange bg-kkc-ice/60 dark:bg-kkc-dark/60 cursor-pointer transition text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleBannerUpload("desktop", e)}
                  className="hidden"
                />
                {activeImages.desktop ? (
                  <img
                    src={activeImages.desktop}
                    alt={`Banner Desktop ${adLangTab}`}
                    className="max-h-20 w-full rounded-xl object-cover shadow-xs"
                  />
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-kkc-navy text-white text-[10px] font-bold">
                    ภาพเว็บ • {selectedPkg.desktopSize}
                  </span>
                )}
                <span className="text-xs font-bold text-kkc-navy dark:text-slate-200">
                  {activeImages.desktopName
                    ? `✓ ${activeImages.desktopName}`
                    : `อัปโหลดภาพป้ายเว็บ [${adLangTab.toUpperCase()}]`}
                </span>
                <span className="text-[10px] text-slate-400">ภาพสำเร็จรูปฝังข้อความ (JPG / PNG / WebP)</span>
              </label>

              <label className="flex flex-col items-center justify-center gap-1.5 p-3.5 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-kkc-orange bg-kkc-ice/60 dark:bg-kkc-dark/60 cursor-pointer transition text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleBannerUpload("mobile", e)}
                  className="hidden"
                />
                {activeImages.mobile ? (
                  <img
                    src={activeImages.mobile}
                    alt={`Banner Mobile ${adLangTab}`}
                    className="max-h-20 w-full rounded-xl object-cover shadow-xs"
                  />
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-kkc-orange text-white text-[10px] font-bold">
                    ภาพมือถือ • {selectedPkg.mobileSize}
                  </span>
                )}
                <span className="text-xs font-bold text-kkc-navy dark:text-slate-200">
                  {activeImages.mobileName
                    ? `✓ ${activeImages.mobileName}`
                    : `อัปโหลดภาพป้ายมือถือ [${adLangTab.toUpperCase()}]`}
                </span>
                <span className="text-[10px] text-slate-400">แยกขนาดมือถือได้ (หรือใช้ภาพเดียวกับเว็บ)</span>
              </label>
            </div>

            {/* Destination URL + Optional Alt/Fallback Copy */}
            <input
              type="url"
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="ลิงก์ปลายทางเมื่อคนกดป้าย (LINE / เว็บไซต์ / เพจร้าน) *"
              className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base md:text-sm outline-none focus:border-kkc-orange"
            />

            <details className="rounded-2xl bg-kkc-ice/50 dark:bg-kkc-dark/50 border border-slate-200/70 dark:border-slate-800 px-3.5 py-2.5">
              <summary className="text-xs font-bold text-slate-500 dark:text-slate-400 cursor-pointer select-none">
                + กรอกข้อความเสริม / กรณีไม่มีภาพสำเร็จรูป ({adLangTab.toUpperCase()})
              </summary>
              <div className="space-y-2.5 pt-3">
                <input
                  type="text"
                  value={activeCopy.headline}
                  onChange={(e) => updateLangField("headline", e.target.value)}
                  placeholder={
                    adLangTab === "en"
                      ? "English headline (optional if artwork uploaded)"
                      : adLangTab === "zh"
                      ? "中文标题（已上传成品图可留空）"
                      : "หัวข้อภาษาไทย (ไม่บังคับหากอัปโหลดภาพสำเร็จรูปแล้ว)"
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-kkc-card-dark border border-slate-200 dark:border-slate-700 text-sm outline-none focus:border-kkc-orange"
                />
                <input
                  type="text"
                  value={activeCopy.subtext}
                  onChange={(e) => updateLangField("subtext", e.target.value)}
                  placeholder={
                    adLangTab === "en"
                      ? "Short description (optional)"
                      : adLangTab === "zh"
                      ? "简短说明（可选）"
                      : "รายละเอียดสั้นๆ (ไม่บังคับ)"
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-kkc-card-dark border border-slate-200 dark:border-slate-700 text-sm outline-none focus:border-kkc-orange"
                />
              </div>
            </details>

            {/* Live Mobile / Desktop Banner Preview */}
            <div className="pt-2 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  พรีวิวป้ายจริง [{adLangTab.toUpperCase()}] ({previewMode === "mobile" ? selectedPkg.mobileSize : selectedPkg.desktopSize})
                </span>
                <div className="inline-flex p-0.5 rounded-full bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setPreviewMode("mobile")}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                      previewMode === "mobile"
                        ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                        : "text-slate-500"
                    }`}
                  >
                    มือถือ ({selectedPkg.mobileSize})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode("desktop")}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                      previewMode === "desktop"
                        ? "bg-kkc-navy text-white dark:bg-kkc-orange"
                        : "text-slate-500"
                    }`}
                  >
                    เว็บ ({selectedPkg.desktopSize})
                  </button>
                </div>
              </div>

              {activePreviewImg ? (
                <div
                  className={`relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md mx-auto ${
                    previewMode === "mobile" ? "max-w-[358px]" : "w-full"
                  }`}
                >
                  <img
                    src={activePreviewImg}
                    alt="Uploaded Ad Artwork Preview"
                    className="w-full h-auto block object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold">
                    AD • {adLangTab.toUpperCase()}
                  </span>
                </div>
              ) : (
                <div
                  className={`relative overflow-hidden rounded-3xl text-white border border-white/15 shadow-md mx-auto transition-all ${
                    previewMode === "mobile" ? "max-w-[358px] p-4" : "w-full p-5"
                  }`}
                >
                  <img
                    src={selectedPkg.bgImage}
                    alt="Preview"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3B]/95 via-[#12315B]/85 to-[#12315B]/55" />
                  <div
                    className={`relative z-10 flex gap-3 ${
                      previewMode === "mobile"
                        ? "flex-col"
                        : "flex-row items-center justify-between"
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 text-[10px] font-bold">
                        SPONSORED • {brandName.trim() || "ชื่อแบรนด์ของคุณ"}
                      </span>
                      <h3 className="font-bold text-base leading-snug">
                        {activeCopy.headline.trim() ||
                          copyByLang.th.headline.trim() ||
                          "อัปโหลดภาพป้ายสำเร็จรูปด้านบนเพื่อดูพรีวิว"}
                      </h3>
                      <p className="text-xs text-blue-100/85 line-clamp-2">
                        {activeCopy.subtext.trim() ||
                          copyByLang.th.subtext.trim() ||
                          "รองรับภาพฝังข้อความแยกทั้งภาษาไทย อังกฤษ และจีน"}
                      </p>
                    </div>
                    <span className="self-start sm:self-center shrink-0 inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-kkc-orange text-white text-xs font-bold">
                      <span>{activeCopy.ctaLabel.trim() || "ดูโปรโมชั่น"}</span>
                      <span className="w-6 h-6 rounded-full bg-white text-kkc-navy grid place-items-center text-[11px] font-bold">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Payment Transfer (PromptPay + KBANK + Slip Upload) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-kkc-orange text-white font-display font-extrabold text-xs grid place-items-center">
                3
              </span>
              <h2 className="text-base font-bold">โอนเงินและแนบสลิปรอแอดมินตรวจ</h2>
            </div>

            {/* Summary Price Box */}
            <div className="rounded-2xl bg-kkc-ice dark:bg-kkc-dark p-3.5 space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">ตำแหน่งป้าย:</span>
                <strong className="text-right">{selectedPkg.thName}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">ระยะเวลา:</span>
                <strong>{durationObj.label}</strong>
              </div>
              <div className="flex justify-between items-baseline pt-2 mt-1 border-t border-slate-200 dark:border-slate-700">
                <span className="font-bold">ยอดโอนสุทธิ:</span>
                <strong className="font-display text-2xl font-extrabold text-kkc-orange">
                  ฿{totalPrice.toLocaleString()}
                </strong>
              </div>
            </div>

            {/* Strict Business Partner Gate for Financial & Bank Details */}
            {!isPartner ? (
              <div className="rounded-2xl bg-kkc-ice dark:bg-kkc-dark border-2 border-dashed border-kkc-orange/50 p-5 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-kkc-orange-soft dark:bg-kkc-orange/20 mx-auto grid place-items-center">
                  <KkcIcon name="user" className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-kkc-navy text-white dark:bg-kkc-orange text-[10px] font-bold">
                    BUSINESS PARTNER ONLY
                  </span>
                  <h3 className="text-sm font-bold text-kkc-navy dark:text-white">
                    สงวนสิทธิ์ข้อมูลการเงินเฉพาะผู้ประกอบการ
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {user
                      ? `บัญชีปัจจุบัน (${user.name}) เป็นสถานะ "นักท่องเที่ยว" กรุณาอัปเกรดหรือเข้าสู่ระบบด้วยบัญชีผู้ประกอบการเพื่อดู QR PromptPay และเลขบัญชีโอนเงิน`
                      : "กรุณาสมัครและเข้าสู่ระบบในฐานะ \"เจ้าของร้าน / ผู้ประกอบการ\" ก่อน เพื่อปลดล็อก QR PromptPay เลขบัญชีโอนเงิน และระบบแนบสลิป"}
                  </p>
                </div>

                {user ? (
                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      type="button"
                      onClick={upgradeToPartner}
                      className="w-full py-2.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs font-bold shadow-md active:scale-[0.98] transition cursor-pointer"
                    >
                      อัปเกรดเป็นบัญชีผู้ประกอบการทันที →
                    </button>
                    <button
                      type="button"
                      onClick={openPartnerAuth}
                      className="w-full py-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-kkc-navy dark:text-slate-200 cursor-pointer"
                    >
                      สลับไปสมัครบัญชีผู้ประกอบการใหม่
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={openPartnerAuth}
                    className="w-full py-3 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white text-xs font-bold shadow-md shadow-kkc-orange/25 active:scale-[0.98] transition cursor-pointer"
                  >
                    สมัคร / เข้าสู่ระบบผู้ประกอบการ →
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* PromptPay QR + Bank Details (Unlocked for Verified Partner Accounts Only) */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-kkc-navy text-white">
                  <PromptPayQrSvg />
                  <div className="min-w-0 space-y-1 text-xs">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-kkc-orange text-[10px] font-bold">
                      Thai QR PromptPay
                    </span>
                    <p className="font-bold">{PAYMENT_INFO.bankName}</p>
                    <p className="text-[11px] text-blue-200 leading-snug">{PAYMENT_INFO.accountName}</p>
                    <div className="flex items-center gap-2 pt-1">
                      <strong className="font-display text-sm tracking-wide">
                        {PAYMENT_INFO.accountNumber}
                      </strong>
                      <button
                        type="button"
                        onClick={handleCopyAccount}
                        className="px-2 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold cursor-pointer"
                      >
                        คัดลอก
                      </button>
                    </div>
                  </div>
                </div>

                {/* Upload Slip */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-kkc-navy dark:text-slate-200">
                    แนบสลิปโอนเงิน (รูปภาพ)
                  </label>
                  <label className="flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-kkc-orange bg-kkc-ice/50 dark:bg-kkc-dark/50 cursor-pointer transition text-center">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleSlipUpload}
                      className="hidden"
                    />
                    {slipPreview ? (
                      <img
                        src={slipPreview}
                        alt="สลิปโอนเงิน"
                        className="max-h-32 rounded-xl object-contain shadow-xs"
                      />
                    ) : (
                      <KkcIcon name="wallet" className="w-7 h-7" />
                    )}
                    <span className="text-xs font-semibold text-kkc-navy dark:text-slate-200">
                      {slipName ? `แนบแล้ว: ${slipName}` : "แตะเพื่ออัปโหลดรูปสลิปโอนเงิน"}
                    </span>
                    <span className="text-[10px] text-slate-400">รองรับ JPG, PNG (ตรวจสอบโดยแอดมิน)</span>
                  </label>
                </div>

                <input
                  type="text"
                  value={transferRef}
                  onChange={(e) => setTransferRef(e.target.value)}
                  placeholder="เวลาโอน / เลขอ้างอิงสลิป (เช่น 06:45 น. Ref 9821)"
                  className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base md:text-sm outline-none focus:border-kkc-orange"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark text-white font-bold text-sm shadow-lg shadow-kkc-orange/25 active:scale-[0.98] transition cursor-pointer"
                >
                  แจ้งโอนเงิน ฿{totalPrice.toLocaleString()} & ส่งให้แอดมินตรวจ
                </button>
              </>
            )}
          </div>
        </div>
      </form>

      {/* Step 4: Advertiser Status Tracking (Pending + Live Approved Ads) */}
      <section className="rounded-3xl bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold">
            สถานะป้ายโฆษณาของคุณ ({myPendingAds.length} รอตรวจ • {approvedAds.length} ออนไลน์แล้ว)
          </h2>
          <Link
            href="/admin"
            className="text-xs font-bold text-kkc-orange hover:underline"
          >
            เปิดหน้าแอดมินตรวจสอบยอดเงิน & ป้าย →
          </Link>
        </div>

        {myPendingAds.length === 0 && approvedAds.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
            ยังไม่มีรายการจองโฆษณา เมื่อคุณกรอกข้อความและแจ้งโอนเงินด้านบน รายการจะแสดงสถานะที่นี่ทันที
          </p>
        ) : (
          <div className="space-y-2.5">
            {myPendingAds.map((sub) => (
              <div
                key={sub.id}
                className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-bold">
                      รอแอดมินตรวจยอดเงิน & ข้อความ
                    </span>
                    <span className="text-[11px] text-slate-500">{sub.submittedAt}</span>
                  </div>
                  <strong className="block text-sm">
                    {sub.data.brandName} — {sub.data.headline}
                  </strong>
                  <span className="text-xs text-slate-500">
                    {sub.data.slotName} • ยอดโอน ฿{sub.data.amount?.toLocaleString()} ({sub.data.transferRef})
                  </span>
                </div>
                <Link
                  href="/admin"
                  className="shrink-0 self-start sm:self-center px-3.5 py-1.5 rounded-full bg-kkc-navy text-white text-xs font-bold"
                >
                  ตรวจใน /admin →
                </Link>
              </div>
            ))}

            {approvedAds.map((ad) => (
              <div
                key={ad.id}
                className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                    ✓ อนุมัติแล้ว • กำลังแสดงผลจริงบนเว็บ
                  </span>
                  <strong className="block text-sm">
                    {ad.brandName} — {ad.headline}
                  </strong>
                  <span className="text-xs text-slate-500">
                    {ad.slotName} • มือถือ {ad.mobileSize} / เว็บ {ad.desktopSize}
                  </span>
                </div>
                <Link
                  href="/"
                  className="shrink-0 self-start sm:self-center px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold"
                >
                  ดูป้ายจริงบนเว็บ →
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
