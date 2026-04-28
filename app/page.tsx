import Card from "@/components/ui/Card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "ยอดขายรวม", value: "฿0", sub: "ยังไม่มีข้อมูล" },
          { label: "จำนวนออเดอร์", value: "0", sub: "ออเดอร์" },
          { label: "สินค้าที่ขาย", value: "0", sub: "รายการ" },
          { label: "เฉลี่ยต่อออเดอร์", value: "฿0", sub: "ต่อออเดอร์" },
        ].map((card) => (
          <Card key={card.label}>
            <p className="text-sm text-[#757575]">{card.label}</p>
            <p className="text-2xl font-semibold text-[#212121] font-[family-name:var(--font-jetbrains)] mt-1">{card.value}</p>
            <p className="text-xs text-[#9E9E9E] mt-0.5">{card.sub}</p>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Card className="xl:col-span-1">
          <h2 className="text-sm font-semibold text-[#212121] mb-4">สัดส่วนยอดขายตามช่องทาง</h2>
          <div className="h-48 flex items-center justify-center text-[#BDBDBD] text-sm">
            กรุณานำเข้าข้อมูลก่อน
          </div>
        </Card>
        <Card className="xl:col-span-2">
          <h2 className="text-sm font-semibold text-[#212121] mb-4">ยอดขายรายสัปดาห์</h2>
          <div className="h-48 flex items-center justify-center text-[#BDBDBD] text-sm">
            กรุณานำเข้าข้อมูลก่อน
          </div>
        </Card>
      </div>

      {/* Line chart */}
      <Card>
        <h2 className="text-sm font-semibold text-[#212121] mb-4">แนวโน้มยอดขายรายเดือน</h2>
        <div className="h-48 flex items-center justify-center text-[#BDBDBD] text-sm">
          กรุณานำเข้าข้อมูลก่อน
        </div>
      </Card>
    </div>
  );
}
