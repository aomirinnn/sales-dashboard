"use client";

import { usePathname } from "next/navigation";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/":         { title: "Dashboard", subtitle: "ภาพรวมยอดขายทุกช่องทาง" },
  "/products": { title: "รายสินค้า", subtitle: "ยอดขายและสัดส่วนแยกตามสินค้า" },
  "/import":   { title: "นำเข้าข้อมูล", subtitle: "อัปโหลดไฟล์ Excel หรือ CSV" },
};

export default function Header() {
  const pathname = usePathname();
  const page = pageTitles[pathname] ?? { title: "Sales Dashboard", subtitle: "" };
  const today = new Date().toLocaleDateString("th-TH", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="h-16 bg-white border-b border-[#E0E0E0] px-6 flex items-center justify-between shrink-0">
      <div>
        <h1 className="text-lg font-semibold text-[#212121] leading-tight">{page.title}</h1>
        <p className="text-xs text-[#757575]">{page.subtitle}</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-xs text-[#9E9E9E]">{today}</span>
        <div className="w-8 h-8 rounded-full bg-[#E53935] flex items-center justify-center text-white text-xs font-semibold">
          SD
        </div>
      </div>
    </header>
  );
}
