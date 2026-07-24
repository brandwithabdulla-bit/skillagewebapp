import { NextResponse } from "next/server";

const mockGrades = [
  { id: "gd_1", gradeName: "A+", minPct: 90.0, maxPct: 100.0, gradePoint: 10.0, remarks: "Outstanding performance" },
  { id: "gd_2", gradeName: "A", minPct: 80.0, maxPct: 89.9, gradePoint: 9.0, remarks: "Excellent performance" },
  { id: "gd_3", gradeName: "B+", minPct: 70.0, maxPct: 79.9, gradePoint: 8.0, remarks: "Very Good performance" },
  { id: "gd_4", gradeName: "B", minPct: 60.0, maxPct: 69.9, gradePoint: 7.0, remarks: "Good performance" },
  { id: "gd_5", gradeName: "F", minPct: 0.0, maxPct: 39.9, gradePoint: 0.0, remarks: "Failed to clear" },
];

export async function GET() {
  return NextResponse.json({ success: true, grades: mockGrades });
}
