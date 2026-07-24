"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { APIKeyCard } from "@/components/dashboard/admin-widgets";

interface APIKeyEntry {
  id: string;
  name: string;
  prefix: string;
  role: string;
  expires: string;
}

export default function APIManagementPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [keys, setKeys] = useState<APIKeyEntry[]>([
    { id: "key_1", name: "Mobile App Client", prefix: "sk_live_", role: "READ", expires: "2027-01-01" },
    { id: "key_2", name: "BI Analytics Dashboard", prefix: "sk_live_", role: "READ", expires: "2026-12-31" },
    { id: "key_3", name: "Webhook Processor Admin", prefix: "sk_adm_", role: "ADMIN", expires: "2026-09-30" },
  ]);

  const [webhooks] = useState([
    { id: "wh_1", url: "https://erp.skillage.in/hooks/attendance", events: "attendance.marked", status: "ACTIVE" },
    { id: "wh_2", url: "https://erp.skillage.in/hooks/fee-paid", events: "fee.collected", status: "ACTIVE" },
  ]);

  const handleRevoke = (id: string, name: string) => {
    setKeys(prev => prev.filter(k => k.id !== id));
    toast({ title: "API Key Revoked", description: `Credentials for "${name}" permanently invalidated.`, variant: "warning" });
  };

  const handleCreate = () => {
    const newKey: APIKeyEntry = {
      id: `key_${Date.now()}`,
      name: "New Integration Client",
      prefix: "sk_live_",
      role: "READ",
      expires: "2027-06-30",
    };
    setKeys(prev => [newKey, ...prev]);
    toast({ title: "API Key Generated", description: "New client credentials created. Store the secret securely.", variant: "success" });
  };

  return (
    <div className="space-y-6 text-left select-none max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border-site/60 pb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium">
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight text-text-primary">API Management</h1>
            <p className="text-xs text-text-secondary">Manage API keys, webhook endpoints, OAuth tokens, and rate limit policies.</p>
          </div>
        </div>
        <Button size="sm" onClick={handleCreate} className="flex items-center gap-1.5 font-bold text-xs">
          <Plus className="h-4 w-4" /> Generate New API Key
        </Button>
      </div>

      {/* API KEYS */}
      <div className="space-y-3">
        <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Active API Keys</span>
        {keys.map((k) => (
          <APIKeyCard
            key={k.id}
            name={k.name}
            prefix={k.prefix}
            expires={k.expires}
            role={k.role}
            onRevoke={() => handleRevoke(k.id, k.name)}
          />
        ))}
      </div>

      {/* WEBHOOKS */}
      <div className="space-y-3 pt-2">
        <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Registered Webhook Endpoints</span>
        <div className="overflow-x-auto w-full border rounded-xl bg-background-site/35">
          <table className="w-full text-xs text-text-primary border-collapse">
            <thead>
              <tr className="bg-background-site/70 border-b text-[9.5px] uppercase font-bold text-text-secondary text-left">
                <th className="p-3.5">Endpoint URL</th>
                <th className="p-3.5">Event Subscribed</th>
                <th className="p-3.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y font-semibold">
              {webhooks.map((wh) => (
                <tr key={wh.id} className="hover:bg-background-site/30">
                  <td className="p-3.5 font-mono text-text-secondary truncate max-w-[250px]">{wh.url}</td>
                  <td className="p-3.5 text-text-primary">{wh.events}</td>
                  <td className="p-3.5 text-center">
                    <span className="px-2 py-0.5 rounded text-[8px] font-extrabold uppercase bg-success/5 border border-success/15 text-success">{wh.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
