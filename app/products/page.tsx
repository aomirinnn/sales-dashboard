import Card from "@/components/ui/Card";

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-sm font-semibold text-[#212121] mb-4">รายงานยอดขายรายสินค้า</h2>
        <div className="h-64 flex items-center justify-center text-[#BDBDBD] text-sm">
          กรุณานำเข้าข้อมูลก่อน
        </div>
      </Card>
    </div>
  );
}
