import { NextResponse } from "next/server";

const mockCourses = [
  { id: "crs_1", name: "Data Structures", code: "CS201", department: "Computer Science", program: "BCA", credits: 4, semester: 3, status: "ACTIVE" },
  { id: "crs_2", name: "Calculus Limits", code: "MA102", department: "Mathematics", program: "B.Tech", credits: 3, semester: 1, status: "ACTIVE" },
  { id: "crs_3", name: "Quantum Physics Introduction", code: "PH101", department: "Physics", program: "B.Tech", credits: 3, semester: 1, status: "ACTIVE" },
];

export async function GET() {
  return NextResponse.json({ success: true, courses: mockCourses });
}
