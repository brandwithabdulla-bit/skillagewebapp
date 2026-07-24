import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      { error: "Unauthorized. Missing or malformed authorization header." },
      { status: 401 }
    );
  }

  const token = authHeader.split(" ")[1];

  // In production z-verify JWT using jsonwebtoken library and database checks
  if (token.includes("mock_session_skillage")) {
    const rolePart = token.split("skillage_")[1] || "institution_admin";
    const role = rolePart
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

    return NextResponse.json({
      valid: true,
      user: {
        id: `usr_${rolePart}`,
        name: "Mock Session User",
        email: `${rolePart}@skillage.in`,
        role: role,
        institution: "Skillage Academy (Bangalore)",
      },
    });
  }

  return NextResponse.json(
    { error: "Invalid token or expired session." },
    { status: 403 }
  );
}
