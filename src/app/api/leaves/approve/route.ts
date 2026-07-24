import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { leaveId, status, comments } = await request.json();

    if (!leaveId || !status) {
      return NextResponse.json({ success: false, error: "Leave ID and Status are required." }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      leave: {
        id: leaveId,
        status,
        comments: comments || "Approved by administration.",
        updatedAt: new Date().toISOString(),
      }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to update leave approval." }, { status: 500 });
  }
}
