import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { pricingTiers } from "@/data/dashboard-data";

export function PricingSection() {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      {pricingTiers.map((tier) => (
        <Card
          key={tier.name}
          className={`py-0 ${
            tier.highlighted
              ? "theme-panel-strong border shadow-2xl"
              : "theme-panel border"
          }`}
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="theme-text">{tier.name}</CardTitle>
              {tier.highlighted ? (
                <Badge className="border-0" style={{ background: "var(--theme-active-pill)", color: "var(--theme-active-pill-text)" }}>
                  Recommended
                </Badge>
              ) : null}
            </div>
            <CardDescription className="theme-text-muted">{tier.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="theme-text text-4xl font-semibold">{tier.price}</p>
            <div className="mt-6 space-y-3">
              {tier.features.map((feature) => (
                <div key={feature} className="theme-surface-muted flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm theme-text-soft">
                  <Check className="mt-0.5 size-4 text-emerald-300" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
