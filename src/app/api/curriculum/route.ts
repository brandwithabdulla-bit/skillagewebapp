import { NextResponse } from "next/server";

const mockCurriculum = [
  { id: "cur_1", programName: "BCA", semester: 1, subjectCode: "CS101", credits: 4, modules: ["Introduction to Programming", "Loops & Control Flow", "Arrays & Strings", "Structures & Pointers"] },
  { id: "cur_2", programName: "BCA", semester: 1, subjectCode: "MA102", credits: 3, modules: ["Limits & Continuity", "Differential Calculus", "Integral Calculus"] },
];

export async function GET() {
  return NextResponse.json({ success: true, curriculum: mockCurriculum });
}
