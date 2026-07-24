import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") || "csv";

  return NextResponse.json({
    success: true,
    format: format.toUpperCase(),
    downloadUrl: `data:application/octet-stream;base64,U0tJTExBR0UgRVJQIEhPTUVXT1JLIFJFUDRSVA==`,
    fileName: `skillage_lms_homework_report_${Date.now()}.${format === "excel" ? "xlsx" : format}`,
  });
}
