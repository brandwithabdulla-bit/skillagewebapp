"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, BookOpen, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";

interface Exam {
  id: string;
  examName: string;
  type: string;
  maxMarks: number;
  passingMarks: number;
  weightage: number;
  duration: number;
}

export default function AcademicExamsSetupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [exams, setExams] = useState<Exam[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadExams() {
      try {
        const res = await fetch("/api/exams");
        const json = await res.json();
        if (json.success) setExams(json.exams);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load exams.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadExams();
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
              Examination Setup
            </h1>
            <p className="text-xs text-text-secondary">
              Configure midterm internals, finals weightage percentage splits, and guidelines.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : exams.map((ex) => (
          <Card key={ex.id} className="p-4 hover:shadow-soft text-left">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-text-primary">{ex.examName}</h3>
                <span className="text-[10px] text-text-secondary font-mono">Weightage: {ex.weightage}% of final GPA</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between">
                <span>Maximum Marks:</span>
                <span className="font-bold text-text-primary">{ex.maxMarks} marks</span>
              </div>
              <div className="flex justify-between">
                <span>Passing Marks:</span>
                <span className="font-bold text-danger">{ex.passingMarks} marks</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="font-bold text-text-primary font-mono">{ex.duration} mins</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
