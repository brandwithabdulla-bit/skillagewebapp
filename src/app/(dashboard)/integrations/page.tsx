"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plug } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Integration {
  id: string;
  name: string;
  provider: string;
  connected: boolean;
}

const PROVIDER_COLORS: Record<string, string> = {
  Google: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  Razorpay: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20",
  Zoom: "bg-sky-500/10 text-sky-600 border-sky-500/20",
};

export default function IntegrationsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/integrations");
        const json = await res.json();
        if (json.success) setIntegrations(json.integrations);
      } catch {
        toast({ title: "Fetch Failure", description: "Could not load integrations.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [toast]);

  const handleToggle = async (id: string, current: boolean) => {
    try {
      const res = await fetch("/api/integrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, connected: !current }),
      });
      const data = await res.json();
      if (data.success) {
        setIntegrations(data.integrations);
        toast({
          title: !current ? "Integration Connected" : "Integration Disconnected",
          description: `Status updated successfully.`,
          variant: "success",
        });
      }
    } catch {
      toast({ title: "Error", description: "Failed to toggle integration.", variant: "danger" });
    }
  };

  // Additional planned integrations (not yet wired)
  const planned = ["Microsoft 365", "WhatsApp", "Twilio SMS", "Firebase Push", "Google Drive", "AWS S3", "Stripe", "Slack"];

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button onClick={() => router.back()} className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium">
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">Third-Party Integrations</h1>
          <p className="text-xs text-text-secondary">Connect external services — Google Workspace, Razorpay, Zoom, Twilio, and more.</p>
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Active Connections</span>
      </div>

      {isLoading ? (
        <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {integrations.map((int) => (
            <Card key={int.id} className="p-4 flex items-center justify-between border-border-site/70">
              <div className="flex items-center gap-3">
                <div className={cn("p-2.5 rounded-xl border font-bold text-xs flex-shrink-0", PROVIDER_COLORS[int.provider] || "bg-surface border-border-site text-text-secondary")}>
                  <Plug className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-text-primary">{int.name}</h4>
                  <span className="text-[9px] text-text-secondary font-mono">{int.provider}</span>
                </div>
              </div>
              <button
                onClick={() => handleToggle(int.id, int.connected)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase border cursor-pointer transition-premium",
                  int.connected
                    ? "bg-success/10 border-success/20 text-success hover:bg-danger/10 hover:border-danger/20 hover:text-danger"
                    : "bg-background-site border-border-site text-text-secondary hover:bg-primary/10 hover:border-primary/20 hover:text-primary"
                )}
              >
                {int.connected ? "Connected" : "Connect"}
              </button>
            </Card>
          ))}
        </div>
      )}

      {/* Planned integrations */}
      <div className="space-y-3 pt-4">
        <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Coming Soon</span>
        <div className="flex flex-wrap gap-2">
          {planned.map((name) => (
            <span key={name} className="px-3 py-1.5 rounded-lg border border-dashed border-border-site/70 text-[10px] font-bold text-text-secondary">
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
