import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const facultyId = searchParams.get("facultyId") || "fac_1";

  // Mock schedule slots: 1 = Mon, 5 = Fri
  return NextResponse.json({
    success: true,
    data: [
      { id: "slot_1", dayOfWeek: 1, timeSlot: "09:00 AM - 10:00 AM", classroom: "Room 4A", subjectCode: "CS101", courseName: "B.Tech Computer Science", section: "Section A", type: "LECTURE" },
      { id: "slot_2", dayOfWeek: 1, timeSlot: "11:00 AM - 01:00 PM", classroom: "CS Lab 2", subjectCode: "CS101L", courseName: "B.Tech Computer Science", section: "Section B", type: "LAB" },
      { id: "slot_3", dayOfWeek: 2, timeSlot: "10:00 AM - 11:00 AM", classroom: "Room 3C", subjectCode: "MA102", courseName: "B.Tech Electrical Eng", section: "Section A", type: "LECTURE" },
      { id: "slot_4", dayOfWeek: 3, timeSlot: "09:00 AM - 10:00 AM", classroom: "Room 4A", subjectCode: "CS101", courseName: "B.Tech Computer Science", section: "Section A", type: "LECTURE" },
      { id: "slot_5", dayOfWeek: 4, timeSlot: "02:00 PM - 03:00 PM", classroom: "Room 3C", subjectCode: "MA102", courseName: "B.Tech Electrical Eng", section: "Section A", type: "LECTURE" },
      { id: "slot_6", dayOfWeek: 5, timeSlot: "11:00 AM - 12:00 PM", classroom: "Seminar Hall 1", subjectCode: "SEM101", courseName: "All Branches", section: "General", type: "ONLINE" },
    ],
  });
}
