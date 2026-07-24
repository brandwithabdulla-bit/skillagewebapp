import { NextResponse } from "next/server";

const mockBatches = [
  { id: "bt_1", name: "2026 Batch", status: "ACTIVE", studentsCount: 120 },
  { id: "bt_2", name: "2027 Batch", status: "ACTIVE", studentsCount: 140 },
  { id: "bt_3", name: "Weekend Batch", status: "ACTIVE", studentsCount: 45 },
];

export async function GET() {
  return NextResponse.json({ success: true, batches: mockBatches });
}
