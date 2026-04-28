import Card from "@/components/ui/Card";

export default function ImportPage() {
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-sm font-semibold text-[#212121] mb-4">นำเข้าข้อมูล</h2>
        <div className="h-64 flex items-center justify-center text-[#BDBDBD] text-sm border-2 border-dashed border-[#E0E0E0] rounded-lg">
          ลากไฟล์มาวางที่นี่ หรือคลิกเพื่อเลือกไฟล์
        </div>
      </Card>
    </div>
  );
}
