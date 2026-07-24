"use client";

import React, { useState } from "react";
import { 
  BarChart3, Settings, Users, CalendarCheck, Shield, Lock, Bell, Database,
  Key, RefreshCw, Server, CreditCard, Plus, HelpCircle, ShieldAlert, Check, CheckCircle2, Play 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";

// 1. Analytics Card
export function AnalyticsCard({ 
  label, 
  value, 
  trend, 
  isPositive, 
  icon: Icon 
}: { 
  label: string; 
  value: string | number; 
  trend?: string; 
  isPositive?: boolean; 
  icon: any; 
}) {
  return (
    <Card className="hover:shadow-soft text-left relative overflow-hidden border-border-site/70 transition-premium hover:-translate-y-0.5">
      <CardContent className="p-5 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-extrabold tracking-wider text-text-secondary">
            {label}
          </span>
          <h3 className="text-xl font-black text-text-primary tracking-tight">
            {value}
          </h3>
          {trend && (
            <span className={cn(
              "text-[9.5px] font-extrabold uppercase",
              isPositive ? "text-success" : "text-danger"
            )}>
              {trend}
            </span>
          )}
        </div>
        <div className="p-3 rounded-2xl bg-primary/5 text-primary border border-primary/10 flex-shrink-0">
          <Icon className="h-5.5 w-5.5" />
        </div>
      </CardContent>
    </Card>
  );
}

// 2. Report Builder
export function ReportBuilder({ 
  onPreview 
}: { 
  onPreview: (dataSource: string, fields: string[]) => void; 
}) {
  const [source, setSource] = useState("Students");
  const [fields, setFields] = useState<string[]>(["name", "email"]);

  const toggleField = (f: string) => {
    if (fields.includes(f)) {
      setFields(fields.filter(x => x !== f));
    } else {
      setFields([...fields, f]);
    }
  };

  return (
    <Card className="p-5 text-left border-border-site/70">
      <CardHeader className="pb-4 pt-0 px-0">
        <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
          <BarChart3 className="h-4.5 w-4.5 text-primary" /> Custom Query Report Builder
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 px-0 pb-0 text-xs font-semibold text-text-secondary">
        
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-text-secondary">Select Data Source</label>
          <select 
            value={source} 
            onChange={(e) => setSource(e.target.value)}
            className="w-full px-3 py-2.5 bg-background-site border rounded-xl font-semibold text-text-primary text-xs focus:outline-none"
          >
            <option value="Students">Students Directory Database</option>
            <option value="Faculty">Faculty Directory Database</option>
            <option value="Attendance">Daily Attendance register Logs</option>
            <option value="Finance">Fees Invoice receipts transactions</option>
          </select>
        </div>

        <div className="space-y-2 select-none">
          <label className="text-[10px] uppercase font-bold text-text-secondary block">Select Fields to project</label>
          <div className="flex flex-wrap gap-2">
            {["id", "name", "email", "status", "marks", "date"].map((f) => {
              const active = fields.includes(f);
              return (
                <button
                  key={f}
                  onClick={() => toggleField(f)}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase border transition-premium cursor-pointer",
                    active ? "bg-primary/10 border-primary/20 text-primary" : "bg-background-site border-border-site text-text-secondary hover:border-border-site/95"
                  )}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <Button size="sm" onClick={() => onPreview(source, fields)} className="w-full font-bold pt-1">
          Generate custom preview
        </Button>

      </CardContent>
    </Card>
  );
}

// 3. Permission Matrix
export function PermissionMatrix({ 
  roles, 
  permissions, 
  matrix, 
  onToggle 
}: { 
  roles: { id: string; name: string }[]; 
  permissions: { id: string; action: string; description?: string }[]; 
  matrix: Record<string, Record<string, boolean>>; // roleId -> permissionId -> boolean
  onToggle?: (roleId: string, permissionId: string, value: boolean) => void;
}) {
  return (
    <div className="overflow-x-auto w-full border rounded-xl bg-background-site/35 select-none">
      <table className="w-full text-xs text-text-primary border-collapse">
        <thead>
          <tr className="bg-background-site/70 border-b text-[9.5px] uppercase font-bold text-text-secondary text-left">
            <th className="p-3.5">Permission Action</th>
            {roles.map((r) => (
              <th key={r.id} className="p-3.5 text-center w-28">{r.name}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {permissions.map((perm) => (
            <tr key={perm.id} className="hover:bg-background-site/30 font-semibold text-text-secondary">
              <td className="p-3.5 font-bold text-text-primary">
                <span>{perm.action}</span>
                {perm.description && <span className="block text-[9px] text-text-secondary font-medium mt-0.5">{perm.description}</span>}
              </td>
              {roles.map((r) => {
                const active = matrix[r.id]?.[perm.id] ?? false;
                return (
                  <td key={r.id} className="p-3.5 text-center">
                    <input
                      type="checkbox"
                      disabled={!onToggle}
                      checked={active}
                      onChange={(e) => onToggle?.(r.id, perm.id, e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// 4. Role Editor
export function RoleEditor({ 
  onSave 
}: { 
  onSave: (name: string, desc: string) => void; 
}) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = () => {
    onSave(name, desc);
    setName("");
    setDesc("");
  };

  return (
    <div className="space-y-4 text-xs text-left font-semibold">
      <div className="space-y-1">
        <label className="text-[10px] uppercase font-bold text-text-secondary">Role Name *</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Reception Staff"
          className="w-full px-3 py-2 bg-background-site border rounded-xl"
        />
      </div>
      <div className="space-y-1">
        <label className="text-[10px] uppercase font-bold text-text-secondary">Description</label>
        <textarea
          rows={2}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Limits to admissions receptionist..."
          className="w-full px-3 py-2 bg-background-site border rounded-xl resize-none"
        />
      </div>
      <Button size="sm" onClick={handleSubmit} className="w-full font-bold">
        Save Custom Role
      </Button>
    </div>
  );
}

// 5. Audit Timeline
export function AuditTimeline({ 
  logs 
}: { 
  logs: { id: string; action: string; details: string; triggeredBy: string; timestamp: string }[] 
}) {
  return (
    <div className="relative pl-6 space-y-5 text-left select-none">
      <div className="absolute left-[9px] top-1.5 bottom-1.5 w-px bg-border-site/75" />
      
      {logs.map((log) => (
        <div key={log.id} className="relative">
          <div className="absolute -left-[22px] top-1 h-3.5 w-3.5 rounded-full border-2 border-surface bg-primary" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-text-primary">{log.action}</span>
              <span className="text-[9px] text-text-secondary font-mono">{log.timestamp}</span>
            </div>
            <p className="text-[10.5px] text-text-primary mt-0.5 leading-relaxed font-semibold">
              {log.details}
            </p>
            <span className="text-[8.5px] text-text-secondary block font-bold font-mono">Actor: {log.triggeredBy}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// 6. Settings Form
export function SettingsForm({ 
  settings, 
  onSave 
}: { 
  settings: any; 
  onSave: (data: any) => void; 
}) {
  const [data, setData] = useState(settings);

  return (
    <div className="space-y-4 text-xs text-left font-semibold">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-text-secondary">Timezone</label>
          <input
            value={data.timezone}
            onChange={(e) => setData({ ...data, timezone: e.target.value })}
            className="w-full px-3 py-2 bg-background-site border rounded-xl"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-text-secondary">Currency Symbol</label>
          <input
            value={data.currency}
            onChange={(e) => setData({ ...data, currency: e.target.value })}
            className="w-full px-3 py-2 bg-background-site border rounded-xl"
          />
        </div>
      </div>

      <div className="flex items-center justify-between py-2 border-b">
        <div>
          <span className="text-text-primary font-bold block">Maintenance Mode</span>
          <span className="text-[10px] text-text-secondary font-medium">Locks the app for campus users except admin logins.</span>
        </div>
        <input
          type="checkbox"
          checked={data.maintenanceMode}
          onChange={(e) => setData({ ...data, maintenanceMode: e.target.checked })}
          className="h-4 w-4 rounded border-gray-300 text-primary"
        />
      </div>

      <Button size="sm" onClick={() => onSave(data)} className="w-full font-bold pt-1">
        Save Settings
      </Button>
    </div>
  );
}

// 7. Backup Card
export function BackupCard({ 
  fileName, 
  fileSize, 
  createdAt, 
  status, 
  onRestore 
}: { 
  fileName: string; 
  fileSize: string; 
  createdAt: string; 
  status: string; 
  onRestore?: () => void;
}) {
  return (
    <Card className="p-4 hover:shadow-soft text-left border-border-site/70 flex flex-col justify-between h-40 bg-background-site/30">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-xl bg-primary/5 text-primary border border-primary/10 flex-shrink-0">
          <Database className="h-5.5 w-5.5" />
        </div>
        <div>
          <h4 className="text-xs font-black text-text-primary truncate max-w-[200px] leading-tight">{fileName}</h4>
          <span className="text-[9px] text-text-secondary mt-1 font-mono">{fileSize} • {createdAt}</span>
          <span className="text-[9.5px] uppercase font-extrabold text-success block mt-1 tracking-wider">{status}</span>
        </div>
      </div>
      
      {onRestore && (
        <div className="pt-2.5 border-t border-border-site/40 flex justify-end">
          <Button size="sm" onClick={onRestore} variant="outline" className="text-[10px] h-8 font-bold flex items-center gap-1">
            <RefreshCw className="h-3.5 w-3.5" /> Restore Database
          </Button>
        </div>
      )}
    </Card>
  );
}

// 8. System Health Widget
export function SystemHealthWidget({ 
  cpu, 
  ram, 
  dbStatus, 
  storage 
}: { 
  cpu: number; 
  ram: number; 
  dbStatus: string; 
  storage: number; 
}) {
  return (
    <Card className="p-5 text-left border-border-site/70 select-none">
      <CardHeader className="pb-4 pt-0 px-0">
        <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
          <Server className="h-4.5 w-4.5 text-primary" /> Active Server Core Health
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-3 gap-4 px-0 pb-0 text-xs font-semibold text-center">
        
        <div className="p-3.5 bg-background-site/60 rounded-2xl border flex flex-col items-center justify-center">
          <span className="text-[8.5px] uppercase font-bold text-text-secondary block mb-1">CPU Load</span>
          <span className="text-base font-black text-text-primary tracking-tight font-mono">{cpu}%</span>
        </div>

        <div className="p-3.5 bg-background-site/60 rounded-2xl border flex flex-col items-center justify-center">
          <span className="text-[8.5px] uppercase font-bold text-text-secondary block mb-1">RAM Usage</span>
          <span className="text-base font-black text-text-primary tracking-tight font-mono">{ram}%</span>
        </div>

        <div className="p-3.5 bg-background-site/60 rounded-2xl border flex flex-col items-center justify-center">
          <span className="text-[8.5px] uppercase font-bold text-text-secondary block mb-1">DB Connection</span>
          <span className="text-[10.5px] font-black text-success tracking-tight uppercase">{dbStatus}</span>
        </div>

      </CardContent>
    </Card>
  );
}

// 9. API Key Card
export function APIKeyCard({ 
  name, 
  prefix, 
  expires, 
  role, 
  onRevoke 
}: { 
  name: string; 
  prefix: string; 
  expires: string; 
  role: string; 
  onRevoke?: () => void;
}) {
  return (
    <Card className="p-4 hover:shadow-soft text-left border-border-site/70 flex justify-between items-center gap-4 bg-background-site/35">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-primary/5 text-primary border flex-shrink-0">
          <Key className="h-5 w-5" />
        </div>
        <div>
          <h4 className="text-xs font-black text-text-primary leading-tight">{name}</h4>
          <span className="text-[10px] font-mono text-text-secondary block mt-1">{prefix}••••••••</span>
          <span className="text-[9px] font-mono text-text-secondary block">Scope: {role} • Expiry: {expires}</span>
        </div>
      </div>
      
      {onRevoke && (
        <button onClick={onRevoke} className="text-danger hover:underline text-[10px] font-bold cursor-pointer">
          Revoke
        </button>
      )}
    </Card>
  );
}

// 10. Institution Card
export function InstitutionCard({ 
  name, 
  plan, 
  storage, 
  revenue 
}: { 
  name: string; 
  plan: string; 
  storage: number; 
  revenue: number; 
}) {
  return (
    <Card className="p-4 hover:shadow-soft text-left border-border-site/70 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-2 h-full bg-secondary" />
      <div className="flex items-center justify-between pb-2.5 border-b border-border-site/45">
        <h4 className="text-xs font-black text-text-primary leading-tight truncate max-w-[200px]">{name}</h4>
        <span className="px-2 py-0.5 rounded text-[8px] font-extrabold uppercase bg-primary/5 border border-primary/10 text-primary">
          {plan}
        </span>
      </div>
      
      <div className="mt-3.5 space-y-1.5 text-[10.5px] font-semibold text-text-secondary font-mono">
        <div className="flex justify-between">
          <span>SaaS Revenue:</span>
          <span className="font-bold text-text-primary">${revenue}/mo</span>
        </div>
        <div className="flex justify-between">
          <span>Storage Limits:</span>
          <span className="font-bold text-text-primary">{storage} GB</span>
        </div>
      </div>
    </Card>
  );
}

// 11. Subscription Card
export function SubscriptionCard({ 
  plan, 
  price, 
  expiry, 
  status 
}: { 
  plan: string; 
  price: number; 
  expiry: string; 
  status: string; 
}) {
  return (
    <Card className="p-4 hover:shadow-soft text-left border-border-site/70 bg-secondary/5 text-secondary border-secondary/10 relative overflow-hidden">
      <div className="flex justify-between items-center pb-2.5 border-b border-secondary/15">
        <span className="text-[10px] uppercase font-extrabold tracking-wider text-text-secondary">Your Subscription Plan</span>
        <span className="px-2 py-0.5 rounded text-[8px] font-extrabold uppercase bg-success/5 border border-success/15 text-success">
          {status}
        </span>
      </div>
      <div className="mt-3.5 space-y-1.5 text-[10.5px] font-semibold text-text-secondary font-mono">
        <div className="flex justify-between">
          <span>Plan Tier:</span>
          <span className="font-bold text-text-primary">{plan}</span>
        </div>
        <div className="flex justify-between">
          <span>Pricing Limit:</span>
          <span className="font-bold text-text-primary">${price}/mo</span>
        </div>
        <div className="flex justify-between">
          <span>Renewal Expiry:</span>
          <span className="font-bold text-text-primary">{expiry}</span>
        </div>
      </div>
    </Card>
  );
}

// 12. Notification Center
export function NotificationCenter({ 
  onSendAlert 
}: { 
  onSendAlert: (title: string, channel: string) => void; 
}) {
  const [title, setTitle] = useState("");
  const [channel, setChannel] = useState("EMAIL");

  const handleSubmit = () => {
    onSendAlert(title, channel);
    setTitle("");
  };

  return (
    <Card className="p-5 text-left border-border-site/70 select-none">
      <CardHeader className="pb-4 pt-0 px-0">
        <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary flex items-center gap-1.5">
          <Bell className="h-4.5 w-4.5 text-primary" /> Central Broadcast Control
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 px-0 pb-0 text-xs font-semibold text-text-secondary">
        
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-text-secondary">Broadcast alert Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Heavy Rain Holiday Alert"
            className="w-full px-3 py-2 bg-background-site border rounded-xl"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-text-secondary">Delivery Channel</label>
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            className="w-full px-3 py-2 bg-background-site border rounded-xl font-bold text-text-primary text-xs"
          >
            <option value="EMAIL">Email SMTP Deliveries</option>
            <option value="SMS">SMS Cellular broadcast</option>
            <option value="PUSH">Push Notifications App Alerts</option>
          </select>
        </div>

        <Button size="sm" onClick={handleSubmit} className="w-full font-bold pt-1">
          Send Alert Broadcast
        </Button>

      </CardContent>
    </Card>
  );
}
