import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const facultyId = searchParams.get("facultyId") || "fac_1";

  return NextResponse.json({
    success: true,
    data: {
      qrCodeData: `https://skillage.in/verify/faculty/${facultyId}`,
      barcodeData: `*${facultyId.toUpperCase()}*`,
      emergencyContact: "+91 98765 11111",
      institutionAddress: "Skillage Edu Venture Campus, Varthur, Bangalore, Karnataka - 560087",
      rules: [
        "1. This card must be worn visibly at all times on campus.",
        "2. Report loss of card immediately to the Admin Cell.",
        "3. Card is non-transferable and remains property of Skillage.",
      ],
    },
  });
}
