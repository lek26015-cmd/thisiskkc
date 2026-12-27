"use client";

import Link from "next/link";
import { useApp } from "../context/AppContext";

const LEGAL_CONTENT = {
  privacy: {
    th: {
      badge: "PDPA • นโยบายความเป็นส่วนตัว",
      title: "นโยบายความเป็นส่วนตัวและการคุ้มครองข้อมูลส่วนบุคคล (PDPA)",
      updated: "อัปเดตล่าสุด: 7 ธันวาคม 2026",
      intro:
        "Thisiskkc (thisiskkc.com) ให้ความสำคัญกับความเป็นส่วนตัวของนักเดินทางและผู้ประกอบการในจังหวัดขอนแก่น เอกสารนี้อธิบายการเก็บรวบรวม ใช้ และคุ้มครองข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
      sections: [
        {
          heading: "1. ข้อมูลส่วนบุคคลที่เราเก็บรวบรวม",
          items: [
            "ข้อมูลบัญชีสมาชิกเมื่อเข้าสู่ระบบผ่าน Google, Facebook, Instagram, LINE, WhatsApp, X, WeChat หรืออีเมล (เช่น ชื่อที่แสดง อีเมล และรูปโปรไฟล์)",
            "ข้อมูลที่สมาชิกส่งเข้ามาร่วมแบ่งปันบนเว็บ เช่น พิกัดร้านคาเฟ่ แพลนเที่ยวข้ามอำเภอ หรือประกาศรับสมัครงาน",
            "ข้อมูลทางเทคนิคและคุกกี้ เช่น ภาษาที่เลือก (TH / EN / 中文) โหมดสว่าง/มืด และสถิติการเข้าชมหน้าเว็บ"
          ]
        },
        {
          heading: "2. วัตถุประสงค์การใช้ข้อมูล",
          items: [
            "เพื่อยืนยันตัวตนสมาชิกก่อนส่งข้อมูลร้านค้า แพลนเที่ยว หรือประกาศงาน ให้แอดมินตรวจสอบคุณภาพ",
            "เพื่อปรับปรุงเนื้อหาการท่องเที่ยวขอนแก่นครบ 20 อำเภอ แผนที่คาเฟ่ และตารางเปรียบเทียบราคาที่พัก",
            "เพื่อป้องกันสแปม การใช้งานที่ไม่เหมาะสม และรักษาความปลอดภัยของแพลตฟอร์ม"
          ]
        },
        {
          heading: "3. การเปิดเผยข้อมูลต่อบุคคลภายนอก",
          items: [
            "Thisiskkc ไม่มีนโยบายขายข้อมูลส่วนบุคคลของผู้ใช้ให้บุคคลภายนอก",
            "เมื่อผู้ใช้คลิกลิงก์ไปยังพาร์ตเนอร์จองที่พัก (Agoda, Trip.com, Traveloka, Booking.com) หรือผู้ให้บริการรถเช่า ข้อมูลการจองจะอยู่ภายใต้นโยบายความเป็นส่วนตัวของเว็บไซต์ปลายทางนั้นๆ"
          ]
        },
        {
          heading: "4. สิทธิของเจ้าของข้อมูลตาม พ.ร.บ. PDPA",
          items: [
            "สิทธิในการขอเข้าถึง ขอรับสำเนา หรือขอแก้ไขข้อมูลส่วนบุคคลให้ถูกต้อง",
            "สิทธิในการขอให้ลบหรือระงับการใช้ข้อมูลส่วนบุคคล รวมถึงการลบบัญชีสมาชิก",
            "สิทธิในการเพิกถอนความยินยอมคุกกี้ได้ตลอดเวลาที่หน้า นโยบายคุกกี้ (/cookies)"
          ]
        },
        {
          heading: "5. ช่องทางติดต่อเจ้าหน้าที่คุ้มครองข้อมูล (DPO)",
          items: [
            "อีเมล: privacy@thisiskkc.com | LINE Official: @thisiskkc",
            "ทีมงานจะดำเนินการตอบกลับคำขอใช้สิทธิ PDPA ของท่านภายใน 15 วันทำการ"
          ]
        }
      ]
    },
    en: {
      badge: "PDPA • PRIVACY POLICY",
      title: "Privacy Policy & Personal Data Protection (PDPA)",
      updated: "Last updated: December 7, 2026",
      intro:
        "Thisiskkc (thisiskkc.com) respects your privacy and complies with Thailand's Personal Data Protection Act B.E. 2562 (PDPA). This policy explains how we collect, use, and protect your data.",
      sections: [
        {
          heading: "1. Information We Collect",
          items: [
            "Account details when signing in via Google, LINE, or Email (display name, email address, avatar).",
            "User-submitted content such as cafe pins, custom Khon Kaen trip plans, and job listings sent for admin moderation.",
            "Technical preferences and cookies including language choice (TH / EN / 中文), dark mode, and anonymized analytics."
          ]
        },
        {
          heading: "2. How We Use Your Data",
          items: [
            "Authenticate users and moderate community submissions before publishing on Thisiskkc.",
            "Improve our 20-district Khon Kaen travel guides, interactive cafe map, and accommodation price comparisons.",
            "Prevent spam, abuse, and unauthorized activity on the platform."
          ]
        },
        {
          heading: "3. Third-Party Links & Partners",
          items: [
            "We never sell your personal information to third parties.",
            "When you click outbound partner links (Agoda, Trip.com, Traveloka, Booking.com, or car rental partners), your booking is governed by that partner's privacy policy."
          ]
        },
        {
          heading: "4. Your Rights Under PDPA",
          items: [
            "Right to access, correct, or request deletion of your personal data and account.",
            "Right to withdraw cookie consent at any time via our Cookie Preferences page (/cookies)."
          ]
        },
        {
          heading: "5. Contact Our Data Protection Team",
          items: ["Email: privacy@thisiskkc.com | LINE Official: @thisiskkc"]
        }
      ]
    },
    zh: {
      badge: "PDPA • 隐私政策",
      title: "隐私政策与个人数据保护 (PDPA)",
      updated: "最后更新：2026年12月7日",
      intro:
        "Thisiskkc (thisiskkc.com) 尊重您的隐私并遵守泰国《个人数据保护法》(PDPA)。本政策说明我们如何收集、使用和保护您的个人信息。",
      sections: [
        {
          heading: "1. 我们收集的信息",
          items: [
            "通过 Google、LINE 或电子邮件登录时的账号信息（昵称、邮箱等）。",
            "会员提交审核的内容，如孔敬咖啡馆推荐、20县自定行程或招聘信息。",
            "技术偏好与 Cookie，如语言设置 (TH / EN / 中文)、深色模式和匿名访问统计。"
          ]
        },
        {
          heading: "2. 信息使用目的",
          items: [
            "用于会员身份验证及管理员内容审核，保障平台信息真实可靠。",
            "持续优化孔敬20县旅游指南、咖啡馆地图及酒店比价功能。"
          ]
        },
        {
          heading: "3. 第三方合作伙伴",
          items: [
            "我们绝不向任何第三方出售您的个人数据。",
            "点击跳转至酒店平台（Agoda、Trip.com、Traveloka、Booking.com）或租车广告商后，交易受对方隐私政策约束。"
          ]
        },
        {
          heading: "4. 您的 PDPA 权利",
          items: [
            "您有权随时查询、更正或申请删除个人数据，并可在 Cookie 页面 (/cookies) 调整授权。",
            "联系邮箱：privacy@thisiskkc.com | LINE：@thisiskkc"
          ]
        }
      ]
    }
  },
  terms: {
    th: {
      badge: "TERMS OF USE • เงื่อนไขการใช้เว็บ",
      title: "ข้อกำหนดและเงื่อนไขการใช้เว็บไซต์",
      updated: "อัปเดตล่าสุด: 7 ธันวาคม 2026",
      intro:
        "การเข้าใช้งานเว็บไซต์ Thisiskkc (thisiskkc.com) ถือว่าท่านได้อ่าน เข้าใจ และยอมรับข้อกำหนดและเงื่อนไขการใช้งานดังต่อไปนี้",
      sections: [
        {
          heading: "1. ขอบเขตการให้บริการ",
          items: [
            "Thisiskkc เป็นแพลตฟอร์มให้ข้อมูลท่องเที่ยวขอนแก่นครบ 20 อำเภอ แผนที่คาเฟ่ วิธีเดินทางจาก บขส. 3 / สนามบิน KKC / รถไฟ และการเปรียบเทียบราคาที่พักเบื้องต้น",
            "ข้อมูลเวลาเปิด-ปิด ราคาที่พัก หรือค่าโดยสารอาจมีการเปลี่ยนแปลงตามผู้ให้บริการจริง โปรดตรวจสอบซ้ำก่อนออกเดินทาง"
          ]
        },
        {
          heading: "2. กติกาการส่งข้อมูลโดยสมาชิก (Community & Admin Review)",
          items: [
            "ผู้ที่ต้องการเพิ่มร้านคาเฟ่ แชร์แพลนเที่ยว หรือลงประกาศงานต้องเข้าสู่ระบบก่อนทุกครั้ง",
            "ข้อมูลที่ส่งเข้ามาทุกชิ้นจะต้องผ่านการตรวจสอบจากแอดมินก่อนเผยแพร่สาธารณะ เพื่อป้องกันสแปมและข้อมูลเท็จ",
            "ห้ามส่งเนื้อหาที่ละเมิดลิขสิทธิ์ หมิ่นประมาท ผิดกฎหมาย หรือแอบอ้างกิจการของผู้อื่น แอดมินสงวนสิทธิ์ในการปฏิเสธหรือลบข้อมูลโดยไม่ต้องแจ้งล่วงหน้า"
          ]
        },
        {
          heading: "3. ลิงก์พาร์ตเนอร์ที่พักและป้ายโฆษณารถเช่า",
          items: [
            "ตารางเปรียบเทียบราคาที่พัก (Agoda, Trip.com, Traveloka, Booking.com) และป้ายโฆษณารถเช่าเป็นการเชื่อมต่อไปยังผู้ให้บริการภายนอก",
            "Thisiskkc ไม่ใช่คู่สัญญาในการจองห้องพักหรือเช่ารถ การชำระเงิน การยกเลิก และการรับประกันบริการเป็นไปตามเงื่อนไขของพาร์ตเนอร์ปลายทาง"
          ]
        },
        {
          heading: "4. ทรัพย์สินทางปัญญา",
          items: [
            "โลโก้ ไอคอน ดีไซน์ และเนื้อหาที่จัดทำโดยทีมงาน Thisiskkc ได้รับความคุ้มครองตามกฎหมายลิขสิทธิ์ ห้ามคัดลอกเพื่อการค้าโดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร"
          ]
        }
      ]
    },
    en: {
      badge: "TERMS OF USE",
      title: "Terms & Conditions of Website Use",
      updated: "Last updated: December 7, 2026",
      intro:
        "By accessing or using Thisiskkc (thisiskkc.com), you agree to comply with the following terms and conditions.",
      sections: [
        {
          heading: "1. Platform Scope",
          items: [
            "Thisiskkc provides Khon Kaen travel guides across 20 districts, interactive cafe maps, arrival information (BKS 3, KKC Airport, Train), and hotel price comparisons.",
            "Prices, opening hours, and transport fares are provided for reference and may change without notice."
          ]
        },
        {
          heading: "2. Member Submissions & Admin Moderation",
          items: [
            "Users must sign in before submitting cafes, custom trip plans, or job listings.",
            "All submissions are reviewed by our admin team before going live. Spam, misleading info, or copyright-infringing content will be rejected or removed."
          ]
        },
        {
          heading: "3. Partner Bookings & Sponsored Ads",
          items: [
            "Hotel comparison links (Agoda, Trip.com, Traveloka, Booking.com) and car rental ads redirect to third-party providers.",
            "Thisiskkc is not a party to bookings or rental contracts; all payments and cancellations follow the respective provider's terms."
          ]
        },
        {
          heading: "4. Intellectual Property",
          items: [
            "Thisiskkc branding, logos, app icons, and original editorial content may not be copied for commercial use without written permission."
          ]
        }
      ]
    },
    zh: {
      badge: "使用条款",
      title: "网站使用条款与条件",
      updated: "最后更新：2026年12月7日",
      intro: "访问或使用 Thisiskkc (thisiskkc.com) 即表示您同意遵守以下条款与条件。",
      sections: [
        {
          heading: "1. 服务范围",
          items: [
            "Thisiskkc 提供孔敬20县旅游攻略、咖啡馆地图、机场/车站交通指南及酒店比价信息，实际价格与营业时间请以商家为准。"
          ]
        },
        {
          heading: "2. 会员投稿与审核",
          items: [
            "提交咖啡馆、行程计划或招聘信息需先登录账号，所有内容均须经管理员审核通过后方可公开展示。",
            "严禁发布垃圾广告、虚假信息或侵权内容，管理员有权拒绝或删除。"
          ]
        },
        {
          heading: "3. 第三方预订与广告",
          items: [
            "酒店比价链接（Agoda、Trip.com、Traveloka、Booking.com）及租车广告均跳转至第三方服务商，交易及售后条款以对方平台为准。"
          ]
        }
      ]
    }
  }
};

