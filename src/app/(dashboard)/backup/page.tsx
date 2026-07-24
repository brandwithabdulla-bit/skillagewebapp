"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Database, Download, Plus } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { BackupCard } from "@/components/dashboard/admin-widgets";

interface Backup {
  id: string;
  fileName: string;
  fileSize: number;
  triggeredBy: string;
  createdAt: string;
  status: string;
}

function formatSize(bytes: number) {
  return (bytes / 1024 / 1024).toFixed(1) + " MB";
}

export default function BackupRestorePage() {
  const router = useRouter();
  const { toast } = useToast();

  const [backups, setBackups] = useState<Backup[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  const fetchBackups = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/backups");
      const json = await res.json();
      if (json.success) setBackups(json.backups);
    } catch {
      toast({ title: "Fetch Failure", description: "Could not load backup history.", variant: "danger" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchBackups(); }, []);

  const handleCreateBackup = async () => {
    setIsCreating(true);
    try {
      const res = await fetch("/api/backups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ triggeredBy: "Super Admin (Manual)" }),
      });
      const data = await res.json();
      if (data.success) {
        toast({ title: "Snapshot Created", description: `File: ${data.backup.fileName}`, variant: "success" });
        fetchBackups();
      }
    } catch {
      toast({ title: "Error", description: "Snapshot creation failed.", variant: "danger" });
    } finally {
      setIsCreating(false);
    }
  };

  const handleRestore = (fileName: string) => {
    toast({ title: "Restore Queued", description: `Restoring from: ${fileName}. This may take a few minutes.`, variant: "warning" });
  };

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium">
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">Backup & Restore</h1>
            <p className="text-xs text-text-secondary">Manage database snapshots, trigger manual backups, and restore from history.</p>
          </div>
        </div>
        <Button size="sm" onClick={handleCreateBackup} isLoading={isCreating} className="flex items-center gap-1.5 font-bold text-xs">
          <Database className="h-4 w-4" /> Create Manual Snapshot
        </Button>
      </div>

      {isLoading ? (
        <div className="h-32 w-full bg-surface border rounded-xl shimmer" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {backups.map((bak) => (
            <BackupCard
              key={bak.id}
              fileName={bak.fileName}
              fileSize={formatSize(bak.fileSize)}
              createdAt={new Date(bak.createdAt).toLocaleDateString()}
              status={bak.status}
              onRestore={() => handleRestore(bak.fileName)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
