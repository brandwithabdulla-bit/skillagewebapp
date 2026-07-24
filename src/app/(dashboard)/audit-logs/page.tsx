"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AuditTimeline } from "@/components/dashboard/admin-widgets";

interface AuditLog {
  id: string;
  action: string;
  details: string;
  triggeredBy: string;
  timestamp: string;
}

export default function AuditLogsPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchLogs() {
      try {
        const res = await fetch("/api/audit-logs");
        const json = await res.json();
        if (json.success) setLogs(json.logs);
      } catch {
        toast({ title: "Fetch Failure", description: "Could not load audit logs.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    fetchLogs();
  }, [toast]);

  const filteredLogs = logs.filter(l =>
    l.action.toLowerCase().includes(search.toLowerCase()) ||
    l.triggeredBy.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">Audit Logs</h1>
          <p className="text-xs text-text-secondary">
            Complete chronological trail of every admin, faculty, and system action.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search action or actor..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <Card className="p-6">
        <CardHeader className="pt-0 px-0 pb-5">
          <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
            Activity Timeline
          </CardTitle>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          {isLoading ? (
            <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
          ) : filteredLogs.length > 0 ? (
            <AuditTimeline logs={filteredLogs} />
          ) : (
            <div className="p-8 border border-dashed rounded-2xl text-center text-text-secondary text-xs font-semibold">
              No matching audit log entries found.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
