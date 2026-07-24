"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FacultyEvaluationPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [fWeight, setFWeight] = useState(70); // %
  const [pWeight, setPWeight] = useState(30); // %
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Criteria Weights Updated",
        description: `Hybrid Score configured as: Faculty ${fWeight}% / Peer ${pWeight}%.`,
        variant: "success",
      });
    }, 500);
  };

  return (
    <div className="space-y-6 text-left select-none max-w-xl mx-auto">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/attendance-activities/dashboard")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Faculty Evaluation Rules
          </h1>
          <p className="text-xs text-text-secondary">
            Set default marks thresholds, score parameters, and peer rating weights.
          </p>
        </div>
      </div>

      <Card className="p-6 space-y-4 text-xs font-semibold text-text-secondary">
        
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-text-secondary">Faculty Evaluation Weight (%)</label>
          <input
            type="number"
            value={fWeight}
            onChange={(e) => setFWeight(Number(e.target.value))}
            className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-text-secondary">Peer Review Weight (%)</label>
          <input
            type="number"
            value={pWeight}
            onChange={(e) => setPWeight(Number(e.target.value))}
            className="w-full px-3 py-2.5 bg-background-site border border-border-site rounded-xl focus:outline-none"
          />
        </div>

        <Button size="sm" onClick={handleSave} isLoading={isSaving} className="w-full font-bold">
          Save Rules Configuration
        </Button>

      </Card>
    </div>
  );
}
