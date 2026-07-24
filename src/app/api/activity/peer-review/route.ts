import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { submissionId, evaluatorId, presentation, communication, knowledge, creativity, teamwork, professionalism, comments } = await request.json();

    if (!submissionId || !evaluatorId) {
      return NextResponse.json({ success: false, error: "Submission ID and Evaluator ID are required." }, { status: 400 });
    }

    const peerAvg = (
      (Number(presentation) || 5) +
      (Number(communication) || 5) +
      (Number(knowledge) || 5) +
      (Number(creativity) || 5) +
      (Number(teamwork) || 5) +
      (Number(professionalism) || 5)
    ) / 6;

    return NextResponse.json({
      success: true,
      review: {
        id: `peer_${Date.now()}`,
        submissionId,
        evaluatorId,
        score: peerAvg * 20, // scale to 100
        comments: comments || "Excellent slide visual layout.",
      }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to post peer review." }, { status: 500 });
  }
}
