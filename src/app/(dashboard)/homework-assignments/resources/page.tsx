"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileText, Download } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ResourcesPage() {
  const router = useRouter();

  const mockResources = [
    { title: "React 19 Hooks cheat sheet", file: "react_hooks_v19.pdf", size: "1.2 MB" },
    { title: "Newtonian Physics derivations formula", file: "physics_formulas.docx", size: "850 KB" },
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
            Syllabus Resources
          </h1>
          <p className="text-xs text-text-secondary">
            Access references files, guides worksheets, and files attachments.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {mockResources.map((item, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft text-left flex flex-col justify-between h-40">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-primary/5 border text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-text-primary leading-snug">{item.title}</h4>
                <p className="text-[10px] text-text-secondary mt-1 font-mono">{item.file} ({item.size})</p>
              </div>
            </div>
            <div className="pt-3 border-t border-border-site/55 flex justify-end">
              <Button size="sm" className="text-[10px] h-8.5 font-bold flex items-center gap-1.5">
                <Download className="h-3.5 w-3.5" /> Download file
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
