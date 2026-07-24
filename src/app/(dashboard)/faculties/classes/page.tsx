"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowLeft, Users, Plus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ClassAllocationPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const mockClasses = [
    { faculty: "Dr. Ananya Sen", code: "EMP2026002", dept: "Computer Science", class: "Grade 10 Section A", isClassTeacher: true, hours: "18 hrs/week" },
    { faculty: "Prof. Rajesh Kumar", code: "EMP2026001", dept: "Mathematics", class: "Grade 12 Section C", isClassTeacher: false, hours: "24 hrs/week" },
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
            Class Allocation
          </h1>
          <p className="text-xs text-text-secondary">
            Map faculty members as class teachers or subject instructors.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search class allocations..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mockClasses.map((item, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft text-left relative overflow-hidden">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-text-primary">{item.faculty}</h4>
                <span className="text-[10px] text-text-secondary font-semibold">{item.dept}</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between">
                <span>Class Assigned:</span>
                <span className="font-bold text-text-primary">{item.class}</span>
              </div>
              <div className="flex justify-between">
                <span>Class Teacher status:</span>
                <span className="font-bold text-secondary">{item.isClassTeacher ? "Class Teacher" : "Subject Instructor"}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-border-site/35">
                <span>Weekly Hours:</span>
                <span className="font-bold text-text-primary font-mono">{item.hours}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
