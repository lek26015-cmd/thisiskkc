import AdminClient from "../../components/AdminClient";

export const metadata = {
  title: "Admin Moderation — ตรวจสอบรายการก่อนขึ้นเว็บ",
  description: "ระบบแอดมินตรวจสอบและอนุมัติร้านคาเฟ่หรือข้อมูลที่สมาชิกส่งเข้ามาก่อนเผยแพร่บน Thisiskkc"
};

export default function AdminPage() {
  return <AdminClient />;
}
