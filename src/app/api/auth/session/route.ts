import { NextResponse } from "next/server";

const store = globalThis as unknown as {
  activeSessions: Array<{
    id: string;
    userId: string;
    email: string;
    role: string;
    sessionToken: string;
    userAgent: string;
    ipAddress: string;
    loginTime: string;
    deviceName: string;
  }>;
};

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized. Missing header token." }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const sessionToken = token.startsWith("access_") ? token.split("access_")[1] : token;

    const session = store.activeSessions?.find((s) => s.sessionToken === sessionToken);

    if (!session) {
      return NextResponse.json({ error: "Session expired or invalid." }, { status: 403 });
    }

    return NextResponse.json({
      valid: true,
      session: {
        id: session.id,
        userId: session.userId,
        email: session.email,
        role: session.role,
        loginTime: session.loginTime,
        deviceName: session.deviceName,
        ipAddress: session.ipAddress,
      }
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
