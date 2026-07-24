"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Award, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";

interface Grade {
  id: string;
  gradeName: string;
  minPct: number;
  maxPct: number;
  gradePoint: number;
  remarks: string;
}

export default function AcademicGradesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [grades, setGrades] = useState<Grade[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadGrades() {
      try {
        const res = await fetch("/api/grades");
        const json = await res.json();
        if (json.success) setGrades(json.grades);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load grading structures.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadGrades();
  }, [toast]);

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/academic/dashboard")}
            className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">
              Grading System
            </h1>
            <p className="text-xs text-text-secondary">
              Configure institution GPA letter grades, boundaries, and descriptions.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : grades.map((g) => (
          <Card key={g.id} className="p-4 hover:shadow-soft text-left">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-text-primary">Grade {g.gradeName}</h3>
                <span className="text-[10px] text-text-secondary font-mono">Grade Point: {g.gradePoint}</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between">
                <span>Percentage Range:</span>
                <span className="font-bold text-text-primary">{g.minPct}% - {g.maxPct}%</span>
              </div>
              <div className="flex justify-between">
                <span>Description:</span>
                <span className="font-bold text-text-primary truncate max-w-[150px]">{g.remarks}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
