import { NextResponse } from "next/server";

export async function GET(request: Request) {
  return NextResponse.json({
    success: true,
    data: {
      motivationalQuote: "Education is not the learning of facts, but the training of the mind to think. — Albert Einstein",
      lastBackup: "July 24, 2026, 04:00 AM (IST)",
      systemStatus: "Healthy",
      activeAcademicYear: "2026-2027",
      activeTerm: "Term 1 (First Quarter)",
    },
  });
}
