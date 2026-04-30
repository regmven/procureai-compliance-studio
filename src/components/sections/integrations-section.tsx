import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { integrations, testimonials } from "@/data/dashboard-data";

export function IntegrationsSection() {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="theme-panel border py-0">
        <CardHeader>
          <CardTitle className="theme-text">Evidence and workflow integrations</CardTitle>
          <CardDescription className="theme-text-muted">
            Connect document repositories, approval systems, reporting tools, and audit archives without changing the operating model.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {integrations.map((item) => (
            <div key={item.name} className="theme-surface-muted rounded-2xl border px-4 py-4">
              <p className="theme-text-muted text-sm">{item.category}</p>
              <p className="theme-text mt-2 text-lg font-semibold">{item.name}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="theme-panel-strong border py-0">
        <CardHeader>
          <CardTitle className="theme-text">Why enterprise teams would pilot this</CardTitle>
          <CardDescription className="theme-text-muted">
            Serious procurement review software needs traceability, reviewer confidence, and executive readability.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {testimonials.map((item) => (
            <div key={item.name} className="theme-surface-muted rounded-3xl border p-5">
              <p className="theme-text-soft text-sm leading-7">“{item.quote}”</p>
              <div className="mt-4">
                <p className="theme-text font-medium">{item.name}</p>
                <p className="theme-text-muted text-sm">{item.role}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
