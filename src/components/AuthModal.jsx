"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "../context/AppContext";
import KkcIcon from "./KkcIcon";

function ProviderIcon({ name }) {
  switch (name) {
    case "Google":
      return (
        <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 shrink-0" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.81Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.96-1.07 7.95-2.92l-3.87-3a7.18 7.18 0 0 1-10.7-3.77H1.39v3.1A12 12 0 0 0 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.38 14.31a7.21 7.21 0 0 1 0-4.62V6.59H1.39a12 12 0 0 0 0 10.82l3.99-3.1Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.76 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.39 6.59l3.99 3.1A7.17 7.17 0 0 1 12 4.75Z"
          />
        </svg>
      );
    case "LINE":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5 shrink-0" aria-hidden="true">
          <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
        </svg>
      );
    case "WhatsApp":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5 shrink-0" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.09.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
      );
    case "X":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "WeChat":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5 shrink-0" aria-hidden="true">
          <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5 shrink-0" aria-hidden="true">
          <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5 shrink-0" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
    authDefaultRole,
    setAuthDefaultRole,
    loginWithEmail,
    registerWithEmail,
    loginWithSocialProvider,
    lang
  } = useApp();
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [role, setRole] = useState("visitor"); // "visitor" | "partner"
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (authModalOpen) {
      setRole(authDefaultRole || "visitor");
      setMode(authDefaultRole === "partner" ? "signup" : "login");
      setErrorMsg("");
    }
  }, [authModalOpen, authDefaultRole]);

  const closeModal = () => {
    setAuthModalOpen(false);
    setAuthDefaultRole("visitor");
    setErrorMsg("");
  };

  if (!authModalOpen) return null;

  const copy = {
    th: {
      login: "เข้าสู่ระบบ",
      signup: "สมัครสมาชิก",
      subtitle: "บันทึกที่พักขอนแก่น แพลนเที่ยว หรือจัดการร้านคาเฟ่ของคุณ",
      google: "ดำเนินการต่อด้วย Google",
      line: "LINE",
      whatsapp: "WhatsApp",
      x: "X",
      wechat: "WeChat",
      or: "หรือใช้อีเมล",
      namePlaceholder: "ชื่อของคุณ",
      emailPlaceholder: "อีเมล (เช่น you@example.com)",
      passwordPlaceholder: "รหัสผ่าน",
      visitor: "นักท่องเที่ยว",
      partner: "เจ้าของร้าน / ที่พัก",
      submitLogin: "เข้าสู่ระบบ",
      submitSignup: "สร้างบัญชี Thisiskkc",
      partnerBadge: "บัญชีผู้ประกอบการ (Business Partner)",
      partnerPrompt: "เป็นผู้ประกอบการ?",
      partnerClick: "คลิก",
      backToVisitor: "กลับไปเข้าสู่ระบบนักท่องเที่ยว",
      legalPrefix: "การเข้าสู่ระบบถือว่าคุณยอมรับ",
      privacy: "นโยบาย PDPA",
      terms: "เงื่อนไขการใช้เว็บ"
    },
    en: {
      login: "Sign In",
      signup: "Sign Up",
      subtitle: "Save Khon Kaen stays, trips, or manage your cafe pin",
      google: "Continue with Google",
      line: "LINE",
      whatsapp: "WhatsApp",
      x: "X",
      wechat: "WeChat",
      or: "or with email",
      namePlaceholder: "Your name",
      emailPlaceholder: "Email address",
      passwordPlaceholder: "Password",
      visitor: "Traveler",
      partner: "Cafe / Stay Owner",
      submitLogin: "Sign In",
      submitSignup: "Create Thisiskkc Account",
      partnerBadge: "Business Partner Account",
      partnerPrompt: "Business / Hotel Owner?",
      partnerClick: "Click here",
      backToVisitor: "Switch to Traveler Sign In",
      legalPrefix: "By continuing, you agree to our",
      privacy: "PDPA Privacy",
      terms: "Terms of Use"
    },
    zh: {
      login: "登录",
      signup: "注册",
      subtitle: "收藏孔敬住宿、行程路线或管理您的咖啡馆",
      google: "使用 Google 登录",
      line: "LINE",
      whatsapp: "WhatsApp",
      x: "X",
      wechat: "微信 WeChat",
      or: "或使用邮箱",
      namePlaceholder: "您的姓名",
      emailPlaceholder: "电子邮箱",
      passwordPlaceholder: "密码",
      visitor: "游客",
      partner: "店主 / 酒店商家",
      submitLogin: "登录",
      submitSignup: "创建 Thisiskkc 账号",
      partnerBadge: "商家合作伙伴账号 (Partner)",
      partnerPrompt: "是商家 / 酒店业主？",
      partnerClick: "点击这里",
      backToVisitor: "切换回游客登录",
      legalPrefix: "登录即表示同意",
      privacy: "PDPA 隐私政策",
      terms: "使用条款"
    }
  }[lang] || {};

  const formatAuthError = (err) => {
    const code = err?.code || "";
    if (code === "auth/email-already-in-use") return "อีเมลนี้ถูกใช้งานแล้ว กรุณาเข้าสู่ระบบแทน";
    if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found")
      return "อีเมลหรือรหัสผ่านไม่ถูกต้อง";
    if (code === "auth/weak-password") return "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร";
    if (code === "auth/popup-closed-by-user") return "ยกเลิกการเข้าสู่ระบบด้วยป๊อปอัป";
    if (code === "auth/unauthorized-domain") return "โดเมนนี้ยังไม่ได้รับอนุญาตใน Firebase Auth";
    return err?.message || "ไม่สามารถเข้าสู่ระบบได้ กรุณาลองใหม่อีกครั้ง";
  };

  const handleSocialLogin = async (provider) => {
    if (submitting) return;
    setSubmitting(true);
    setErrorMsg("");
    try {
      await loginWithSocialProvider(provider, role);
    } catch (err) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const fd = new FormData(e.target);
    const email = String(fd.get("email") || "").trim();
    const password = String(fd.get("password") || "");
    const rawName = String(fd.get("name") || "").trim();
    const name = rawName || email.split("@")[0] || "KKC Member";

    setSubmitting(true);
    setErrorMsg("");
    try {
      if (mode === "signup") {
        await registerWithEmail(name, email, password, role);
      } else {
        await loginWithEmail(email, password, role);
      }
    } catch (err) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-[70] bg-kkc-dark/70 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="animate-sheet-up w-full md:max-w-md bg-white dark:bg-kkc-card-dark text-kkc-navy dark:text-slate-50 border border-slate-200 dark:border-slate-700 rounded-t-3xl md:rounded-3xl p-5 md:p-6 pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))] max-h-[90dvh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center gap-2">
            <img src="/assets/logo-duotone.png" alt="Thisiskkc" className="h-7 w-auto dark:hidden" />
            <img src="/assets/logo-white.png" alt="Thisiskkc" className="h-7 w-auto hidden dark:block" />
            <span className="font-display font-extrabold text-lg">
              Thisis<span className="text-kkc-orange">kkc</span>
            </span>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="ปิดหน้าต่าง"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 grid place-items-center cursor-pointer"
          >
            <KkcIcon name="close" className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 p-1 rounded-full bg-kkc-ice dark:bg-kkc-dark mb-4">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`py-2 rounded-full text-xs font-bold transition cursor-pointer ${
              mode === "login"
                ? "bg-kkc-navy text-white dark:bg-kkc-orange shadow-xs"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {copy.login}
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`py-2 rounded-full text-xs font-bold transition cursor-pointer ${
              mode === "signup"
                ? "bg-kkc-navy text-white dark:bg-kkc-orange shadow-xs"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {copy.signup}
          </button>
        </div>

        {role === "partner" && (
          <div className="mb-3 flex justify-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-kkc-orange-soft dark:bg-kkc-orange/20 text-kkc-orange text-[11px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-kkc-orange" />
              {copy.partnerBadge}
            </span>
          </div>
        )}

        <p className="text-xs text-slate-500 dark:text-slate-400 text-center mb-4">{copy.subtitle}</p>

        {errorMsg && (
          <div className="mb-3 px-3.5 py-2.5 rounded-2xl bg-red-50 dark:bg-red-500/15 border border-red-200 dark:border-red-500/30 text-xs font-semibold text-red-600 dark:text-red-300 text-center">
            {errorMsg}
          </div>
        )}

        {/* Quick Social Login Buttons: Google + 2x2 Grid (LINE, WhatsApp, X, WeChat) */}
        <div className="space-y-2 mb-4">
          <button
            type="button"
            onClick={() => handleSocialLogin("Google")}
            className="w-full py-2.5 px-4 rounded-full bg-white dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 hover:border-kkc-navy font-semibold text-sm flex items-center justify-center gap-2.5 active:scale-[0.98] transition cursor-pointer"
          >
            <ProviderIcon name="Google" />
            <span>{copy.google}</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleSocialLogin("Facebook")}
              className="py-2.5 px-3 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition cursor-pointer"
            >
              <ProviderIcon name="Facebook" />
              <span>Facebook</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialLogin("Instagram")}
              className="py-2.5 px-3 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-95 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition cursor-pointer"
            >
              <ProviderIcon name="Instagram" />
              <span>Instagram</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialLogin("LINE")}
              className="py-2.5 px-3 rounded-full bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition cursor-pointer"
            >
              <ProviderIcon name="LINE" />
              <span>{copy.line}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialLogin("WhatsApp")}
              className="py-2.5 px-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition cursor-pointer"
            >
              <ProviderIcon name="WhatsApp" />
              <span>{copy.whatsapp}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialLogin("X")}
              className="py-2.5 px-3 rounded-full bg-[#0F1419] hover:bg-black dark:border dark:border-slate-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition cursor-pointer"
            >
              <ProviderIcon name="X" />
              <span>{copy.x}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialLogin("WeChat")}
              className="py-2.5 px-3 rounded-full bg-[#07C160] hover:bg-[#06ad56] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition cursor-pointer"
            >
              <ProviderIcon name="WeChat" />
              <span>{copy.wechat}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 my-4 text-xs text-slate-400">
          <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          <span>{copy.or}</span>
          <span className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
        </div>

        {/* Email Form */}
        <form onSubmit={handleEmailSubmit} className="space-y-3">
          {mode === "signup" && (
            <input
              type="text"
              name="name"
              required
              placeholder={copy.namePlaceholder}
              className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
            />
          )}

          <input
            type="email"
            name="email"
            required
            placeholder={copy.emailPlaceholder}
            className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
          />
          <input
            type="password"
            name="password"
            required
            minLength={6}
            placeholder={copy.passwordPlaceholder}
            className="w-full px-4 py-2.5 rounded-xl bg-kkc-ice dark:bg-kkc-dark border border-slate-200 dark:border-slate-700 text-base outline-none focus:border-kkc-orange"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-full bg-kkc-orange hover:bg-kkc-orange-dark disabled:opacity-60 text-white font-bold text-sm shadow-md shadow-kkc-orange/25 active:scale-[0.98] transition cursor-pointer"
          >
            {submitting
              ? "กำลังดำเนินการ..."
              : mode === "login"
              ? copy.submitLogin
              : copy.submitSignup}
          </button>
        </form>

        {/* Bottom Business Partner Switch Link */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-center text-xs">
          {role === "visitor" ? (
            <p className="text-slate-500 dark:text-slate-400">
              {copy.partnerPrompt}{" "}
              <button
                type="button"
                onClick={() => setRole("partner")}
                className="font-bold text-kkc-orange hover:underline cursor-pointer"
              >
                {copy.partnerClick}
              </button>
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setRole("visitor")}
              className="font-semibold text-slate-400 hover:text-kkc-navy dark:hover:text-white cursor-pointer"
            >
              ← {copy.backToVisitor}
            </button>
          )}
        </div>

        <p className="mt-2.5 text-center text-[11px] text-slate-400">
          {copy.legalPrefix}{" "}
          <Link
            href="/privacy"
            onClick={() => setAuthModalOpen(false)}
            className="text-kkc-orange hover:underline font-semibold"
          >
            {copy.privacy}
          </Link>{" "}
          &{" "}
          <Link
            href="/terms"
            onClick={() => setAuthModalOpen(false)}
            className="text-kkc-orange hover:underline font-semibold"
          >
            {copy.terms}
          </Link>
        </p>
      </div>
    </div>
  );
}
