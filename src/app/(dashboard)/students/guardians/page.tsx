"use client";

import React, { useState } from "react";
import { Search, UserCheck, ShieldAlert, ArrowLeft, Shield, Mail, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function GuardiansManagementPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const mockGuardians = [
    { name: "Rajesh Mehta", occupation: "Software Architect", phone: "+91 98765 43210", email: "rajesh.mehta@gmail.com", student: "Kabir Mehta (Grade 10-A)", relation: "Father" },
    { name: "Amit Patel", occupation: "Chartered Accountant", phone: "+91 87654 32109", email: "amit.patel@yahoo.com", student: "Priya Patel (Grade 10-A)", relation: "Father" },
    { name: "Sanjay Sharma", occupation: "Business Owner", phone: "+91 76543 21098", email: "sanjay.sharma@gmail.com", student: "Rohan Sharma (Grade 11-B)", relation: "Father" },
  ];

  const filtered = mockGuardians.filter(g =>
    g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.student.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            Guardians Directory
          </h1>
          <p className="text-xs text-text-secondary">
            Manage linked parent profiles and primary contact channels.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search guardian or student name..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {filtered.map((guardian, i) => (
          <Card key={i} hoverEffect className="text-left relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/5 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center gap-3 border-b border-border-site/65 pb-3">
              <div className="p-2 rounded-xl bg-secondary/5 text-secondary border border-secondary/15">
                <Shield className="h-4.5 w-4.5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-text-primary">{guardian.name}</h4>
                <span className="text-[10px] text-text-secondary font-semibold">{guardian.relation} • {guardian.occupation}</span>
              </div>
            </div>
            
            <div className="mt-4 space-y-2 text-[11px] font-semibold text-text-secondary">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" /> <span>{guardian.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" /> <span>{guardian.email}</span>
              </div>
              <div className="pt-2.5 border-t border-border-site/45 flex items-center justify-between text-[10px]">
                <span>Linked Student:</span>
                <span className="font-bold text-text-primary">{guardian.student}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
