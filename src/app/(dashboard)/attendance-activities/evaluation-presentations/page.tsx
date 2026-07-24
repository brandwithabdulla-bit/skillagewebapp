"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";
import { PresentationViewer, EvaluationForm } from "@/components/dashboard/attendance-widgets";

export default function PresentationEvaluationPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEvaluationSubmit = (score: number, comments: string) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Evaluation Saved",
        description: `Graded presentation scorecard with final score ${score}%`,
        variant: "success",
      });
    }, 600);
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
            Presentation Evaluation Desk
          </h1>
          <p className="text-xs text-text-secondary">
            Score student presentation mechanics, knowledge command, and Q&A answers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Slide Viewer */}
        <div className="md:col-span-2">
          <PresentationViewer
            fileName="calculus_polar_derivations.pptx"
            externalUrl="https://canva.com/design/mockup"
          />
        </div>

        {/* Evaluation scorecard Form */}
        <div>
          <Card className="p-6">
            <EvaluationForm
              isSubmitting={isSubmitting}
              onSubmit={handleEvaluationSubmit}
            />
          </Card>
        </div>

      </div>
    </div>
  );
}
