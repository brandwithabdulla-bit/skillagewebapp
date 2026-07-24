import { NextResponse } from "next/server";

let mockLeaves = [
  { id: "lv_1", studentName: "Rahul Sharma", leaveType: "MEDICAL", reason: "Viral fever", fromDate: "2026-07-25", toDate: "2026-07-28", status: "PENDING", comments: "", certificateUrl: null },
  { id: "lv_2", studentName: "Amit Singh", leaveType: "CASUAL", reason: "Sister wedding", fromDate: "2026-07-29", toDate: "2026-07-31", status: "APPROVED", comments: "Family event", certificateUrl: null },
];

export async function GET() {
  return NextResponse.json({ success: true, leaves: mockLeaves });
}

export async function POST(request: Request) {
  try {
    const { studentId, leaveType, reason, fromDate, toDate } = await request.json();
    if (!leaveType || !fromDate || !toDate) {
      return NextResponse.json({ success: false, error: "Required fields missing." }, { status: 400 });
    }

    const newLv = {
      id: `lv_${Date.now()}`,
      studentName: "Student Applicant",
      leaveType,
      reason: reason || "",
      fromDate,
      toDate,
      status: "PENDING",
      comments: "",
      certificateUrl: null,
    };

    mockLeaves.push(newLv);
    return NextResponse.json({ success: true, leave: newLv });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to create leave request." }, { status: 500 });
  }
}
