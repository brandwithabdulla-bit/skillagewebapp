import { NextResponse } from "next/server";

const mockSections = [
  { id: "sec_1", name: "Section A", capacity: 40, classTeacher: "Dr. Ananya Sen", roomNumber: "Room 4A" },
  { id: "sec_2", name: "Section B", capacity: 40, classTeacher: "Prof. Rajesh Kumar", roomNumber: "Room 3C" },
];

export async function GET() {
  return NextResponse.json({ success: true, sections: mockSections });
}
