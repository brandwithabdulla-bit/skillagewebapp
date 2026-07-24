import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { submissionId, marks, feedback, rubricScores } = await request.json();

    if (!submissionId) {
      return NextResponse.json({ success: false, error: "Submission ID is required." }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      review: {
        submissionId,
        marksObtained: Number(marks) || 45,
        feedbackNotes: feedback || "Great derivations. Well documented.",
        rubricScores: rubricScores || {},
        status: "REVIEWED",
        evaluatedAt: new Date().toISOString(),
      }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to submit evaluation review." }, { status: 500 });
  }
}
