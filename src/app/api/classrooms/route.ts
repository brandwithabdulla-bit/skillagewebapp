import { NextResponse } from "next/server";

const mockRooms = [
  { id: "rm_1", name: "Room 4A", capacity: 60, building: "Science Block", floor: "Floor 4", status: "ACTIVE", facilities: JSON.stringify(["Projector", "AC", "Whiteboard"]) },
  { id: "rm_2", name: "CS Lab 2", capacity: 40, building: "Engineering Block", floor: "Floor 2", status: "ACTIVE", facilities: JSON.stringify(["Computers", "Projector", "AC"]) },
  { id: "rm_3", name: "Seminar Hall 1", capacity: 150, building: "Main Block", floor: "Floor 1", status: "ACTIVE", facilities: JSON.stringify(["Sound System", "AC", "Projector"]) },
];

export async function GET() {
  return NextResponse.json({ success: true, classrooms: mockRooms });
}
