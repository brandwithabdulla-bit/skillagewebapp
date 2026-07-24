import { NextResponse } from "next/server";

let mockHomework = [
  {
    id: "hw_1",
    title: "Newtonian Physics Problems",
    subjectCode: "PH101",
    course: "B.Tech Mechanical Eng",
    department: "Physics",
    semester: "Semester 1",
    section: "Section A",
    facultyName: "Ms. Shalini Gupta",
    dueDate: "2026-07-28",
    dueTime: "11:59 PM",
    maxMarks: 50,
    difficulty: "Medium",
    priority: "High",
    status: "PUBLISHED",
    estimatedDuration: "2 hours",
    description: "Solve questions 1 through 10 in Chapter 3.",
    instructions: "Attach scanned PDF version showing complete step-by-step derivations.",
  },
  {
    id: "hw_2",
    title: "React Components Worksheet",
    subjectCode: "CS101",
    course: "B.Tech Computer Science",
    department: "Computer Science",
    semester: "Semester 1",
    section: "Section B",
    facultyName: "Dr. Ananya Sen",
    dueDate: "2026-07-30",
    dueTime: "11:59 PM",
    maxMarks: 100,
    difficulty: "Hard",
    priority: "High",
    status: "DRAFT",
    estimatedDuration: "4 hours",
    description: "Build a modular visual card using Tailwind CSS/Framer Motion.",
    instructions: "Link GitHub repository url and push working code.",
  }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    const hw = mockHomework.find(item => item.id === id);
    if (!hw) {
      return NextResponse.json({ success: false, error: "Homework record not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true, homework: hw });
  }

  return NextResponse.json({ success: true, homework: mockHomework });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title || !body.subjectCode) {
      return NextResponse.json({ success: false, error: "Title and Subject Code are required." }, { status: 400 });
    }

    const newHw = {
      id: `hw_${Date.now()}`,
      title: body.title,
      subjectCode: body.subjectCode,
      course: body.course || "General",
      department: body.department || "General",
      semester: body.semester || "Semester 1",
      section: body.section || "Section A",
      facultyName: body.facultyName || "Campus Faculty",
      dueDate: body.dueDate || "2026-07-29",
      dueTime: body.dueTime || "11:59 PM",
      maxMarks: Number(body.maxMarks) || 50,
      difficulty: body.difficulty || "Medium",
      priority: body.priority || "Medium",
      status: body.status || "PUBLISHED",
      estimatedDuration: body.estimatedDuration || "2 hours",
      description: body.description || "",
      instructions: body.instructions || "",
    };

    mockHomework.push(newHw);
    return NextResponse.json({ success: true, homework: newHw });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to save homework." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ success: false, error: "ID is required." }, { status: 400 });
  }

  mockHomework = mockHomework.filter(hw => hw.id !== id);
  return NextResponse.json({ success: true, message: "Homework archived." });
}
