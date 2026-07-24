"use client";

import React, { useState } from "react";
import { Search, GraduationCap, ArrowLeft, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function SubjectAllocationPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [search, setSearch] = useState("");

  const mockAllocations = [
    { faculty: "Dr. Ananya Sen", code: "EMP2026002", primary: "Computer Science 101 (CS101)", secondary: "Algorithms lab (CS102L)", semester: "Semester 1" },
    { faculty: "Prof. Rajesh Kumar", code: "EMP2026001", primary: "Calculus II (MA102)", secondary: "Statistics I (MA103)", semester: "Semester 1" },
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
            Subject Allocation
          </h1>
          <p className="text-xs text-text-secondary">
            Map course subjects to available academic instructors.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search subjects or faculty..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mockAllocations.map((item, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft text-left relative overflow-hidden">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-text-primary">{item.faculty}</h4>
                <span className="text-[10px] text-text-secondary font-mono">{item.code} • {item.semester}</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between">
                <span>Primary Subject:</span>
                <span className="font-bold text-text-primary">{item.primary}</span>
              </div>
              <div className="flex justify-between">
                <span>Secondary Subject:</span>
                <span className="font-bold text-text-primary">{item.secondary}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
