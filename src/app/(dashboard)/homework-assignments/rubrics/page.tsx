"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Award, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";

interface Rubric {
  id: string;
  title: string;
  description: string;
  criteria: { id: string; title: string; maxPoints: number; weightage: number }[];
}

export default function RubricsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [rubrics, setRubrics] = useState<Rubric[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadRubrics() {
      try {
        const res = await fetch("/api/rubrics");
        const json = await res.json();
        if (json.success) setRubrics(json.rubrics);
      } catch (err) {
        toast({ title: "Fetch Failure", description: "Failed to load rubrics.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    loadRubrics();
  }, [toast]);

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/homework-assignments/dashboard")}
            className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">
              Grading Rubrics
            </h1>
            <p className="text-xs text-text-secondary">
              Define evaluation rubrics criteria weightage splits for automated markings.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {isLoading ? (
          <div className="h-32 w-full bg-surface border rounded-xl shimmer col-span-2" />
        ) : rubrics.map((r) => (
          <Card key={r.id} className="p-5 hover:shadow-soft text-left">
            <div className="flex items-center gap-3 pb-3 border-b border-border-site/55">
              <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-text-primary">{r.title}</h3>
                <span className="text-[10px] text-text-secondary font-semibold">{r.description}</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-3.5 text-[11px] font-semibold text-text-secondary">
              <span className="text-[10px] text-text-secondary font-bold uppercase block select-none">Criteria splits</span>
              {r.criteria.map((crit) => (
                <div key={crit.id} className="flex justify-between items-center py-1.5 border-b border-border-site/35 last:border-0">
                  <span className="text-text-primary font-bold">{crit.title}</span>
                  <div className="font-mono text-right">
                    <span className="text-text-primary font-bold">{crit.maxPoints} pts</span>
                    <span className="text-text-secondary block text-[9.5px]">Weight: {crit.weightage * 100}%</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
