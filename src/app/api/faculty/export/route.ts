import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("format") || "csv"; // csv, excel, pdf

  return NextResponse.json({
    success: true,
    format: type.toUpperCase(),
    downloadUrl: `data:application/octet-stream;base64,U0tJTExBR0UgRVJQIEZBQ1VMVFkgTElTVA==`,
    fileName: `skillage_faculty_export_${Date.now()}.${type === "excel" ? "xlsx" : type}`,
  });
}
