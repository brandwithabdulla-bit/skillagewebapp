import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { facultyId, subjectCode, classroom, expiryMinutes, lat, lng } = await request.json();

    const expiryTime = new Date();
    expiryTime.setMinutes(expiryTime.getMinutes() + (Number(expiryMinutes) || 5));

    return NextResponse.json({
      success: true,
      session: {
        id: `session_${Date.now()}`,
        facultyId,
        subjectCode,
        classroom,
        qrCodeToken: `qr_token_${Math.random().toString(36).substring(2, 15)}`,
        expiryTime: expiryTime.toISOString(),
        locationCoords: lat && lng ? `${lat},${lng}` : "12.9716,77.5946", // Bengaluru coordinates mockup
      }
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to initialize QR session." }, { status: 500 });
  }
}
