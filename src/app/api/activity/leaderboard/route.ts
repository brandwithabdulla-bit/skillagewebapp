import { NextResponse } from "next/server";

const mockLeaderboard = [
  { rank: 1, studentName: "Rahul Sharma", dept: "Computer Science", hours: 42, score: 95.5 },
  { rank: 2, studentName: "Priya Patel", dept: "Computer Science", hours: 38, score: 92.4 },
  { rank: 3, studentName: "Amit Singh", dept: "Physics", hours: 35, score: 88.0 },
];

export async function GET() {
  return NextResponse.json({ success: true, leaderboard: mockLeaderboard });
}
