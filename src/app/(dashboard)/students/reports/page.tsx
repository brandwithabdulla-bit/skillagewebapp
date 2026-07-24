"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, BarChart3, Download, FileText, Search } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function ReportsManagementPage() {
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
          onClick={() => router.push("/students")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Academic Reports
          </h1>
          <p className="text-xs text-text-secondary">
            Generate and export custom campus student directories reports.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { title: "Consolidated Attendance report", desc: "Detailed summary of student attendance ratios by branch department." },
          { title: "Academic Performance distribution", desc: "GPA classifications lists representing marks and internal allocations." },
          { title: "Dues & Fee collection logs", desc: "Outstanding payment lists, collection stats, and invoice codes." },
          { title: "Extra-Curricular Activity hours log", desc: "Presentation, workshop, and peer ranking scores allocations." },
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
