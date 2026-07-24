import { NextResponse } from "next/server";

const store = globalThis as unknown as {
  activeSessions: Array<{
    id: string;
    userId: string;
    sessionToken: string;
  }>;
};

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      const sessionToken = token.startsWith("access_") ? token.split("access_")[1] : token;

      if (store.activeSessions) {
        // Remove the session from our simulated database z-list
        store.activeSessions = store.activeSessions.filter(
          (s) => s.sessionToken !== sessionToken
        );
      }
    }

    return NextResponse.json({ success: true, message: "Logged out successfully." });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
