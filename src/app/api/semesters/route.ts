import { NextResponse } from "next/server";

const mockSemesters = [
  { id: "sem_1", programName: "BCA", semesterNumber: 1, startDate: "2026-06-01", endDate: "2026-11-30", status: "ACTIVE", creditsCount: 20 },
  { id: "sem_2", programName: "BCA", semesterNumber: 2, startDate: "2026-12-01", endDate: "2027-05-30", status: "INACTIVE", creditsCount: 20 },
];

export async function GET() {
  return NextResponse.json({ success: true, semesters: mockSemesters });
}
