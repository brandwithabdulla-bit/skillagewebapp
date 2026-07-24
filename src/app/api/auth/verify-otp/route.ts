import { NextResponse } from "next/server";

const store = globalThis as unknown as {
  otps: Record<string, { code: string; expiresAt: string; verified: boolean; institutionId: string }>;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, code } = body;

    if (!email || !code) {
      return NextResponse.json(
        { error: "Email and verification code are required fields." },
        { status: 400 }
      );
    }

    const key = email.toLowerCase();
    const storedOtp = store.otps?.[key];

    if (!storedOtp) {
      return NextResponse.json(
        { error: "No OTP was requested for this email address." },
        { status: 404 }
      );
    }

    const now = new Date().getTime();
    const expires = new Date(storedOtp.expiresAt).getTime();

    if (now > expires) {
      return NextResponse.json(
        { error: "The verification code has expired. Please request a new one." },
        { status: 410 }
      );
    }

    if (storedOtp.code !== code) {
      return NextResponse.json(
        { error: "Invalid verification code. Please check and try again." },
        { status: 400 }
      );
    }

    // Set verified true
    store.otps[key].verified = true;

    return NextResponse.json({
      success: true,
      message: "OTP verified successfully. You may proceed to reset your password.",
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
