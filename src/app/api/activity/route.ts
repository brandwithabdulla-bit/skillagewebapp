import { NextResponse } from "next/server";

let mockActivities = [
  {
    id: "act_1",
    title: "AI Development Hackathon",
    description: "Build a production-ready chatbot system using Next.js/Vite.",
    department: "Computer Science",
    course: "B.Tech Computer Science",
    semester: "Semester 1",
    section: "Section A",
    date: "2026-07-26",
    venue: "Main Audi Hall 2",
    maxMarks: 100,
    evaluationType: "HYBRID",
    activityHours: 8,
    certificateAvailable: true,
  },
  {
    id: "act_2",
    title: "Syllabus Group Presentation",
    description: "Present database normalization schemas mapping diagrams.",
    department: "Computer Science",
    course: "B.Tech Computer Science",
    semester: "Semester 1",
    section: "Section B",
    date: "2026-07-28",
    venue: "Seminar Room 4A",
    maxMarks: 50,
    evaluationType: "PEER_REVIEW",
    activityHours: 3,
    certificateAvailable: false,
  }
];

export async function GET() {
  return NextResponse.json({ success: true, activities: mockActivities });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.title || !body.date) {
      return NextResponse.json({ success: false, error: "Title and date are required." }, { status: 400 });
    }

    const newAct = {
      id: `act_${Date.now()}`,
      title: body.title,
      description: body.description || "",
      department: body.department || "Computer Science",
      course: body.course || "B.Tech Computer Science",
      semester: body.semester || "Semester 1",
      section: body.section || "Section A",
      date: body.date,
      venue: body.venue || "Campus Hall",
      maxMarks: Number(body.maxMarks) || 100,
      evaluationType: body.evaluationType || "HYBRID",
      activityHours: Number(body.activityHours) || 2,
      certificateAvailable: body.certificateAvailable ?? true,
    };

    mockActivities.push(newAct);
    return NextResponse.json({ success: true, activity: newAct });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to create activity." }, { status: 500 });
  }
}
