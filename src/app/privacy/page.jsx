import LegalClient from "../../components/LegalClient";

export const metadata = {
  title: "นโยบายความเป็นส่วนตัว (PDPA)",
  description: "นโยบายความเป็นส่วนตัวและการคุ้มครองข้อมูลส่วนบุคคลตาม พ.ร.บ. PDPA ของ Thisiskkc (thisiskkc.com)"
};

export default function PrivacyPage() {
  return <LegalClient type="privacy" />;
}
