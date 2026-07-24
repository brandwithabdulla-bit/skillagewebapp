import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { token, studentId, lat, lng } = await request.json();

    if (!token || !studentId) {
      return NextResponse.json({ success: false, error: "Token and student ID are required." }, { status: 400 });
    }

    // Mock Location validation Check (GPS Verification)
    const withinGeofence = true;
    if (!withinGeofence) {
      return NextResponse.json({ success: false, error: "Location verification failed. Out of geofence bounds." }, { status: 403 });
    }

    return NextResponse.json({
      success: true,
      status: "PRESENT",
      markedAt: new Date().toISOString(),
      studentId,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to verify QR scanning." }, { status: 500 });
  }
}
