import { Card, CardContent } from "@/components/ui/card";
import { highlights, industryVariants } from "@/data/dashboard-data";

export function HighlightsSection() {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      {highlights.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.title} className="theme-panel border py-0 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex size-11 items-center justify-center rounded-2xl border border-[color:var(--theme-border)] bg-white/8 ring-1 ring-[color:var(--theme-ring)]">
                <Icon className="size-5" style={{ color: "var(--theme-accent-cyan)" }} />
              </div>
              <h3 className="theme-text mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="theme-text-soft mt-3 text-sm leading-7">{item.description}</p>
            </CardContent>
          </Card>
        );
      })}

      <Card className="theme-panel-strong border py-0 lg:col-span-3">
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="theme-text-muted text-sm uppercase tracking-[0.2em]">Enterprise review lanes</p>
              <h3 className="theme-text mt-2 text-2xl font-semibold">One platform for procurement, compliance, legal, and finance teams</h3>
            </div>
            <p className="theme-text-muted max-w-2xl text-sm leading-6">
              The landing narrative stays guided and calm, while the supporting surface behaves like a boardroom dashboard with distinct reviewer roles and audit-sensitive context.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {industryVariants.map((variant) => {
              const Icon = variant.icon;
              return (
                <div key={variant.name} className="theme-surface-muted rounded-3xl border p-5">
                  <div className="flex size-10 items-center justify-center rounded-2xl border border-[color:var(--theme-border)] bg-white/8 ring-1 ring-[color:var(--theme-ring)]">
                    <Icon className="size-5" style={{ color: "var(--theme-accent-violet)" }} />
                  </div>
                  <p className="theme-text mt-4 text-lg font-semibold">{variant.name}</p>
                  <p className="theme-text-muted mt-2 text-sm leading-6">{variant.focus}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
