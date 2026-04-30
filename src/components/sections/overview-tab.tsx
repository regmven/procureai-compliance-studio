"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, CircleAlert, ShieldCheck, Zap } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { statuses, trendData } from "@/data/dashboard-data";

const ResponsiveContainer = dynamic(() => import("recharts").then((mod) => mod.ResponsiveContainer), { ssr: false });

export function OverviewTab() {
  return (
    <div className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
      <Card className="theme-panel border py-0 ring-0">
        <CardHeader>
          <CardTitle className="theme-text text-xl">Compliance score vs audit readiness</CardTitle>
          <CardDescription className="theme-text-muted">
            Visual dashboard showing whether procurement packets are moving toward report-ready confidence.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#67e8f9" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#67e8f9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="efficiencyFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#c084fc" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#c084fc" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#08111f",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "16px",
                    color: "#fff",
                  }}
                />
                <Area type="monotone" dataKey="efficiency" stroke="#c084fc" fill="url(#efficiencyFill)" strokeWidth={2} />
                <Area type="monotone" dataKey="revenue" stroke="#67e8f9" fill="url(#revenueFill)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card className="theme-panel border py-0 ring-0">
          <CardHeader>
            <CardTitle className="theme-text">Control status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {statuses.map((item) => (
              <div key={item.label} className="theme-surface-muted flex items-center justify-between rounded-2xl border px-4 py-3">
                <span className="theme-text-soft text-sm">{item.label}</span>
                <span className="theme-text text-sm font-medium">{item.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="theme-panel border py-0 ring-0">
          <CardHeader>
            <CardTitle className="theme-text">Reviewer action list</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm theme-text-soft">
            <div className="theme-surface-muted flex items-center gap-3 rounded-2xl border px-4 py-3">
              <Zap className="size-4 text-cyan-300" />
              Confirm funding-source support on the emergency procurement packet
            </div>
            <div className="theme-surface-muted flex items-center gap-3 rounded-2xl border px-4 py-3">
              <ArrowUpRight className="size-4 text-emerald-300" />
              Route contract award recommendation to finance for final approval
            </div>
            <div className="theme-surface-muted flex items-center gap-3 rounded-2xl border px-4 py-3">
              <CircleAlert className="size-4 text-amber-300" />
              Escalate unsigned FEMA backup exhibit to compliance lead
            </div>
            <div className="theme-surface-muted flex items-center gap-3 rounded-2xl border px-4 py-3">
              <ShieldCheck className="size-4 text-violet-300" />
              Export the audit-ready report after evidence gap closure
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
