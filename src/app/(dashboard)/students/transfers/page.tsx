"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search, Network, CheckCircle, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TransfersManagementPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const mockTransfers = [
    { name: "Anjali Gupta", date: "Jul 15, 2026", source: "DPS Delhi Branch", target: "Skillage Varthur", reason: "Relocation of family residential location", status: "APPROVED" },
  ];

  return (
    <div className="space-y-6 text-left select-none">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/students")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Student Transfers
          </h1>
          <p className="text-xs text-text-secondary">
            Process and verify student branch transfers and migrations.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search student transfers..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="space-y-3.5">
        {mockTransfers.map((item, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-primary/5 border text-primary">
                  <Network className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-black text-text-primary leading-tight">{item.name}</h4>
                  <p className="text-[10px] text-text-secondary mt-1 font-semibold">
                    From: <span className="text-text-primary">{item.source}</span> → To: <span className="text-secondary font-bold">{item.target}</span>
                  </p>
                  <p className="text-[9.5px] text-text-secondary mt-0.5">{item.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 select-none text-xs font-bold">
                <span className="text-[9px] bg-success/15 text-success border px-2 py-0.5 rounded-full uppercase tracking-wider">{item.status}</span>
                <span className="text-[9px] text-text-secondary font-mono">{item.date}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
