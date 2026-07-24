"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ReportBuilder } from "@/components/dashboard/admin-widgets";

export default function ReportsAdminPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [previewData, setPreviewData] = useState<any>(null);
  const [isCompiling, setIsCompiling] = useState(false);

  const handlePreview = async (source: string, fields: string[]) => {
    setIsCompiling(true);
    try {
      const res = await fetch("/api/reports/custom", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataSource: source, fields }),
      });
      const data = await res.json();
      if (data.success) {
        setPreviewData(data);
        toast({ title: "Custom Preview Compiled", description: `Query source: ${source}`, variant: "success" });
      }
    } catch (e) {
      toast({ title: "Compilation Error", description: "Internal API report compilation failed.", variant: "danger" });
    } finally {
      setIsCompiling(false);
    }
  };

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      
      {/* HEADER CONTROL BAR */}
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
              Reports Dashboard
            </h1>
            <p className="text-xs text-text-secondary">
              Generate custom query summaries, download spreadsheet ledgers, or compile student stats.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* BUILDER SIDE PANEL */}
        <div>
          <ReportBuilder onPreview={handlePreview} />
        </div>

        {/* RESULTS PREVIEW PANEL */}
        <div className="md:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                Preview Result Grid
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-2 font-semibold">
              {isCompiling ? (
                <div className="h-40 w-full bg-surface border rounded-xl shimmer" />
              ) : previewData ? (
                <div className="space-y-4">
                  <span className="text-[10px] uppercase font-mono text-secondary tracking-widest">{previewData.reportName}</span>
                  
                  <div className="overflow-x-auto w-full border rounded-xl bg-background-site/35">
                    <table className="w-full text-xs text-text-primary border-collapse">
                      <thead>
                        <tr className="bg-background-site/70 border-b text-[9.5px] uppercase font-bold text-text-secondary text-left">
                          {previewData.fields.map((f: string) => (
                            <th key={f} className="p-3">{f}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {previewData.data.map((row: any) => (
                          <tr key={row.id} className="hover:bg-background-site/30">
                            {previewData.fields.map((f: string) => (
                              <td key={f} className="p-3 font-mono text-text-secondary">{String(row[f] ?? "")}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex justify-end select-none">
                    <Button size="sm" onClick={() => toast({ title: "Report Saved", description: "Template added to preset catalog.", variant: "success" })}>
                      Save Query Template
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="p-12 border border-dashed rounded-2xl text-center text-text-secondary">
                  Configure data source filters in the report builder to load a spreadsheet preview.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

      </div>

    </div>
  );
}
