export const AD_PACKAGES = [
  {
    id: "popup-splash",
    name: "Homepage Popup Banner",
    thName: "ป้าย Popup เปิดเว็บ (High Impact)",
    placementLabel: "เด้งแสดงเด่นกลางจอเมื่อเข้าหน้าแรก (กดปิดได้ทันที)",
    desktopSize: "520 × 600 px",
    mobileSize: "340 × 440 px",
    pricePerMonth: 5900,
    pricePerWeek: 1900,
    bgImage: "/assets/hero-khonkaen.jpg",
    badge: "เด่นที่สุด • เห็นทันที"
  },
  {
    id: "home-leaderboard",
    name: "Homepage Spotlight Banner",
    thName: "ป้ายโฆษณาหน้าแรก (ตำแหน่งพรีเมียม)",
    placementLabel: "หน้าแรก (/) คั่นกลางระหว่างที่พักและ Explore KKC",
    desktopSize: "970 × 180 px",
    mobileSize: "358 × 260 px",
    pricePerMonth: 3900,
    pricePerWeek: 1200,
    bgImage: "/assets/event-concert.jpg",
    badge: "ยอดวิวสูงสุด"
  },
  {
    id: "car-rental",
    name: "Car Rental & Transport Partner",
    thName: "ป้ายรถเช่าสนามบิน KKC & บขส. 3",
    placementLabel: "แสดง 4 หน้า: หน้าแรก (/), /kkc-airport, /trip, /districts",
    desktopSize: "728 × 140 px",
    mobileSize: "358 × 205 px",
    pricePerMonth: 2900,
    pricePerWeek: 990,
    bgImage: "/assets/zone-lake.jpg",
    badge: "คุ้มค่าที่สุด"
  },
  {
    id: "stays-top",
    name: "Stays & Hotel Featured Slot",
    thName: "ป้ายโปรโมตที่พัก & คาเฟ่เด่น",
    placementLabel: "แสดงเหนือรายการที่พักขอนแก่น (/stays)",
    desktopSize: "728 × 140 px",
    mobileSize: "358 × 200 px",
    pricePerMonth: 1900,
    pricePerWeek: 690,
    bgImage: "/assets/hotel-grand.jpg",
    badge: "เจาะกลุ่มจองที่พัก"
  }
];

export const AD_DURATIONS = [
  { value: "7d", label: "7 วัน (ทดลองลงโฆษณา)", multiplier: "week" },
  { value: "30d", label: "30 วัน (ยอดนิยม)", multiplier: "month" },
  { value: "90d", label: "90 วัน (ประหยัด 15%)", multiplier: "quarter" }
];

export const PAYMENT_INFO = {
  bankName: "ธนาคารกสิกรไทย (KBANK)",
  accountName: "บจก. ดิสอีสเคเคซี ขอนแก่น (Thisiskkc)",
  accountNumber: "142-8-99012-4",
  promptPayId: "0105569012345"
};

export function calcAdPrice(pkg, durationValue) {
  if (!pkg) return 0;
  if (durationValue === "7d") return pkg.pricePerWeek;
  if (durationValue === "90d") return Math.round(pkg.pricePerMonth * 3 * 0.85);
  return pkg.pricePerMonth;
}
