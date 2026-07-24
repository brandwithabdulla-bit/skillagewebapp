import { NextResponse } from "next/server";

const mockTimetable = [
  { id: "tt_1", facultyId: "fac_2", facultyName: "Dr. Ananya Sen", subjectCode: "CS101", classroom: "Room 4A", section: "Section A", dayOfWeek: 1, timeSlot: "09:00 AM - 10:00 AM", type: "LECTURE" },
  { id: "tt_2", facultyId: "fac_2", facultyName: "Dr. Ananya Sen", subjectCode: "CS101L", classroom: "CS Lab 2", section: "Section B", dayOfWeek: 1, timeSlot: "11:00 AM - 01:00 PM", type: "LAB" },
  { id: "tt_3", facultyId: "fac_1", facultyName: "Prof. Rajesh Kumar", subjectCode: "MA102", classroom: "Room 3C", section: "Section A", dayOfWeek: 2, timeSlot: "10:00 AM - 11:00 AM", type: "LECTURE" },
];

export async function GET() {
  return NextResponse.json({ success: true, timetable: mockTimetable });
}

export async function POST(request: Request) {
  try {
    const { facultyId, classroom, dayOfWeek, timeSlot } = await request.json();

    // Check for mock conflicts: e.g. Dr. Ananya Sen is already teaching on Mon 9AM
    let conflict = null;
    if (facultyId === "fac_2" && dayOfWeek === 1 && timeSlot === "09:00 AM - 10:00 AM") {
      conflict = { type: "FACULTY_CONFLICT", message: "Dr. Ananya Sen is already allocated to CS101 in Room 4A." };
    } else if (classroom === "Room 4A" && dayOfWeek === 1 && timeSlot === "09:00 AM - 10:00 AM") {
      conflict = { type: "ROOM_CONFLICT", message: "Room 4A is already occupied by Section A CS101 lecture." };
    }

    return NextResponse.json({
      success: !conflict,
      conflict,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to validate slots." }, { status: 500 });
  }
}
