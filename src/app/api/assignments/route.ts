import { NextResponse } from "next/server";

let mockAssignments = [
  {
    id: "asg_1",
    title: "Web normalization algorithms",
    subjectCode: "CS101",
    course: "B.Tech Computer Science",
    department: "Computer Science",
    semester: "Semester 1",
    facultyName: "Dr. Ananya Sen",
    dueDate: "2026-07-29",
    maxMarks: 100,
    passingMarks: 40,
    allowedFileTypes: "PDF, ZIP",
    type: "Coding Project",
    instructions: "Submit complete zip file containing package.json and working code.",
  }
];

export async function GET() {
  return NextResponse.json({ success: true, assignments: mockAssignments });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title || !body.subjectCode) {
      return NextResponse.json({ success: false, error: "Title and Subject are required." }, { status: 400 });
    }

    const newAsg = {
      id: `asg_${Date.now()}`,
      title: body.title,
      subjectCode: body.subjectCode,
      course: body.course || "B.Tech",
      department: body.department || "Computer Science",
      semester: body.semester || "Semester 1",
      facultyName: body.facultyName || "Campus Faculty",
      dueDate: body.dueDate || "2026-07-30",
      maxMarks: Number(body.maxMarks) || 100,
      passingMarks: Number(body.passingMarks) || 40,
      allowedFileTypes: body.allowedFileTypes || "PDF, ZIP",
      type: body.type || "Coding Project",
      instructions: body.instructions || "",
    };

    mockAssignments.push(newAsg);
    return NextResponse.json({ success: true, assignment: newAsg });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to create assignment." }, { status: 500 });
  }
}
