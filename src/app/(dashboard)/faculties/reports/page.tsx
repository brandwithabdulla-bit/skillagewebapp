"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, BarChart3, Download } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function FacultyReportsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleDownload = (name: string) => {
    toast({
      title: "Generating Sheet",
      description: `Creating ${name} reports export file.`,
      variant: "success",
    });
  };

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
            Faculty Reports
          </h1>
          <p className="text-xs text-text-secondary">
            Generate and export custom campus faculty directories and workloads reports.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { title: "Weekly teaching Workload reports", desc: "Detailed summary of scheduled lecture hours, labs, and online courses by branch." },
          { title: "Performance rating review stats", desc: "Class classifications lists representing student reviews and marks allocations." },
          { title: "Salaries and payslips logs", desc: "Base salaries, payouts, and monthly payslips history compilation." },
          { title: "Leaves allocation & calendar audits", desc: "Casual, medical, and emergency leaves approved histories logs." },
        ].map((rep, idx) => (
          <Card key={idx} hoverEffect className="text-left flex flex-col justify-between h-44">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-primary/5 border text-primary">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-text-primary leading-snug">{rep.title}</h4>
                <p className="text-[10px] text-text-secondary mt-1.5 leading-relaxed">{rep.desc}</p>
              </div>
            </div>
            <div className="pt-3 border-t border-border-site/55 flex justify-end">
              <Button size="sm" onClick={() => handleDownload(rep.title)} className="text-[10px] h-8.5 font-bold flex items-center gap-1.5">
                <Download className="h-3.5 w-3.5" /> Export Report
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
