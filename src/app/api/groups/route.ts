import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { studentsList, groupSize } = await request.json();

    // Allocate students into random mockup cohorts
    const groups = [
      { id: "grp_1", name: "Team Alfa", members: ["std_1", "std_2"], leader: "std_1" },
      { id: "grp_2", name: "Team Beta", members: ["std_3", "std_4"], leader: "std_3" },
    ];

    return NextResponse.json({
      success: true,
      groups,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Failed to generate cohorts groups." }, { status: 500 });
  }
}
