import { activeVerticalPreset } from "@/config/presets/active-preset";

export const siteConfig = {
  name: "ProcureAI Compliance Studio",
  description:
    "Enterprise AI workspace for reviewing procurement packets, contracts, funding documentation, FEMA compliance, approvals, and audit evidence.",
  productName: activeVerticalPreset.productName,
  defaultThemePreset: activeVerticalPreset.theme,
  defaultArchetype: activeVerticalPreset.archetype,
  primaryCta: activeVerticalPreset.primaryCta,
  secondaryCta: activeVerticalPreset.secondaryCta,
} as const;
