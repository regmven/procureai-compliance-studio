import { activeVerticalPreset } from "@/config/presets/active-preset";

export const productConfig = {
  workspaceName: activeVerticalPreset.productName,
  workspacePlan: "Enterprise pilot",
  environment: "Audit-ready sandbox",
  release: "v1 procurement compliance MVP",
  summary: activeVerticalPreset.summary,
  appFocus: activeVerticalPreset.appFocus,
  tags: activeVerticalPreset.tags,
  archetype: activeVerticalPreset.archetype,
} as const;
