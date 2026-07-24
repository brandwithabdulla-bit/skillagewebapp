import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { records } = await request.json(); // array of { studentId, status, remarks }

    if (!records || !Array.isArray(records)) {
      return NextResponse.json({ success: false, error: "Records array is required." }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: `Successfully processed bulk attendance for ${records.length} students.`,
      markedCount: records.length,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to record bulk attendance." }, { status: 500 });
  }
}
