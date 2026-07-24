import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("format") || "csv"; // csv, excel, pdf

  // Returns base64 mock bytes matching file structure
  return NextResponse.json({
    success: true,
    format: type.toUpperCase(),
    downloadUrl: `data:application/octet-stream;base64,U0tJTExBR0UgRVJQIFNUVURFTlQgTElTVA==`,
    fileName: `skillage_students_export_${Date.now()}.${type === "excel" ? "xlsx" : type}`,
  });
}
