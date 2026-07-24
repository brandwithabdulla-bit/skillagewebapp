import { NextResponse } from "next/server";

const mockRubrics = [
  {
    id: "rub_1",
    title: "Coding Assignment Rubric",
    description: "Criteria split for evaluating computer programming exercises.",
    criteria: [
      { id: "crit_1", title: "Code Correctness", maxPoints: 40, weightage: 0.4 },
      { id: "crit_2", title: "Documentation & Style", maxPoints: 30, weightage: 0.3 },
      { id: "crit_3", title: "Test Cases coverage", maxPoints: 30, weightage: 0.3 },
    ]
  }
];

export async function GET() {
  return NextResponse.json({ success: true, rubrics: mockRubrics });
}
