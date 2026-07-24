"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, BarChart3, Download } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function ReportsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleDownload = async (name: string, format: string) => {
    toast({
      title: "Generating File",
      description: `Preparing ${name} data compilation as ${format.toUpperCase()}...`,
      variant: "success",
    });
    try {
      const res = await fetch(`/api/attendance/report?format=${format}`);
      const json = await res.json();
      if (json.success) {
        toast({ title: "Ready for Download", description: `File name: ${json.fileName}`, variant: "success" });
      }
    } catch (e) {
      toast({ title: "Export Failed", description: "Internal API export call failed.", variant: "danger" });
    }
  };

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/attendance-activities/dashboard")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Attendance Reports
          </h1>
          <p className="text-xs text-text-secondary">
            Generate student monthly attendance worksheets, department averages, and certificates audits.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { title: "Monthly Attendance Register", desc: "Detailed summary of student presence rates, unexcused absents, and medical excuses by section." },
          { title: "Student Activity Credits Hours", desc: "Aggregated results of volunteer and presentation scores representing standings rank." },
          { title: "Low Attendance Audit Log", desc: "Identifies students dropping below the required 75% attendance threshold." },
          { title: "Leave Requests History Log", desc: "List of applied CASUAL/MEDICAL leaves and caseworker comments." },
        ].map((rep, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft text-left flex flex-col justify-between h-44">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-primary/5 border text-primary">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-text-primary leading-snug">{rep.title}</h4>
                <p className="text-[10px] text-text-secondary mt-1.5 leading-relaxed">{rep.desc}</p>
              </div>
            </div>
            <div className="pt-3 border-t border-border-site/55 flex justify-end gap-2 select-none">
              <Button size="sm" variant="outline" onClick={() => handleDownload(rep.title, "excel")} className="text-[10px] h-8.5 font-bold">
                Excel
              </Button>
              <Button size="sm" onClick={() => handleDownload(rep.title, "pdf")} className="text-[10px] h-8.5 font-bold flex items-center gap-1">
                <Download className="h-3.5 w-3.5" /> Export PDF
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
