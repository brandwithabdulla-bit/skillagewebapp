"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Search, ArrowLeft, Download, Eye } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function GlobalFacultyDocumentsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [search, setSearch] = useState("");

  const mockDocs = [
    { label: "Faculty onboarding appointment letter", file: "appointment_letter_kumar.pdf", size: "1.2MB", faculty: "Prof. Rajesh Kumar", type: "Onboarding" },
    { label: "Ph.D. Mathematics Degree Transcript", file: "degree_cert_kumar.pdf", size: "3.5MB", faculty: "Prof. Rajesh Kumar", type: "Credential" },
    { label: "Aadhaar Card / Identification Proof", file: "aadhaar_kumar.pdf", size: "2.1MB", faculty: "Prof. Rajesh Kumar", type: "Identity Proof" },
  ];

  const triggerAction = (label: string) => {
    toast({ title: label, description: `Executed mock document preview channel.`, variant: "info" });
  };

  return (
    <div className="space-y-6 text-left select-none">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button
          onClick={() => router.push("/faculties")}
          className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-text-primary">
            Documents Store
          </h1>
          <p className="text-xs text-text-secondary">
            Manage and verify faculty academic qualifications and identity proofs.
          </p>
        </div>
      </div>

      <div className="flex bg-background-site border border-border-site rounded-xl p-1 text-xs font-bold max-w-md relative items-center mb-4">
        <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-text-secondary" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search document name or faculty..."
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-background-site border-none focus:outline-none focus:ring-0"
        />
      </div>

      <div className="space-y-3.5">
        {mockDocs.map((doc, idx) => (
          <Card key={idx} className="p-4 hover:shadow-soft">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs font-semibold text-left">
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-primary/5 border text-primary">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-text-primary leading-tight">{doc.label}</h4>
                  <p className="text-[10px] text-text-secondary mt-1">
                    File: <span className="font-mono">{doc.file}</span> • Faculty: <span className="text-primary font-bold">{doc.faculty}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 select-none text-xs font-bold">
                <span className="text-[9px] bg-secondary/15 text-secondary border px-2 py-0.5 rounded-full uppercase tracking-wider">{doc.type}</span>
                <button onClick={() => triggerAction("Document Preview")} className="text-secondary hover:underline cursor-pointer">Preview</button>
                <button onClick={() => triggerAction("Download Document")} className="text-text-secondary hover:underline cursor-pointer">Download</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