export default function LegalClient({ type = "privacy" }) {
  const { lang } = useApp();
  const doc = LEGAL_CONTENT[type]?.[lang] || LEGAL_CONTENT[type]?.th;

  const tabs = [
    {
      href: "/privacy",
      active: type === "privacy",
      label: lang === "en" ? "PDPA & Privacy" : lang === "zh" ? "PDPA 隐私政策" : "PDPA & ความเป็นส่วนตัว"
    },
    {
      href: "/terms",
      active: type === "terms",
      label: lang === "en" ? "Terms of Use" : lang === "zh" ? "使用条款" : "เงื่อนไขการใช้เว็บ"
    },
    {
      href: "/cookies",
      active: false,
      label: lang === "en" ? "Cookies" : lang === "zh" ? "Cookie 设置" : "ตั้งค่าคุกกี้"
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 md:py-10 space-y-5">
      {/* Legal Cross-Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition ${
              tab.active
                ? "bg-kkc-navy text-white dark:bg-kkc-orange shadow-xs"
                : "bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 text-kkc-navy dark:text-slate-300 hover:border-kkc-orange"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      {/* Header Banner */}
      <div className="rounded-3xl bg-kkc-navy text-white p-6 md:p-8 shadow-md space-y-2">
        <span className="inline-block px-3 py-1 rounded-full bg-kkc-orange text-[11px] font-bold">
          {doc.badge}
        </span>
        <h1 className="text-2xl md:text-3xl font-bold leading-snug">{doc.title}</h1>
        <p className="text-xs text-blue-200/90 font-semibold">{doc.updated}</p>
        <p className="text-xs md:text-sm text-blue-100/90 leading-relaxed pt-1">{doc.intro}</p>
      </div>

      {/* Policy Sections */}
      <div className="space-y-3.5">
        {doc.sections.map((sec) => (
          <section
            key={sec.heading}
            className="rounded-3xl bg-white dark:bg-kkc-card-dark border border-slate-200/80 dark:border-slate-800 p-5 space-y-2.5 shadow-xs"
          >
            <h2 className="font-bold text-sm md:text-base text-kkc-navy dark:text-white">
              {sec.heading}
            </h2>
            <ul className="space-y-2 text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {sec.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-kkc-orange shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="pt-2 flex items-center justify-between gap-2 text-xs font-bold">
        <Link href="/" className="text-kkc-blue dark:text-blue-400 hover:underline">
          {lang === "en" ? "← Back to Home" : lang === "zh" ? "← 返回首页" : "← กลับหน้าหลัก"}
        </Link>
        <Link href="/cookies" className="text-kkc-orange hover:underline">
          {lang === "en" ? "Manage Cookie Consent →" : lang === "zh" ? "管理 Cookie 授权 →" : "จัดการการยินยอมคุกกี้ →"}
        </Link>
      </div>
    </div>
  );
}
