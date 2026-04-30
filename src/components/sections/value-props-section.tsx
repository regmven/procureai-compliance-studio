import { Card, CardContent } from "@/components/ui/card";
import { featureCallouts } from "@/data/dashboard-data";

export function ValuePropsSection() {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {featureCallouts.map((item) => (
        <Card key={item.title} className="theme-panel border py-0 backdrop-blur">
          <CardContent className="p-6">
            <p className="text-sm uppercase tracking-[0.25em]" style={{ color: "var(--theme-accent-cyan)" }}>
              {item.metric}
            </p>
            <h3 className="theme-text mt-4 text-xl font-semibold">{item.title}</h3>
            <p className="theme-text-soft mt-3 text-sm leading-7">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
