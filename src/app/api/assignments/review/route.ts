import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { submissionId, marks, feedback, rubricScores } = await request.json();

    return NextResponse.json({
      success: true,
      review: {
        submissionId,
        marksObtained: Number(marks) || 85,
        feedbackNotes: feedback || "Excellent code design, tests clear.",
        rubricScores: rubricScores || {},
        status: "REVIEWED",
      }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to grade assignment." }, { status: 500 });
  }
}
