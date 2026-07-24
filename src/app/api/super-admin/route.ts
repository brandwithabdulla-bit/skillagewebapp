import { NextResponse } from "next/server";

const mockSuperAdminData = {
  activeInstitutions: 14,
  monthlyRevenue: 15400, // USD
  totalStorageUsed: 420, // GB
  subscriptionSplit: [
    { label: "Basic Plan", value: 6 },
    { label: "Growth Plan", value: 5 },
    { label: "Enterprise Plan", value: 3 },
  ],
  revenueHistory: [
    { name: "Mar", count: 12000 },
    { name: "Apr", count: 13500 },
    { name: "May", count: 14000 },
    { name: "Jun", count: 15400 },
  ],
};

export async function GET() {
  return NextResponse.json({ success: true, data: mockSuperAdminData });
}
