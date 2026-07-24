"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Settings, Shield, RefreshCw } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function HomeworkSettingsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [lateAllowed, setLateAllowed] = useState(true);
  const [maxFileSize, setMaxFileSize] = useState(25); // MB
  const [plagiarismLimit, setPlagiarismLimit] = useState(15); // %
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Settings Saved",
        description: "LMS configuration thresholds updated successfully.",
        variant: "success",
      });
    }, 600);
  };

  return (
    <div className="space-y-6 text-left select-none max-w-2xl mx-auto">
      
      {/* HEADER CONTROLS */}
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/homework-assignments/dashboard")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            LMS Settings
          </h1>
          <p className="text-xs text-text-secondary">
            Configure submission policies, max file size parameters, and duplicate checks thresholds.
          </p>
        </div>
      </div>

      <Card className="p-6 space-y-5 text-xs font-semibold">
        
        {/* SUBMISSION POLICIES */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary flex items-center gap-1.5 pb-2 border-b border-border-site/45">
            <Settings className="h-4 w-4 text-primary" /> Submission Policies
          </h3>

          <div className="flex items-center justify-between py-2 border-b border-border-site/35">
            <div>
              <span className="text-text-primary font-bold block">Allow Late Submissions</span>
              <span className="text-[10px] text-text-secondary font-medium">Students can turn in work after the deadline with flags.</span>
            </div>
            <input
              type="checkbox"
              checked={lateAllowed}
              onChange={(e) => setLateAllowed(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-b border-border-site/35">
            <div>
              <span className="text-text-primary font-bold block">Maximum File Size Cap</span>
              <span className="text-[10px] text-text-secondary font-medium">Limits the size of attachments uploaded by students (MB).</span>
            </div>
            <input
              type="number"
              value={maxFileSize}
              onChange={(e) => setMaxFileSize(Number(e.target.value))}
              className="w-20 px-2 py-1 bg-background-site border rounded-lg text-right"
            />
          </div>
        </div>

        {/* AI PLAGIARISM CHECK LIMITS */}
        <div className="space-y-4 pt-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary flex items-center gap-1.5 pb-2 border-b border-border-site/45">
            <Shield className="h-4 w-4 text-secondary" /> AI Duplicate Check Thresholds
          </h3>

          <div className="flex items-center justify-between py-2 border-b border-border-site/35">
            <div>
              <span className="text-text-primary font-bold block">Similarity Acceptance Score (%)</span>
              <span className="text-[10px] text-text-secondary font-medium">Allowed similarity percentage before system flags duplicate reviews.</span>
            </div>
            <input
              type="number"
              value={plagiarismLimit}
              onChange={(e) => setPlagiarismLimit(Number(e.target.value))}
              className="w-20 px-2 py-1 bg-background-site border rounded-lg text-right"
            />
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end pt-4 select-none">
          <Button size="sm" onClick={handleSave} isLoading={isSaving}>
            Save Configuration
          </Button>
        </div>

      </Card>

    </div>
  );
}
