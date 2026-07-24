"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Bell } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { NotificationCenter } from "@/components/dashboard/admin-widgets";

interface Alert {
  id: string;
  title: string;
  channel: string;
  target: string;
  sentAt: string;
}

export default function NotificationsAdminPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAlerts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/notifications");
      const json = await res.json();
      if (json.success) setAlerts(json.notifications);
    } catch (e) {
      toast({ title: "Fetch Failure", description: "Failed to load notifications list.", variant: "danger" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const handleSendAlert = async (title: string, channel: string) => {
    if (!title) {
      toast({ title: "Validation Error", description: "Broadcast title is required.", variant: "warning" });
      return;
    }
    try {
      const res = await fetch("/api/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, channel, target: "Entire Institution" }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Alert Dispatched", description: `Broadcasted via ${channel}: ${title}`, variant: "success" });
        fetchAlerts();
      }
    } catch (err) {
      toast({ title: "Dispatch Failed", description: "Internal API broadcast failed.", variant: "danger" });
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
              Notification Control Center
            </h1>
            <p className="text-xs text-text-secondary">
              Broadcast announcements, dispatch homework email alerts, and handle push logs.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* DISPATCH CONTROL PANEL */}
        <div>
          <NotificationCenter onSendAlert={handleSendAlert} />
        </div>

        {/* RECENT ALERTS timeline */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
                Broadcast History log
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-2 font-semibold text-xs text-text-secondary">
              {isLoading ? (
                <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
              ) : alerts.length > 0 ? (
                <div className="overflow-x-auto w-full border rounded-xl bg-background-site/35">
                  <table className="w-full text-xs text-text-primary border-collapse">
                    <thead>
                      <tr className="bg-background-site/70 border-b text-[9.5px] uppercase font-bold text-text-secondary text-left">
                        <th className="p-3">Title Alert</th>
                        <th className="p-3">Channel</th>
                        <th className="p-3">Target</th>
                        <th className="p-3 text-right">Sent Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {alerts.map((alt) => (
                        <tr key={alt.id} className="hover:bg-background-site/30">
                          <td className="p-3 font-bold text-text-primary">{alt.title}</td>
                          <td className="p-3 font-mono text-[9.5px] text-secondary">{alt.channel}</td>
                          <td className="p-3 font-medium text-text-secondary">{alt.target}</td>
                          <td className="p-3 text-right font-mono text-text-secondary">{alt.sentAt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 border border-dashed rounded-2xl text-center text-text-secondary">
                  No alerts broadcasted yet today.
                </div>
              )}
            </CardContent>
          </Card>
        </div>

      </div>

    </div>
  );
}
