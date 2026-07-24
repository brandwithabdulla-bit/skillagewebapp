import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { submissionId, presentationSkill, knowledge, communication, confidence, creativity, practicalApp, timeManagement, qaHandling, comments } = await request.json();

    if (!submissionId) {
      return NextResponse.json({ success: false, error: "Submission ID is required." }, { status: 400 });
    }

    const totalScore = (
      (Number(presentationSkill) || 10) + 
      (Number(knowledge) || 10) + 
      (Number(communication) || 10) + 
      (Number(confidence) || 10) + 
      (Number(creativity) || 10) + 
      (Number(practicalApp) || 10) + 
      (Number(timeManagement) || 10) + 
      (Number(qaHandling) || 10)
    ) / 8; // average score out of 10

    return NextResponse.json({
      success: true,
      evaluation: {
        id: `eval_${Date.now()}`,
        submissionId,
        score: totalScore * 10, // scale to 100%
        comments: comments || "Excellent confidence and timing.",
      }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to save evaluation." }, { status: 500 });
  }
}
