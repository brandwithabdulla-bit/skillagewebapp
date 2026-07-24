import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    settings: {
      timezone: "Asia/Kolkata",
      currency: "INR",
      dateFormat: "DD-MM-YYYY",
      themeName: "light",
      maintenanceMode: false,
    }
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({
      success: true,
      message: "System configuration saved successfully.",
      settings: body,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to update settings." }, { status: 500 });
  }
}
