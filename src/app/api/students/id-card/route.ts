import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const studentId = searchParams.get("studentId") || "std_1";

  return NextResponse.json({
    success: true,
    data: {
      qrCodeData: `https://skillage.in/verify/student/${studentId}`,
      barcodeData: `*${studentId.toUpperCase()}*`,
      emergencyContact: "+91 98765 43210",
      institutionAddress: "Skillage Edu Venture Campus, Varthur, Bangalore, Karnataka - 560087",
      rules: [
        "1. This card must be carried at all times on campus.",
        "2. Loss of card must be reported to ERP cell immediately.",
        "3. Card is non-transferable.",
      ],
    },
  });
}
