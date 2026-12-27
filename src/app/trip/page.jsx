import TripClient from "../../components/TripClient";

export const metadata = {
  title: "ขอนแก่น เที่ยวไหนดี? แพลนเที่ยวขอนแก่น 1 วัน / 2 วัน 1 คืน โดยคนพื้นที่",
  description:
    "คำตอบสำหรับคำถาม ขอนแก่น เที่ยวไหนดี? รวมแพลนเที่ยวขอนแก่น 1 วัน, 2 วัน 1 คืน, สายกิน-คาเฟ่ พร้อมที่พักขอนแก่นแนะนำและปุ่มส่งแพลนให้เพื่อนใน LINE"
};

export default function TripPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "ขอนแก่น เที่ยวไหนดี?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "แลนด์มาร์กห้ามพลาดในขอนแก่น ได้แก่ พระมหาธาตุแก่นนคร (วัดหนองแวง 9 ชั้น), สวนสาธารณะบึงแก่นนคร, โซนคาเฟ่กังสดาลและ Columbo Craft Village หลัง มข., ตลาดต้นตาล, ถนนคนเดินขอนแก่น (วันเสาร์) และเขื่อนอุบลรัตน์"
        }
      },
      {
        "@type": "Question",
        name: "เที่ยวขอนแก่น 2 วัน 1 คืน พักโซนไหนดี?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "แนะนำพักโซนในเมือง/เซ็นทรัล โซนริมบึงแก่นนคร หรือโซนกังสดาลใกล้ มข. เดินทางสะดวก ใกล้ร้านอาหารและห่างสนามบินขอนแก่น (KKC) เพียง 10–15 นาที"
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <TripClient />
    </>
  );
}
