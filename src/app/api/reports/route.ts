import { NextResponse } from "next/server";

const mockReports = [
  { id: "rep_1", title: "Enrollment Summary", category: "ACADEMIC", rowCount: 154, createdBy: "Super Admin" },
  { id: "rep_2", title: "Revenue Distributions Ledger", category: "FINANCIAL", rowCount: 42, createdBy: "Institution Admin" },
  { id: "rep_3", title: "Low Attendance Alarm list", category: "ATTENDANCE", rowCount: 12, createdBy: "System automated" },
];

export async function GET() {
  return NextResponse.json({ success: true, reports: mockReports });
}
