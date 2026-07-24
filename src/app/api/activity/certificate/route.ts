import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get("studentId") || "std_1";
  const activityId = searchParams.get("activityId") || "act_1";

  return NextResponse.json({
    success: true,
    certificateNum: `CERT-ERP-${Date.now().toString().slice(-6)}`,
    qrVerificationUrl: `https://skillage.in/verify/CERT-ERP-${Date.now().toString().slice(-6)}`,
    downloadUrl: `data:application/pdf;base64,U0tJTExBR0UgRVJQIENFUlRJRklDQVRFIEJVTkRMRQ==`,
  });
}
