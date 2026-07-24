"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CreditCard, Download } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function SalaryOverviewPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleDownload = (invoice: string) => {
    toast({ title: "Downloading Payslip", description: `Attached payslip file Ref ${invoice}`, variant: "success" });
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
            Salary Overview
          </h1>
          <p className="text-xs text-text-secondary">
            Oversee staff payroll, payouts, and monthly payslips.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2 text-left">
          <CardTitle className="text-xs font-extrabold uppercase tracking-wider text-text-secondary">
            Institution Payroll Ledger: July 2026
          </CardTitle>
        </CardHeader>
        <CardContent className="mt-3 overflow-x-auto text-left">
          <table className="w-full text-xs text-text-primary">
            <thead>
              <tr className="border-b text-[10px] uppercase font-bold text-text-secondary text-left pb-2">
                <th className="pb-2">Employee</th>
                <th className="pb-2">Designation</th>
                <th className="pb-2">Base Salary</th>
                <th className="pb-2">Status</th>
                <th className="pb-2 text-right">Payslip</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {[
                { name: "Prof. Rajesh Kumar", role: "Associate Professor", base: "₹1,20,000", status: "PAID", ref: "PAY-9842" },
                { name: "Dr. Ananya Sen", role: "Assistant Professor", base: "₹95,000", status: "PAID", ref: "PAY-9845" },
                { name: "Ms. Shalini Gupta", role: "Senior Lecturer", base: "₹85,000", status: "PAID", ref: "PAY-9848" },
              ].map((pay, i) => (
                <tr key={i} className="hover:bg-background-site/45">
                  <td className="py-2.5 font-bold">{pay.name}</td>
                  <td className="py-2.5 text-text-secondary">{pay.role}</td>
                  <td className="py-2.5 font-bold font-mono">{pay.base}</td>
                  <td className="py-2.5">
                    <span className="px-2 py-0.5 rounded text-[8.5px] font-extrabold bg-success/5 text-success border border-success/15 uppercase">
                      {pay.status}
                    </span>
                  </td>
                  <td className="py-2.5 text-right">
                    <button onClick={() => handleDownload(pay.ref)} className="text-[10px] font-bold text-secondary hover:underline cursor-pointer">
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
