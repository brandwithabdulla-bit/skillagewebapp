import { NextResponse } from "next/server";

const mockAllocations = [
  { id: "ca_1", facultyName: "Dr. Ananya Sen", subjectCode: "CS101", semester: "Semester 1", batchName: "2026 Batch", section: "Section A", weeklyHours: 4, maxWeeklyHours: 20, loadPct: 80.0 },
  { id: "ca_2", facultyName: "Prof. Rajesh Kumar", subjectCode: "MA102", semester: "Semester 1", batchName: "2026 Batch", section: "Section B", weeklyHours: 4, maxWeeklyHours: 20, loadPct: 100.0 },
];

export async function GET() {
  return NextResponse.json({ success: true, allocations: mockAllocations });
}
