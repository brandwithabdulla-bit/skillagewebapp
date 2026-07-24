"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Settings, MapPin } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function AttendanceSettingsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [geofenceEnabled, setGeofenceEnabled] = useState(true);
  const [gpsRadius, setGpsRadius] = useState(50); // meters
  const [minAttendancePercent, setMinAttendancePercent] = useState(75); // %
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Settings Saved",
        description: "Attendance rules configurations updated successfully.",
        variant: "success",
      });
    }, 600);
  };

  return (
    <div className="space-y-6 text-left select-none max-w-2xl mx-auto">
      
      {/* HEADER CONTROLS */}
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/attendance-activities/dashboard")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            LMS Settings
          </h1>
          <p className="text-xs text-text-secondary">
            Configure geofence GPS attendance parameters, minimum presence values, and leave caps.
          </p>
        </div>
      </div>

      <Card className="p-6 space-y-5 text-xs font-semibold">
        
        {/* SUBMISSION POLICIES */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-text-secondary flex items-center gap-1.5 pb-2 border-b border-border-site/45">
            <Settings className="h-4 w-4 text-primary" /> Attendance Policies
          </h3>

          <div className="flex items-center justify-between py-2 border-b border-border-site/35">
            <div>
              <span className="text-text-primary font-bold block">GPS Verification (Geofencing)</span>
              <span className="text-[10px] text-text-secondary font-medium">Require student scans coordinates to fall within classroom radius.</span>
            </div>
            <input
              type="checkbox"
              checked={geofenceEnabled}
              onChange={(e) => setGeofenceEnabled(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-b border-border-site/35">
            <div>
              <span className="text-text-primary font-bold block">Classroom Radius (Meters)</span>
              <span className="text-[10px] text-text-secondary font-medium">Valid scan distance from faculty location coordinate points.</span>
            </div>
            <input
              type="number"
              value={gpsRadius}
              onChange={(e) => setGpsRadius(Number(e.target.value))}
              className="w-20 px-2 py-1 bg-background-site border rounded-lg text-right font-mono font-bold"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-b border-border-site/35">
            <div>
              <span className="text-text-primary font-bold block">Minimum Attendance Required (%)</span>
              <span className="text-[10px] text-text-secondary font-medium">Alerts will trigger for student ratios dropping below this value.</span>
            </div>
            <input
              type="number"
              value={minAttendancePercent}
              onChange={(e) => setMinAttendancePercent(Number(e.target.value))}
              className="w-20 px-2 py-1 bg-background-site border rounded-lg text-right font-mono font-bold"
            />
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end pt-4 select-none">
          <Button size="sm" onClick={handleSave} isLoading={isSaving}>
            Save Rules
          </Button>
        </div>

      </Card>

    </div>
  );
}
