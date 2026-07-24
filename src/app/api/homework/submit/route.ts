import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { homeworkId, studentId, fileUrl, fileName, githubUrl } = await request.json();

    if (!homeworkId || !studentId) {
      return NextResponse.json({ success: false, error: "Missing required homeworkId or studentId." }, { status: 400 });
    }

    // Determine late submission mockup flag
    const isLate = true;

    return NextResponse.json({
      success: true,
      submission: {
        id: `sub_${Date.now()}`,
        homeworkId,
        studentId,
        submittedAt: new Date().toISOString(),
        status: isLate ? "LATE" : "SUBMITTED",
        fileName: fileName || "workbook_derivation_phy.pdf",
        fileSize: 1048576, // 1MB
        githubUrl: githubUrl || null,
        version: 1,
      }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to process student submission." }, { status: 500 });
  }
}
