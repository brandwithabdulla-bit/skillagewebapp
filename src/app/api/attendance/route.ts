import { NextResponse } from "next/server";

let mockAttendance = [
  { id: "att_1", studentName: "Rahul Sharma", admissionNum: "ADM2026001", status: "PRESENT", date: "2026-07-24", remarks: "" },
  { id: "att_2", studentName: "Priya Patel", admissionNum: "ADM2026002", status: "ABSENT", date: "2026-07-24", remarks: "Sick leave" },
  { id: "att_3", studentName: "Amit Singh", admissionNum: "ADM2026003", status: "LATE", date: "2026-07-24", remarks: "Late bus" },
];

export async function GET() {
  return NextResponse.json({ success: true, attendance: mockAttendance });
}

export async function POST(request: Request) {
  try {
    const { studentId, status, date, remarks } = await request.json();
    if (!studentId || !status) {
      return NextResponse.json({ success: false, error: "Student ID and Status are required." }, { status: 400 });
    }

    const record = {
      id: `att_${Date.now()}`,
      studentName: "Rahul Sharma",
      admissionNum: "ADM2026001",
      status,
      date: date || "2026-07-24",
      remarks: remarks || "",
    };

    mockAttendance.push(record);
    return NextResponse.json({ success: true, record });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to update attendance." }, { status: 500 });
  }
}
