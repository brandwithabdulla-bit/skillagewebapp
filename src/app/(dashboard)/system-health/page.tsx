"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { SystemHealthWidget } from "@/components/dashboard/admin-widgets";
import { cn } from "@/lib/utils";

interface Health {
  cpuUsage: number;
  memoryUsage: number;
  dbStatus: string;
  storageUsage: number;
  apiStatus: string;
  cacheStatus: string;
  emailService: string;
}

export default function SystemHealthPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [health, setHealth] = useState<Health | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchHealth = async (silent = false) => {
    if (!silent) setIsLoading(true);
    else setIsRefreshing(true);
    try {
      const res = await fetch("/api/system-health");
      const json = await res.json();
      if (json.success) setHealth(json.health);
    } catch {
      toast({ title: "Fetch Failure", description: "Could not load system diagnostics.", variant: "danger" });
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => { fetchHealth(); }, []);

  const services = health ? [
    { name: "API Gateway", status: health.apiStatus },
    { name: "Cache Layer", status: health.cacheStatus },
    { name: "Email Service", status: health.emailService },
    { name: "Database", status: health.dbStatus },
  ] : [];

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium">
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">System Health Monitor</h1>
            <p className="text-xs text-text-secondary">Real-time diagnostics — CPU, memory, database, cache, and email service status.</p>
          </div>
        </div>
        <Button size="sm" variant="outline" onClick={() => fetchHealth(true)} isLoading={isRefreshing} className="flex items-center gap-1.5 font-bold text-xs">
          <RefreshCw className="h-4 w-4" /> Refresh
        </Button>
      </div>

      {isLoading ? (
        <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
      ) : health && (
        <>
          <SystemHealthWidget
            cpu={health.cpuUsage}
            ram={health.memoryUsage}
            dbStatus={health.dbStatus}
            storage={health.storageUsage}
          />

          {/* Storage Bar */}
          <Card className="p-5">
            <p className="text-[10px] uppercase font-bold text-text-secondary mb-3">Storage Utilisation</p>
            <div className="h-3 w-full bg-border-site/40 rounded-full overflow-hidden">
              <div
                className="h-3 bg-gradient-to-r from-primary to-secondary rounded-full transition-all"
                style={{ width: `${health.storageUsage}%` }}
              />
            </div>
            <p className="text-[10px] text-text-secondary mt-2 font-mono font-bold">{health.storageUsage}% of allocated storage used</p>
          </Card>

          {/* Service Status Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {services.map((svc) => (
              <Card key={svc.name} className="p-4 text-center">
                <div className={cn(
                  "h-2.5 w-2.5 rounded-full mx-auto mb-2",
                  svc.status === "CONNECTED" || svc.status === "HEALTHY" || svc.status === "ACTIVE"
                    ? "bg-success" : "bg-danger"
                )} />
                <p className="text-[10.5px] font-black text-text-primary">{svc.name}</p>
                <p className={cn("text-[9px] font-extrabold uppercase mt-0.5",
                  svc.status === "CONNECTED" || svc.status === "HEALTHY" || svc.status === "ACTIVE"
                    ? "text-success" : "text-danger"
                )}>{svc.status}</p>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
