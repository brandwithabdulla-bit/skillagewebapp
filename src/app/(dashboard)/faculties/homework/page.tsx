"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, BookOpen, Search, Plus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function FacultyHomeworkPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const mockHomework = [
    { title: "Algebra practice workbook III", class: "Grade 10 Section A", subject: "MA102", ratio: "40/40", status: "EVALUATED" },
    { title: "Newtonian acceleration exercise", class: "Grade 11 Section B", subject: "PH101", ratio: "32/40", status: "PENDING_REVIEW" },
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
            Homework Overview
          </h1>
          <p className="text-xs text-text-secondary">
            Manage, evaluate, and post homework modules on LMS.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search homework items..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="space-y-3.5">
        {mockHomework.map((item, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs font-semibold text-left">
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-primary/5 border text-primary">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-text-primary leading-tight">{item.title}</h4>
                  <p className="text-[10px] text-text-secondary mt-1">
                    Subject: <span className="text-primary font-bold">{item.subject}</span> • Class: <span className="font-bold text-text-primary">{item.class}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 select-none text-xs font-bold">
                <span className="font-mono text-text-secondary">Completions: {item.ratio}</span>
                <span className={cn(
                  "px-2 py-0.5 rounded text-[8.5px] font-extrabold uppercase border",
                  item.status === "EVALUATED" ? "bg-success/5 text-success border-success/15" : "bg-warning/5 text-warning border-warning/15"
                )}>
                  {item.status.replace("_", " ")}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
