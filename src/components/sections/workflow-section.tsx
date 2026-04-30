import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { workflowSteps } from "@/data/dashboard-data";

export function WorkflowSection() {
  return (
    <Card className="theme-panel-strong border py-0">
      <CardHeader className="px-6 pt-6 sm:px-8 sm:pt-8">
        <CardTitle className="theme-text text-2xl">Guided intelligence wizard with enterprise review flow</CardTitle>
        <CardDescription className="theme-text-muted max-w-2xl text-sm leading-6">
          ProcureAI walks each reviewer from intake to report generation while preserving procurement type, evidence gaps, sign-off state, and final audit context.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 px-6 pb-6 sm:px-8 sm:pb-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {workflowSteps.map((item) => (
            <div key={item.step} className="theme-surface-muted rounded-3xl border p-5">
              <p className="text-sm font-medium tracking-[0.25em]" style={{ color: "var(--theme-accent-cyan)" }}>
                {item.step}
              </p>
              <h3 className="theme-text mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="theme-text-muted mt-3 text-sm leading-6">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="theme-surface-muted rounded-[28px] border p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="theme-text text-lg font-semibold">Procurement review timeline</p>
              <p className="theme-text-muted mt-1 text-sm">Original visual timeline for intake, review, approvals, and export.</p>
            </div>
            <div className="rounded-full border border-[color:var(--theme-border)] px-3 py-1 text-xs theme-text-soft">48-hour target</div>
          </div>

          <div className="mt-6 space-y-4">
            {[
              {
                phase: "Intake",
                detail: "RFP packet, funding memo, bid tabulation, and prior approvals are uploaded into a single review case.",
              },
              {
                phase: "AI classification",
                detail: "The system detects procurement type and applies the matching control library for small purchase, IFB, emergency, or contract award review.",
              },
              {
                phase: "Evidence gap review",
                detail: "Reviewers receive missing-document alerts, contract clause flags, and funding-source exceptions before release.",
              },
              {
                phase: "Audit-ready export",
                detail: "A final compliance report packages findings, risk score, approvals, and evidence inventory for board or auditor consumption.",
              },
            ].map((item, index) => (
              <div key={item.phase} className="relative pl-8">
                {index < 3 ? <div className="absolute left-[11px] top-7 h-[calc(100%+0.75rem)] w-px bg-[color:var(--theme-border-strong)]" /> : null}
                <div className="absolute left-0 top-1.5 flex size-6 items-center justify-center rounded-full border border-[color:var(--theme-border-strong)] bg-[color:var(--theme-panel-alt)] text-xs theme-text">
                  {index + 1}
                </div>
                <p className="theme-text font-medium">{item.phase}</p>
                <p className="theme-text-muted mt-2 text-sm leading-6">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
