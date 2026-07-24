"use client";

import React, { useState } from "react";
import { 
  CreditCard, DollarSign, FileText, Download, CheckCircle, Clock, 
  AlertCircle, Search, Filter, Plus, TrendingUp, Calendar, ShieldCheck,
  ChevronRight, ArrowUpRight, Percent, Receipt, FileSpreadsheet, RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface FeeInvoice {
  id: string;
  invoiceNo: string;
  studentName: string;
  rollNo: string;
  course: string;
  dueDate: string;
  totalAmount: number;
  paidAmount: number;
  discountAmount: number;
  fineAmount: number;
  status: "Paid" | "Pending" | "Overdue" | "Partial";
  paymentMethod?: string;
  transactionId?: string;
  paymentDate?: string;
}

const INITIAL_INVOICES: FeeInvoice[] = [
  {
    id: "inv-101",
    invoiceNo: "SKL-2026-101",
    studentName: "Kabir Mehta",
    rollNo: "SKL-2026-089",
    course: "AI Integrated Digital Marketing",
    dueDate: "2026-07-30",
    totalAmount: 35000,
    paidAmount: 35000,
    discountAmount: 3500, // Meritorious Scholarship
    fineAmount: 0,
    status: "Paid",
    paymentMethod: "UPI / Razorpay",
    transactionId: "TXN_987410294",
    paymentDate: "2026-07-10",
  },
  {
    id: "inv-102",
    invoiceNo: "SKL-2026-102",
    studentName: "Ananya Sharma",
    rollNo: "SKL-2026-042",
    course: "Graphic & UI/UX Design",
    dueDate: "2026-07-15",
    totalAmount: 40000,
    paidAmount: 20000,
    discountAmount: 4000, // Early Bird Discount
    fineAmount: 500, // Overdue fine
    status: "Partial",
    paymentMethod: "Net Banking",
    transactionId: "TXN_458129031",
    paymentDate: "2026-07-14",
  },
  {
    id: "inv-103",
    invoiceNo: "SKL-2026-103",
    studentName: "Rahul Verma",
    rollNo: "SKL-2026-115",
    course: "Professional Diploma in AI Integrated Accounting & Taxation",
    dueDate: "2026-07-05",
    totalAmount: 45000,
    paidAmount: 0,
    discountAmount: 0,
    fineAmount: 1200, // Late fee calculation
    status: "Overdue",
  },
  {
    id: "inv-104",
    invoiceNo: "SKL-2026-104",
    studentName: "Sanya Joseph",
    rollNo: "SKL-2026-160",
    course: "Business Administration & Hospital Management",
    dueDate: "2026-08-10",
    totalAmount: 50000,
    paidAmount: 0,
    discountAmount: 5000, // Need-based Scholarship
    fineAmount: 0,
    status: "Pending",
  },
  {
    id: "inv-105",
    invoiceNo: "SKL-2026-105",
    studentName: "Mohammed Thanveer",
    rollNo: "SKL-2026-204",
    course: "Full Stack Web Development",
    dueDate: "2026-07-28",
    totalAmount: 48000,
    paidAmount: 48000,
    discountAmount: 4800,
    fineAmount: 0,
    status: "Paid",
    paymentMethod: "Credit Card",
    transactionId: "TXN_112093847",
    paymentDate: "2026-07-20",
  },
];

export default function FeeManagementPage() {
  const { toast } = useToast();

  const [invoices, setInvoices] = useState<FeeInvoice[]>(INITIAL_INVOICES);
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeReceipt, setActiveReceipt] = useState<FeeInvoice | null>(null);
  const [isCollectModalOpen, setIsCollectModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"Student" | "Admin">("Student");

  // Admin Collect Fee state
  const [selectedInvoiceId, setSelectedInvoiceId] = useState("");
  const [collectAmount, setCollectAmount] = useState<number>(0);
  const [collectMethod, setCollectMethod] = useState("UPI / Razorpay");

  const filteredInvoices = invoices.filter((inv) => {
    const matchesStatus = selectedStatus === "All" || inv.status === selectedStatus;
    const matchesSearch = inv.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inv.rollNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inv.invoiceNo.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Calculate Metrics
  const totalCollections = invoices.reduce((acc, i) => acc + i.paidAmount, 0);
  const totalPendingDues = invoices.reduce((acc, i) => acc + (i.totalAmount + i.fineAmount - i.discountAmount - i.paidAmount), 0);
  const totalDiscounts = invoices.reduce((acc, i) => acc + i.discountAmount, 0);
  const totalFines = invoices.reduce((acc, i) => acc + i.fineAmount, 0);

  const handleCollectPaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoiceId || collectAmount <= 0) {
      toast({ title: "Validation Error", description: "Select invoice and enter valid payment amount.", variant: "warning" });
      return;
    }

    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id === selectedInvoiceId) {
          const newPaid = inv.paidAmount + collectAmount;
          const netTotal = inv.totalAmount + inv.fineAmount - inv.discountAmount;
          const newStatus: "Paid" | "Partial" | "Pending" | "Overdue" =
            newPaid >= netTotal ? "Paid" : "Partial";

          toast({
            title: "Payment Collected",
            description: `₹${collectAmount.toLocaleString()} received for ${inv.invoiceNo}.`,
            variant: "success",
          });

          return {
            ...inv,
            paidAmount: newPaid,
            status: newStatus,
            paymentMethod: collectMethod,
            transactionId: `TXN_${Math.floor(100000000 + Math.random() * 900000000)}`,
            paymentDate: new Date().toISOString().split("T")[0],
          };
        }
        return inv;
      })
    );

    setIsCollectModalOpen(false);
    setSelectedInvoiceId("");
    setCollectAmount(0);
  };

  const getStatusBadge = (status: FeeInvoice["status"]) => {
    switch (status) {
      case "Paid":
        return <span className="px-2.5 py-0.5 rounded-full bg-success/10 text-success border border-success/20 text-[10px] font-extrabold uppercase flex items-center gap-1"><CheckCircle className="h-3 w-3" /> Paid</span>;
      case "Partial":
        return <span className="px-2.5 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20 text-[10px] font-extrabold uppercase flex items-center gap-1"><Clock className="h-3 w-3" /> Partial</span>;
      case "Pending":
        return <span className="px-2.5 py-0.5 rounded-full bg-warning/10 text-warning border border-warning/20 text-[10px] font-extrabold uppercase flex items-center gap-1"><Clock className="h-3 w-3" /> Pending</span>;
      case "Overdue":
        return <span className="px-2.5 py-0.5 rounded-full bg-danger/10 text-danger border border-danger/20 text-[10px] font-extrabold uppercase flex items-center gap-1"><AlertCircle className="h-3 w-3" /> Overdue</span>;
    }
  };

  return (
    <div className="space-y-6 select-none pb-12">
      
      {/* ── HEADER & VIEW SWITCH ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black tracking-tight text-text-primary">Fee Management & Invoices</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-extrabold uppercase">
              Skillage Finance
            </span>
          </div>
          <p className="text-xs text-text-secondary mt-1 font-medium">
            Student fee ledger, installment schedules, online payments, scholarships, and official receipts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="bg-surface border border-border-site p-1 rounded-xl flex items-center gap-1">
            <button
              onClick={() => setViewMode("Student")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                viewMode === "Student" ? "bg-primary text-white shadow-soft" : "text-text-secondary hover:text-text-primary"
              )}
            >
              Student Fee Portal
            </button>
            <button
              onClick={() => setViewMode("Admin")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                viewMode === "Admin" ? "bg-primary text-white shadow-soft" : "text-text-secondary hover:text-text-primary"
              )}
            >
              Admin Collections
            </button>
          </div>

          {/* Admin Payment Collection Button */}
          {viewMode === "Admin" && (
            <Button
              onClick={() => setIsCollectModalOpen(true)}
              className="bg-primary hover:bg-primary-hover text-white text-xs font-bold flex items-center gap-1.5 shadow-premium"
            >
              <Plus className="h-4 w-4" /> Record Fee Collection
            </Button>
          )}
        </div>
      </div>

      {/* ── METRICS DASHBOARD CARDS ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
        <Card className="p-4 space-y-1.5 border-border-site/70">
          <div className="flex items-center justify-between text-text-secondary">
            <span className="text-[10px] font-bold uppercase tracking-wider">Total Fees Collected</span>
            <DollarSign className="h-4 w-4 text-success" />
          </div>
          <p className="text-2xl font-black text-text-primary">
            ₹{totalCollections.toLocaleString()}
          </p>
          <span className="text-[10px] text-success font-bold flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> Real-time Bank Sync
          </span>
        </Card>

        <Card className="p-4 space-y-1.5 border-border-site/70">
          <div className="flex items-center justify-between text-text-secondary">
            <span className="text-[10px] font-bold uppercase tracking-wider">Pending Dues</span>
            <Clock className="h-4 w-4 text-warning" />
          </div>
          <p className="text-2xl font-black text-warning">
            ₹{totalPendingDues.toLocaleString()}
          </p>
          <span className="text-[10px] text-text-secondary font-medium">
            Across {invoices.filter((i) => i.status !== "Paid").length} pending accounts
          </span>
        </Card>

        <Card className="p-4 space-y-1.5 border-border-site/70">
          <div className="flex items-center justify-between text-text-secondary">
            <span className="text-[10px] font-bold uppercase tracking-wider">Scholarships & Discounts</span>
            <Percent className="h-4 w-4 text-accent" />
          </div>
          <p className="text-2xl font-black text-accent">
            ₹{totalDiscounts.toLocaleString()}
          </p>
          <span className="text-[10px] text-text-secondary font-medium">
            Merit & Need-based concessions
          </span>
        </Card>

        <Card className="p-4 space-y-1.5 border-border-site/70">
          <div className="flex items-center justify-between text-text-secondary">
            <span className="text-[10px] font-bold uppercase tracking-wider">Late Fine Calculation</span>
            <AlertCircle className="h-4 w-4 text-danger" />
          </div>
          <p className="text-2xl font-black text-danger">
            ₹{totalFines.toLocaleString()}
          </p>
          <span className="text-[10px] text-text-secondary font-medium">
            Auto-calculated overdue charges
          </span>
        </Card>
      </div>

      {/* ── SEARCH & STATUS FILTERS ── */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Status Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
          {["All", "Paid", "Pending", "Overdue", "Partial"].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border",
                selectedStatus === status
                  ? "bg-primary text-white border-primary shadow-soft"
                  : "bg-surface text-text-secondary border-border-site hover:border-primary/50 hover:text-text-primary"
              )}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative min-w-[260px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student, roll no, invoice no..."
            className="w-full pl-10 pr-4 py-2 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
          />
        </div>
      </div>

      {/* ── INVOICE TABLE ── */}
      <Card className="overflow-hidden border-border-site/70">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-background-site border-b border-border-site text-text-secondary font-extrabold uppercase text-[10px] tracking-wider select-none">
              <tr>
                <th className="py-3.5 px-4">Invoice / Roll No</th>
                <th className="py-3.5 px-4">Student & Program</th>
                <th className="py-3.5 px-4">Due Date</th>
                <th className="py-3.5 px-4">Total Amount</th>
                <th className="py-3.5 px-4">Paid Amount</th>
                <th className="py-3.5 px-4">Discount / Fine</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-site/60 font-medium">
              {filteredInvoices.map((inv) => {
                const netPayable = inv.totalAmount + inv.fineAmount - inv.discountAmount;
                const remainingBalance = netPayable - inv.paidAmount;

                return (
                  <tr key={inv.id} className="hover:bg-surface/50 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-extrabold text-text-primary block">{inv.invoiceNo}</span>
                      <span className="text-[10px] text-text-secondary font-mono">{inv.rollNo}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-text-primary block">{inv.studentName}</span>
                      <span className="text-[10px] text-text-secondary truncate block max-w-[200px]">{inv.course}</span>
                    </td>
                    <td className="py-3.5 px-4 text-text-secondary">
                      <span className="flex items-center gap-1 font-semibold">
                        <Calendar className="h-3.5 w-3.5" /> {inv.dueDate}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-text-primary">
                      ₹{inv.totalAmount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-success">
                      ₹{inv.paidAmount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">
                      {inv.discountAmount > 0 && (
                        <span className="text-[10px] font-bold text-accent block">
                          -₹{inv.discountAmount.toLocaleString()} (Scholarship)
                        </span>
                      )}
                      {inv.fineAmount > 0 && (
                        <span className="text-[10px] font-bold text-danger block">
                          +₹{inv.fineAmount.toLocaleString()} (Late Fine)
                        </span>
                      )}
                      {inv.discountAmount === 0 && inv.fineAmount === 0 && (
                        <span className="text-text-secondary text-[10px]">—</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {getStatusBadge(inv.status)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Download Receipt */}
                        {inv.paidAmount > 0 && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setActiveReceipt(inv)}
                            className="text-[10px] font-bold h-8 px-2.5 flex items-center gap-1"
                          >
                            <Receipt className="h-3.5 w-3.5" /> Receipt
                          </Button>
                        )}
                        {/* Quick Pay for pending */}
                        {inv.status !== "Paid" && (
                          <Button
                            size="sm"
                            onClick={() => {
                              setSelectedInvoiceId(inv.id);
                              setCollectAmount(remainingBalance);
                              setIsCollectModalOpen(true);
                            }}
                            className="text-[10px] font-bold h-8 px-2.5 bg-primary text-white"
                          >
                            Pay ₹{remainingBalance.toLocaleString()}
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ── OFFICIAL RECEIPT MODAL ── */}
      <Modal
        isOpen={!!activeReceipt}
        onClose={() => setActiveReceipt(null)}
        title="Official Skillage Fee Receipt"
      >
        {activeReceipt && (
          <div className="space-y-4 text-left p-1 select-none">
            {/* Printable Receipt Header */}
            <div className="p-4 rounded-2xl bg-primary text-white space-y-2 border border-primary-hover">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-black tracking-tight">Skillage Edu Venture LLP</h2>
                  <p className="text-[10px] text-gray-200 font-medium">Malappuram, Kerala • skillage.in</p>
                </div>
                <div className="h-10 w-10 rounded-xl bg-white p-1 flex items-center justify-center">
                  <Receipt className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="border-t border-white/20 pt-2 flex justify-between text-xs font-mono">
                <span>Receipt #: REC-{activeReceipt.invoiceNo}</span>
                <span>Date: {activeReceipt.paymentDate || "2026-07-24"}</span>
              </div>
            </div>

            {/* Receipt Details */}
            <div className="p-4 rounded-2xl bg-background-site border border-border-site space-y-2.5 text-xs font-medium">
              <div className="flex justify-between border-b border-border-site pb-2">
                <span className="text-text-secondary">Student Name:</span>
                <span className="font-bold text-text-primary">{activeReceipt.studentName}</span>
              </div>
              <div className="flex justify-between border-b border-border-site pb-2">
                <span className="text-text-secondary">Roll Number:</span>
                <span className="font-mono text-text-primary">{activeReceipt.rollNo}</span>
              </div>
              <div className="flex justify-between border-b border-border-site pb-2">
                <span className="text-text-secondary">Program:</span>
                <span className="font-bold text-text-primary">{activeReceipt.course}</span>
              </div>
              <div className="flex justify-between border-b border-border-site pb-2">
                <span className="text-text-secondary">Payment Method:</span>
                <span className="font-bold text-text-primary">{activeReceipt.paymentMethod || "Online API"}</span>
              </div>
              <div className="flex justify-between border-b border-border-site pb-2">
                <span className="text-text-secondary">Transaction Ref:</span>
                <span className="font-mono text-accent">{activeReceipt.transactionId || "TXN_78492018"}</span>
              </div>
              <div className="flex justify-between text-sm pt-1 font-black">
                <span className="text-text-primary">Amount Paid:</span>
                <span className="text-success">₹{activeReceipt.paidAmount.toLocaleString()}</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => toast({ title: "Receipt Printed", description: "Sent to printer.", variant: "info" })}
                className="flex-1 text-xs font-bold"
              >
                Print Receipt
              </Button>
              <Button
                onClick={() => toast({ title: "PDF Downloaded", description: `Saved ${activeReceipt.invoiceNo}.pdf`, variant: "success" })}
                className="flex-1 bg-primary text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Download className="h-4 w-4" /> Download PDF
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── ADMIN PAYMENT COLLECTION MODAL ── */}
      <Modal
        isOpen={isCollectModalOpen}
        onClose={() => setIsCollectModalOpen(false)}
        title="Record Fee Payment Collection"
      >
        <form onSubmit={handleCollectPaymentSubmit} className="space-y-4 text-left">
          <div className="space-y-1">
            <label className="text-xs font-bold text-text-primary">Select Student Invoice</label>
            <select
              value={selectedInvoiceId}
              onChange={(e) => {
                setSelectedInvoiceId(e.target.value);
                const match = invoices.find((i) => i.id === e.target.value);
                if (match) {
                  const bal = match.totalAmount + match.fineAmount - match.discountAmount - match.paidAmount;
                  setCollectAmount(bal > 0 ? bal : 0);
                }
              }}
              className="w-full px-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
            >
              <option value="">-- Choose Invoice Account --</option>
              {invoices.map((inv) => (
                <option key={inv.id} value={inv.id}>
                  {inv.invoiceNo} • {inv.studentName} ({inv.course.split(" ")[0]})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-text-primary">Amount Received (₹)</label>
              <input
                type="number"
                value={collectAmount || ""}
                onChange={(e) => setCollectAmount(Number(e.target.value))}
                placeholder="e.g. 15000"
                className="w-full px-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-text-primary">Payment Channel</label>
              <select
                value={collectMethod}
                onChange={(e) => setCollectMethod(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-background-site border border-border-site rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-primary font-medium"
              >
                <option value="UPI / Razorpay">UPI / Razorpay</option>
                <option value="Net Banking">Net Banking</option>
                <option value="Bank Transfer (NEFT)">Bank Transfer (NEFT)</option>
                <option value="Cash at Counter">Cash at Counter</option>
                <option value="Cheque / DD">Cheque / DD</option>
              </select>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-background-site border border-border-site text-xs text-text-secondary font-medium">
            💡 Recording payment will immediately update the student ledger and generate an official receipt for download.
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setIsCollectModalOpen(false)} className="flex-1 text-xs font-bold">
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-primary text-white text-xs font-bold">
              Confirm Payment Record
            </Button>
          </div>
        </form>
      </Modal>

    </div>
  );
}
