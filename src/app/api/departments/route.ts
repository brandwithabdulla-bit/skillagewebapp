import { NextResponse } from "next/server";

const mockDepts = [
  { id: "dept_1", name: "Computer Science", code: "CS", hod: "Dr. Ananya Sen", status: "ACTIVE", facultyCount: 48, studentCount: 450, color: "#1AB5A4" },
  { id: "dept_2", name: "Mathematics", code: "MA", hod: "Prof. Rajesh Kumar", status: "ACTIVE", facultyCount: 32, studentCount: 300, color: "#2F80ED" },
  { id: "dept_3", name: "Physics", code: "PH", hod: "Ms. Shalini Gupta", status: "ACTIVE", facultyCount: 28, studentCount: 260, color: "#F2C94C" },
];

export async function GET() {
  return NextResponse.json({ success: true, departments: mockDepts });
}
