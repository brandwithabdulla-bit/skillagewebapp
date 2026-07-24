import { NextResponse } from "next/server";

const mockExams = [
  { id: "ex_1", examName: "Midterm Internals", type: "INTERNAL", maxMarks: 50, passingMarks: 20, weightage: 30.0, duration: 90 },
  { id: "ex_2", examName: "Semester End Externals", type: "EXTERNAL", maxMarks: 100, passingMarks: 40, weightage: 70.0, duration: 180 },
];

export async function GET() {
  return NextResponse.json({ success: true, exams: mockExams });
}
