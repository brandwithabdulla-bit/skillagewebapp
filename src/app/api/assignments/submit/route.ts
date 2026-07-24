import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({
      success: true,
      submission: {
        id: `asgsub_${Date.now()}`,
        assignmentId: body.assignmentId,
        studentId: body.studentId || "std_1",
        submittedAt: new Date().toISOString(),
        status: "SUBMITTED",
        fileName: body.fileName || "normalizer_module_cs.zip",
        fileSize: 2048576, // 2MB
      }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to submit assignment." }, { status: 500 });
  }
}
