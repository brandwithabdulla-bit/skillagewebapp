"use client";

import { usePathname, useRouter } from "next/navigation";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const MODULE_META: Record<string, { label: string; description: string; eta: string }> = {
  "ai-assistant": { label: "AI Assistant", description: "Context-aware academic assistant powered by LLM, integrated across all modules.", eta: "Q2 2027" },
  "parent-portal": { label: "Parent Portal", description: "Dedicated dashboard for parents to track attendance, fees, homework, and performance.", eta: "Q3 2027" },
  "online-exams": { label: "Online Exams", description: "Proctored online exam engine with randomised question banks and auto-grading.", eta: "Q1 2027" },
  "library": { label: "Library Management", description: "Digital and physical book cataloguing, issue tracking, and e-book integration.", eta: "Q3 2027" },
  "transport": { label: "Transport Management", description: "Route planning, live GPS tracking, and student boarding management.", eta: "Q4 2027" },
  "hostel": { label: "Hostel Management", description: "Room allocation, fee collection, warden management, and visitor logs.", eta: "Q4 2027" },
  "placement": { label: "Placement Portal", description: "Job board, company tie-ups, student resume builder, and placement analytics.", eta: "Q2 2027" },
  "crm": { label: "Admissions CRM", description: "Lead management, enquiry tracking, campus visit scheduling, and conversion analytics.", eta: "Q1 2027" },
  "payroll": { label: "Payroll & HR", description: "Faculty and staff payslip generation, leave deductions, TDS, and offer letters.", eta: "Q2 2027" },
  "inventory": { label: "Inventory & Procurement", description: "Asset tracking, purchase orders, vendor management, and stock alerts.", eta: "Q3 2027" },
};

export default function ComingSoonPage() {
  const pathname = usePathname();
  const router = useRouter();
  const slug = pathname?.split("/").pop() ?? "";
  const meta = MODULE_META[slug] ?? {
    label: slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
    description: "This module is currently in active development and will be available soon.",
    eta: "2027",
  };

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 gap-6 select-none">
      <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 flex items-center justify-center">
        <Sparkles className="h-9 w-9 text-primary" />
      </div>

      <div className="space-y-2 max-w-md">
        <p className="text-[10px] uppercase font-extrabold tracking-[0.2em] text-secondary">Coming in {meta.eta}</p>
        <h1 className="text-3xl font-black text-text-primary tracking-tight">{meta.label}</h1>
        <p className="text-sm text-text-secondary leading-relaxed font-medium">{meta.description}</p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <Button variant="outline" size="sm" onClick={() => router.back()} className="flex items-center gap-2 font-bold text-xs">
          <ArrowLeft className="h-4 w-4" /> Go Back
        </Button>
        <Button size="sm" onClick={() => router.push("/students/dashboard")} className="font-bold text-xs">
          Return to Dashboard
        </Button>
      </div>

      <div className="mt-4 px-4 py-3 bg-primary/5 border border-primary/15 rounded-xl text-xs text-text-secondary font-medium max-w-sm">
        💡 Want early access? Contact your Skillage account manager or raise a feature request from{" "}
        <span className="font-bold text-text-primary">Settings → Support</span>.
      </div>
    </div>
  );
}
