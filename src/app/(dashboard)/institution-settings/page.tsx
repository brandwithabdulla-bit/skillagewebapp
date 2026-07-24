"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Settings } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SettingsForm } from "@/components/dashboard/admin-widgets";

export default function InstitutionSettingsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [settings, setSettings] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/settings");
      const json = await res.json();
      if (json.success) setSettings(json.settings);
    } catch (e) {
      toast({ title: "Fetch Failure", description: "Failed to load settings configs.", variant: "danger" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (updated: any) => {
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Settings Saved", description: "System configurations updated successfully.", variant: "success" });
        setSettings(data.settings);
      }
    } catch (e) {
      toast({ title: "Save Error", description: "Internal API call failed.", variant: "danger" });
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
            Institution Settings
          </h1>
          <p className="text-xs text-text-secondary">
            Configure regional currency symbols, timezone grids, and default dark theme overrides.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="h-48 w-full bg-surface border rounded-xl shimmer" />
      ) : (
        <Card className="p-6">
          <SettingsForm settings={settings} onSave={handleSave} />
        </Card>
      )}

    </div>
  );
}
