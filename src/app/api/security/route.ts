import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    policy: {
      twoFactorActive: false,
      sessionTimeout: 30,
      maxLoginAttempts: 5,
      allowedIPs: ["127.0.0.1", "192.168.1.1"],
      passwordAgeDays: 90,
    }
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({
      success: true,
      message: "Security policy limits updated.",
      policy: body,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to update security limits." }, { status: 500 });
  }
}
