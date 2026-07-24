import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { refreshToken } = body;

    if (!refreshToken || !refreshToken.startsWith("refresh_")) {
      return NextResponse.json(
        { error: "Invalid or missing refresh token." },
        { status: 401 }
      );
    }

    const sessionToken = refreshToken.split("refresh_")[1];
    const newAccessToken = `access_${sessionToken}`;
    const newRefreshToken = `refresh_${sessionToken}`;

    return NextResponse.json({
      success: true,
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
