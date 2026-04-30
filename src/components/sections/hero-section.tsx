import { ArrowUpRight, BadgeCheck, CheckCircle2, FileSearch, ShieldAlert, Sparkles } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { heroBadges, kpis } from "@/data/dashboard-data";
import type { ThemePreset } from "@/data/theme-presets";

const toneClassMap: Record<string, string> = {
  emerald: "text-emerald-300",
  cyan: "text-cyan-300",
  violet: "text-violet-300",
  amber: "text-amber-300",
};

const wizardSteps = [
  { label: "Upload documents", state: "12 files staged", icon: FileSearch },
  { label: "Classify procurement type", state: "RFP detected", icon: Sparkles },
  { label: "Detect missing evidence", state: "3 gaps flagged", icon: ShieldAlert },
  { label: "Generate compliance report", state: "Board draft ready", icon: BadgeCheck },
];

const documentStates = [
  { name: "Funding Source Memo", state: "Missing", tone: "text-amber-200", bg: "bg-amber-400/10 border-amber-300/20" },
  { name: "Contract Award Recommendation", state: "Approved", tone: "text-emerald-200", bg: "bg-emerald-400/10 border-emerald-300/20" },
  { name: "Emergency Procurement Justification", state: "Needs Review", tone: "text-cyan-200", bg: "bg-cyan-400/10 border-cyan-300/20" },
  { name: "FEMA Cost Eligibility Backup", state: "High Risk", tone: "text-rose-200", bg: "bg-rose-400/10 border-rose-300/20" },
];

interface HeroSectionProps {
  theme: ThemePreset;
}

export function HeroSection({}: HeroSectionProps) {
  return (
    <Card className="theme-panel-strong border py-0 backdrop-blur-xl">
      <CardContent className="p-7 sm:p-8">
        <div className="theme-text-soft flex flex-wrap items-center gap-3 text-sm">
          <Badge className="theme-pill-active border-0">Enterprise AI review workspace</Badge>
          {heroBadges.map((badge) => (
            <Badge key={badge} variant="outline" className="theme-pill-inactive border">
              {badge}
            </Badge>
          ))}
        </div>

        <div className="mt-6 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em]" style={{ color: "var(--theme-accent-cyan)" }}>
            AI-guided procurement intelligence
          </p>
          <h1 className="theme-text mt-3 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Review procurement packets, contracts, funding files, and audit evidence with one guided compliance studio.
          </h1>
          <p className="theme-text-soft mt-5 max-w-2xl text-base leading-7 sm:text-lg">
            ProcureAI Compliance Studio helps procurement, legal, finance, and compliance teams analyze RFPs, IFBs,
            small purchases, emergency procurements, contract awards, FEMA files, and approval records before they become audit exposure.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button render={<Link href="/app" />} className="theme-button-primary h-11 rounded-full px-5 text-sm font-semibold">
            Start Compliance Review
          </Button>
          <Button
            render={<Link href="/theme-preview" />}
            variant="outline"
            className="theme-button-secondary h-11 rounded-full border px-5 text-sm font-semibold"
          >
            Request Pilot
            <ArrowUpRight className="size-4" />
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {kpis.map((item) => (
            <Card key={item.label} className="theme-surface-muted border py-0 ring-0">
              <CardContent className="p-5">
                <p className="theme-text-muted text-sm">{item.label}</p>
                <div className="mt-3 flex items-end justify-between gap-4">
                  <p className="theme-text text-3xl font-semibold">{item.value}</p>
                  <span className={`text-sm font-medium ${toneClassMap[item.tone]}`}>{item.delta}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>

      <div className="border-t border-[color:var(--theme-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent)] p-7 sm:p-8">
        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="theme-surface-muted rounded-[28px] border p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="theme-text text-lg font-semibold">4-step review wizard</p>
                <p className="theme-text-muted mt-1 text-sm">Guided intake for procurement, approvals, and audit evidence.</p>
              </div>
              <div className="rounded-full border border-[color:var(--theme-border)] px-3 py-1 text-xs theme-text-soft">Case RFP-32A</div>
            </div>

            <div className="mt-6 grid gap-3">
              {wizardSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.label} className="flex items-start gap-4 rounded-3xl border border-[color:var(--theme-border)] bg-black/15 px-4 py-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-[color:var(--theme-border-strong)] bg-white/5">
                      <Icon className="size-5" style={{ color: index === 2 ? "var(--theme-accent-amber)" : "var(--theme-accent-cyan)" }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <p className="theme-text font-medium">{step.label}</p>
                        <span className="theme-text-muted text-xs">Step {index + 1}</span>
                      </div>
                      <p className="theme-text-soft mt-2 text-sm">{step.state}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <div className="theme-surface-muted rounded-[28px] border p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="theme-text text-lg font-semibold">Compliance score dashboard</p>
                  <p className="theme-text-muted mt-1 text-sm">Board-friendly summary for procurement, legal, and finance.</p>
                </div>
                <div className="flex size-16 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-400/10 text-xl font-semibold text-emerald-200">
                  91
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[color:var(--theme-border)] bg-black/20 p-4">
                  <p className="theme-text-muted text-xs uppercase tracking-[0.22em]">Approved evidence</p>
                  <p className="theme-text mt-3 text-2xl font-semibold">84%</p>
                </div>
                <div className="rounded-2xl border border-[color:var(--theme-border)] bg-black/20 p-4">
                  <p className="theme-text-muted text-xs uppercase tracking-[0.22em]">High-risk findings</p>
                  <p className="theme-text mt-3 text-2xl font-semibold">02</p>
                </div>
              </div>
              <div className="mt-4 rounded-3xl border border-[color:var(--theme-border)] bg-black/20 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="theme-text font-medium">Audit confidence</p>
                  <CheckCircle2 className="size-4 text-emerald-300" />
                </div>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-300" style={{ width: "78%" }} />
                </div>
                <p className="theme-text-soft mt-3 text-sm">3 evidence gaps remain before export.</p>
              </div>
            </div>

            <div className="theme-surface-muted rounded-[28px] border p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="theme-text text-lg font-semibold">Document states</p>
                  <p className="theme-text-muted mt-1 text-sm">Original visual cards, no placeholders.</p>
                </div>
                <Badge className="theme-pill-inactive border">Live case signals</Badge>
              </div>
              <div className="mt-4 grid gap-3">
                {documentStates.map((doc) => (
                  <div key={doc.name} className={`rounded-2xl border px-4 py-3 ${doc.bg}`}>
                    <div className="flex items-center justify-between gap-3">
                      <p className="theme-text text-sm font-medium">{doc.name}</p>
                      <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${doc.tone}`}>{doc.state}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
