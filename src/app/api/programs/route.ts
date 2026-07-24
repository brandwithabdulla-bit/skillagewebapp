import { NextResponse } from "next/server";

const mockPrograms = [
  { id: "prg_1", name: "BCA (Bachelor of Computer Applications)", duration: "3 Years", semesters: 6, department: "Computer Science", credits: 120, status: "ACTIVE" },
  { id: "prg_2", name: "B.Tech Computer Science", duration: "4 Years", semesters: 8, department: "Computer Science", credits: 160, status: "ACTIVE" },
  { id: "prg_3", name: "M.Sc. Mathematics", duration: "2 Years", semesters: 4, department: "Mathematics", credits: 80, status: "ACTIVE" },
];

export async function GET() {
  return NextResponse.json({ success: true, programs: mockPrograms });
}
