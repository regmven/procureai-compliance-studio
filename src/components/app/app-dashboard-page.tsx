import { ArrowUpRight } from "lucide-react";

import { AppHeader } from "@/components/navigation/app-header";
import { ActivityTab } from "@/components/sections/activity-tab";
import { OnboardingPanel } from "@/components/sections/onboarding-panel";
import { OverviewTab } from "@/components/sections/overview-tab";
import { PipelineTab } from "@/components/sections/pipeline-tab";
import { TeamBillingPanel } from "@/components/sections/team-billing-panel";
import { NoticeBanner } from "@/components/states/notice-banner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { activeVerticalPreset } from "@/config/presets/active-preset";
import { productConfig } from "@/config/product";
import type { ThemePreset } from "@/data/theme-presets";

interface AppDashboardPageProps {
  theme: ThemePreset;
}

export function AppDashboardPage({}: AppDashboardPageProps) {
  return (
    <>
      <NoticeBanner
        title="AI-guided procurement review is ready for pilot demos"
        description="This app surface combines a guided compliance wizard with boardroom-grade reporting so reviewers and leadership can see the same evidence posture."
      />

      <AppHeader
        title="Compliance command center"
        description="Monitor review readiness, missing evidence, risk signals, and final report status across procurement cases."
        breadcrumb="App dashboard"
        actions={
          <>
            <Button variant="outline" className="theme-button-secondary border">
              Request pilot
            </Button>
            <Button className="theme-button-primary">
              Start Compliance Review
              <ArrowUpRight className="size-4" />
            </Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <OverviewTab />
        <div className="space-y-6">
          <Card className="theme-panel border py-0 backdrop-blur">
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle className="theme-text">Active compliance workspace</CardTitle>
                  <CardDescription className="theme-text-muted">
                    Product framing and operational focus from the selected vertical preset.
                  </CardDescription>
                </div>
                <Badge className="theme-pill-active border-0">Enterprise pilot</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-sm theme-text-soft">
              <div className="theme-surface-muted rounded-2xl border px-4 py-3">Preset: {activeVerticalPreset.label}</div>
              <div className="theme-surface-muted rounded-2xl border px-4 py-3">Recommended stack: {activeVerticalPreset.recommendedRecipes.join(", ")}</div>
              <div className="theme-surface-muted rounded-2xl border px-4 py-3">Focus areas: {productConfig.appFocus.join(", ")}</div>
              <div className="theme-surface-muted rounded-2xl border px-4 py-3">Tags: {productConfig.tags.join(", ")}</div>
            </CardContent>
          </Card>

          <Card className="theme-panel-strong border py-0">
            <CardHeader>
              <CardTitle className="theme-text">4-step guided intelligence wizard</CardTitle>
              <CardDescription className="theme-text-muted">
                The core procurement workflow remains explicit so reviewers always know what comes next.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              {[
                "1. Upload documents",
                "2. Classify procurement type",
                "3. Detect missing evidence",
                "4. Generate compliance report",
              ].map((item) => (
                <div key={item} className="theme-surface-muted rounded-2xl border px-4 py-3 theme-text-soft">
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>

          <OnboardingPanel />
        </div>
      </div>

      <PipelineTab />
      <TeamBillingPanel />

      <div>
        <h3 className="theme-text mb-4 text-lg font-semibold">Recent review activity</h3>
        <ActivityTab />
      </div>
    </>
  );
}
