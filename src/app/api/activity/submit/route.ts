import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { activityId, studentId, fileUrl, fileName, externalUrl } = await request.json();

    if (!activityId || !studentId) {
      return NextResponse.json({ success: false, error: "Activity ID and Student ID are required." }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      submission: {
        id: `actsub_${Date.now()}`,
        activityId,
        studentId,
        submittedAt: new Date().toISOString(),
        status: "SUBMITTED",
        fileName: fileName || "presentation_slides_normalization.pptx",
        fileUrl: fileUrl || "#",
        externalUrl: externalUrl || null,
      }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to submit activity project." }, { status: 500 });
  }
}
