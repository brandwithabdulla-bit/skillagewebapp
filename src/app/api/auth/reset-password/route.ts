import { NextResponse } from "next/server";

const store = globalThis as unknown as {
  otps: Record<string, { code: string; expiresAt: string; verified: boolean; institutionId: string }>;
};

// Password policy regex
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, confirmPassword } = body;

    if (!email || !password || !confirmPassword) {
      return NextResponse.json(
        { error: "Email, password, and confirmation password are required fields." },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: "Passwords do not match." },
        { status: 400 }
      );
    }

    // Check if OTP was verified
    const key = email.toLowerCase();
    const storedOtp = store.otps?.[key];
    if (!storedOtp || !storedOtp.verified) {
      return NextResponse.json(
        { error: "Unauthorized operation. OTP must be verified before resetting password." },
        { status: 403 }
      );
    }

    // Validate password policy
    if (!passwordRegex.test(password)) {
      return NextResponse.json(
        {
          error:
            "Password does not meet safety policies. It must be at least 8 characters long, contain an uppercase letter, a lowercase letter, a digit, and a special character.",
        },
        { status: 400 }
      );
    }

    // Success - Clear OTP verification token
    delete store.otps[key];

    console.log(`[SKILLAGE SECURITY] Password reset successfully for user: ${email}`);

    return NextResponse.json({
      success: true,
      message: "Your password has been reset successfully. You may now log in.",
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
