"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Award, Search, Star } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PerformanceIndexPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const mockPerf = [
    { faculty: "Prof. Rajesh Kumar", code: "EMP2026001", rating: 4.92, dept: "Mathematics", rank: "#1", hours: 26 },
    { faculty: "Dr. Ananya Sen", code: "EMP2026002", rating: 4.88, dept: "Computer Science", rank: "#2", hours: 22 },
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
            Faculty Performance
          </h1>
          <p className="text-xs text-text-secondary">
            Oversee instructor feedback scorecards and workload metrics.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search performance rankings..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mockPerf.map((item, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft text-left relative overflow-hidden">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-text-primary">{item.faculty}</h4>
                <span className="text-[10px] text-text-secondary font-semibold">{item.dept}</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between items-center">
                <span>Student Evaluation Rating:</span>
                <span className="font-black text-warning flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-warning text-warning" /> {item.rating} / 5.0
                </span>
              </div>
              <div className="flex justify-between">
                <span>Weekly Lecture Hours:</span>
                <span className="font-bold text-text-primary">{item.hours} hrs</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-border-site/35">
                <span>Campus Rank:</span>
                <span className="font-bold text-secondary">{item.rank}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
