import { NextResponse } from "next/server";

const store = globalThis as unknown as {
  otps: Record<string, { code: string; expiresAt: string; verified: boolean; institutionId: string }>;
};

if (!store.otps) store.otps = {};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, institutionCode } = body;

    if (!email || !institutionCode) {
      return NextResponse.json(
        { error: "Email and institution code are required." },
        { status: 400 }
      );
    }

    // Generate a secure mock 6-digit OTP code
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Set 2 minute expiry
    const expiry = new Date();
    expiry.setMinutes(expiry.getMinutes() + 2);

    store.otps[email.toLowerCase()] = {
      code: otpCode,
      expiresAt: expiry.toISOString(),
      verified: false,
      institutionId: institutionCode.toUpperCase(),
    };

    console.log(`[SKILLAGE OTP SYSTEM] Verification Code for ${email}: ${otpCode}`);

    return NextResponse.json({
      success: true,
      message: `OTP code sent to registered inbox/phone.`,
      sandboxOtp: otpCode, // Exposed only for frontend sandbox demo testing convenience
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
