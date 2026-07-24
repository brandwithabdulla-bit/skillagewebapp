"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Building2, TrendingUp, Users, HardDrive } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/toast";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AnalyticsCard, InstitutionCard, SubscriptionCard } from "@/components/dashboard/admin-widgets";
import { ChartContainer, SVGBarChart, SVGDonutChart } from "@/components/dashboard/charts";

export default function SuperAdminPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/super-admin");
        const json = await res.json();
        if (json.success) setData(json.data);
      } catch {
        toast({ title: "Fetch Failure", description: "Could not load super admin analytics.", variant: "danger" });
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [toast]);

  const mockInstitutions = [
    { id: "inst_1", name: "Greenfield International Academy", plan: "ENTERPRISE", storage: 200, revenue: 1200 },
    { id: "inst_2", name: "Delhi Technical University", plan: "GROWTH", storage: 100, revenue: 850 },
    { id: "inst_3", name: "St. Mary's College of Arts", plan: "BASIC", storage: 50, revenue: 300 },
  ];

  return (
    <div className="space-y-8 text-left select-none max-w-6xl mx-auto">
      <div className="flex items-center gap-3 border-b border-border-site/60 pb-5">
        <button onClick={() => router.back()} className="p-2 rounded-xl border hover:bg-background-site text-text-secondary hover:text-text-primary cursor-pointer transition-premium">
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary">Super Admin — SaaS Overview</h1>
          <p className="text-xs text-text-secondary mt-1">
            Global analytics across all tenants — institutions, subscriptions, storage, and revenue.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1,2,3,4].map(i => <div key={i} className="h-24 bg-surface border rounded-xl shimmer" />)}
        </div>
      ) : data && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Active Institutions", value: data.activeInstitutions, icon: Building2, trend: "+2 this month", isPositive: true },
              { label: "Monthly Revenue", value: `$${data.monthlyRevenue.toLocaleString()}`, icon: TrendingUp, trend: "+8.4% MoM", isPositive: true },
              { label: "Total Storage Used", value: `${data.totalStorageUsed} GB`, icon: HardDrive, trend: "Across all tenants", isPositive: true },
              { label: "Subscription Split", value: "3 Plans Active", icon: Users, trend: "Basic · Growth · Enterprise", isPositive: true },
            ].map((kpi, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.06 }}>
                <AnalyticsCard label={kpi.label} value={kpi.value} trend={kpi.trend} isPositive={kpi.isPositive} icon={kpi.icon} />
              </motion.div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ChartContainer title="Monthly SaaS Revenue Trend" description="Gross revenue collected from all institution subscriptions.">
                <SVGBarChart data={data.revenueHistory} dataKey="count" />
              </ChartContainer>
            </div>
            <ChartContainer title="Plan Distribution" description="Institutions by subscription tier.">
              <SVGDonutChart data={data.subscriptionSplit} />
            </ChartContainer>
          </div>
        </>
      )}

      {/* Institution Cards */}
      <div className="space-y-3">
        <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Registered Institutions</span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockInstitutions.map(inst => (
            <InstitutionCard key={inst.id} name={inst.name} plan={inst.plan} storage={inst.storage} revenue={inst.revenue} />
          ))}
        </div>
      </div>

      {/* Subscription status for the current institution */}
      <div className="space-y-3">
        <span className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Current Institution Plan</span>
        <div className="max-w-sm">
          <SubscriptionCard plan="Enterprise" price={1200} expiry="2027-01-31" status="ACTIVE" />
        </div>
      </div>
    </div>
  );
}
