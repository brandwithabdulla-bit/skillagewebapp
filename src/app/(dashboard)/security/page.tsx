"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Shield } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SecurityPoliciesPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [tfa, setTfa] = useState(false);
  const [timeout, setTimeoutVal] = useState(30);
  const [isSaving, setIsSaving] = useState(false);

  const fetchSecurity = async () => {
    try {
      const res = await fetch("/api/security");
      const json = await res.json();
      if (json.success) {
        setTfa(json.policy.twoFactorActive);
        setTimeoutVal(json.policy.sessionTimeout);
      }
    } catch (e) {
      toast({ title: "Fetch Failure", description: "Failed to load security policies.", variant: "danger" });
    }
  };

  useEffect(() => {
    fetchSecurity();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/security", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ twoFactorActive: tfa, sessionTimeout: timeout }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Policies Updated", description: "Security parameters successfully locked.", variant: "success" });
      }
    } catch (e) {
      toast({ title: "Error", description: "Internal API call failed.", variant: "danger" });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 text-left select-none max-w-xl mx-auto">
      
      {/* HEADER CONTROL BAR */}
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/academic/dashboard")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Security Control Policies
          </h1>
          <p className="text-xs text-text-secondary">
            Enforce mandatory 2FA, session timeouts, maximum login retry attempts, and IP limits.
          </p>
        </div>
      </div>

      <Card className="p-6 space-y-5 text-xs font-semibold text-text-secondary">
        
        <div className="flex items-center justify-between py-2 border-b">
          <div>
            <span className="text-text-primary font-bold block">Two-Factor Authentication (2FA)</span>
            <span className="text-[10px] text-text-secondary font-medium">Require mobile OTP validation alongside username credentials.</span>
          </div>
          <input
            type="checkbox"
            checked={tfa}
            onChange={(e) => setTfa(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-primary"
          />
        </div>

        <div className="flex items-center justify-between py-2 border-b">
          <div>
            <span className="text-text-primary font-bold block">Automatic Logout Session Timeout (Min)</span>
            <span className="text-[10px] text-text-secondary font-medium">Auto-terminate active sessions after matching inactivity windows.</span>
          </div>
          <input
            type="number"
            value={timeout}
            onChange={(e) => setTimeoutVal(Number(e.target.value))}
            className="w-20 px-2 py-1 bg-background-site border rounded-lg text-right font-mono font-bold"
          />
        </div>

        <Button size="sm" onClick={handleSave} isLoading={isSaving} className="w-full font-bold">
          Save Security Policies
        </Button>

      </Card>

    </div>
  );
}
