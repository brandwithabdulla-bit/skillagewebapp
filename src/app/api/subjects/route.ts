import { NextResponse } from "next/server";

const mockSubjects = [
  { id: "sub_1", name: "Programming in C", code: "CS101", department: "Computer Science", program: "BCA", semester: 1, credits: 4, faculty: "Dr. Ananya Sen", hours: 4, type: "Theory + Practical" },
  { id: "sub_2", name: "Applied Mathematics", code: "MA102", department: "Mathematics", program: "B.Tech", semester: 1, credits: 3, faculty: "Prof. Rajesh Kumar", hours: 3, type: "Theory" },
  { id: "sub_3", name: "Physics Lab", code: "PH102L", department: "Physics", program: "B.Tech", semester: 1, credits: 2, faculty: "Ms. Shalini Gupta", hours: 4, type: "Practical" },
];

export async function GET() {
  return NextResponse.json({ success: true, subjects: mockSubjects });
}
