"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Award, Search } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function EvaluationPage() {
  const router = useRouter();

  const mockEvaluations = [
    { student: "Rahul Sharma", subject: "MA102", score: "45 / 50", grade: "A+", feedback: "Excellent step derivations" },
    { student: "Priya Patel", subject: "CS101", score: "88 / 100", grade: "A", feedback: "Clean component logic structures" },
  ];

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/homework-assignments/dashboard")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            LMS Evaluations
          </h1>
          <p className="text-xs text-text-secondary">
            Oversee graded files, average points distribution, and comments.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mockEvaluations.map((item, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft text-left relative overflow-hidden">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-text-primary">{item.student}</h3>
                <span className="text-[10px] text-text-secondary font-semibold">Subject: {item.subject}</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex justify-between">
                <span>Marks Obtained:</span>
                <span className="font-bold text-text-primary font-mono">{item.score}</span>
              </div>
              <div className="flex justify-between">
                <span>GPA Letter Grade:</span>
                <span className="font-extrabold text-secondary">{item.grade}</span>
              </div>
              <div className="pt-2 border-t border-border-site/35 text-[10px]">
                <span className="text-text-secondary block mb-1">Feedback Notes:</span>
                <p className="text-text-primary italic leading-relaxed">{item.feedback}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
