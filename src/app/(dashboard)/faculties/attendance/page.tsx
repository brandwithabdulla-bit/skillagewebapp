"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calendar, Search } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FacultyAttendanceSummaryPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const mockAttendance = [
    { faculty: "Dr. Ananya Sen", code: "EMP2026002", rate: 96.5, wfh: "2 days", status: "PRESENT" },
    { faculty: "Prof. Rajesh Kumar", code: "EMP2026001", rate: 98.2, wfh: "0 days", status: "PRESENT" },
    { faculty: "Ms. Shalini Gupta", code: "EMP2026003", rate: 95.8, wfh: "1 days", status: "WFH" },
  ];

  return (
    <div className="space-y-6 text-left select-none">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/faculties")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Faculty Attendance
          </h1>
          <p className="text-xs text-text-secondary">
            Oversee presence ratios, late logs, and WFH arrangements.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search faculty name..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {mockAttendance.map((item, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft text-left relative">
            <div className="flex items-center justify-between pb-3 border-b border-border-site/60">
              <h4 className="text-xs font-black text-text-primary">{item.faculty}</h4>
              <span className="text-[9px] font-mono text-text-secondary">{item.code}</span>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between">
                <span>Monthly Rate:</span>
                <span className="font-bold text-success">{item.rate}%</span>
              </div>
              <div className="flex justify-between">
                <span>WFH Days:</span>
                <span className="font-bold text-text-primary">{item.wfh}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-border-site/35">
                <span>Today's status:</span>
                <span className="font-bold text-secondary">{item.status}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
