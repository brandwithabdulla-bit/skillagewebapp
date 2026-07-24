import { NextResponse } from "next/server";

// Standard mock emails in our auth provider
const ALLOWED_EMAILS = [
  "super.admin@skillage.in",
  "ananya.sen@skillage.in",
  "rajesh.kumar@skillage.in",
  "kabir.mehta@skillage.in",
  "sanjay.mehta@gmail.com",
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, institutionCode } = body;

    if (!email || !institutionCode) {
      return NextResponse.json(
        { error: "Email address and institution code are required fields." },
        { status: 400 }
      );
    }

    const instUpper = institutionCode.toUpperCase();
    const hasValidEmail = ALLOWED_EMAILS.includes(email.toLowerCase());
    const hasValidInst = ["SKILLAGE", "DPS", "IIT"].includes(instUpper);

    if (!hasValidEmail || !hasValidInst) {
      return NextResponse.json(
        { error: "No registered user found matching the provided email and institution code." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Credentials verified successfully. You may request an OTP code.",
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
