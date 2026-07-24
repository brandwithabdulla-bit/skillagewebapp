import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") || "csv";

  return NextResponse.json({
    success: true,
    format: format.toUpperCase(),
    downloadUrl: "data:application/octet-stream;base64,U0tJTExBR0UgRVJQIEFUVEVOREFOQ0UgUkVQT1JU",
    fileName: `skillage_attendance_report_${Date.now()}.${format === "excel" ? "xlsx" : format}`,
  });
}
