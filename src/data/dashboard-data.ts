import {
  ClipboardCheck,
  FileCheck2,
  FileSearch,
  FolderKanban,
  Landmark,
  ShieldAlert,
} from "lucide-react";

import type {
  ActivityItem,
  BillingItem,
  FeatureCallout,
  HighlightCard,
  IndustryVariant,
  IntegrationItem,
  KpiStat,
  OnboardingTask,
  OpportunityItem,
  PipelineStage,
  PricingTier,
  StatusItem,
  TeamMember,
  Testimonial,
  TrendPoint,
  WorkflowStep,
} from "@/types/dashboard";

export const heroBadges = [
  "FEMA-ready evidence mapping",
  "RFx + contract review AI",
  "Boardroom-grade audit reporting",
];

export const kpis: KpiStat[] = [
  { label: "Packets reviewed this week", value: "186", delta: "+22%", tone: "emerald" },
  { label: "Missing evidence detected", value: "47", delta: "-31%", tone: "cyan" },
  { label: "High-risk clauses escalated", value: "12", delta: "Same day", tone: "violet" },
  { label: "Compliance score", value: "91/100", delta: "+9 pts", tone: "amber" },
];

export const highlights: HighlightCard[] = [
  {
    title: "Review procurement packets with traceable AI guidance",
    description:
      "Map RFP, IFB, small purchase, emergency procurement, and contract award files into one guided workflow with rationale preserved step by step.",
    icon: FileSearch,
  },
  {
    title: "Catch missing funding and approval evidence before audit",
    description:
      "Surface absent FEMA documentation, approval memos, contract exhibits, and funding-source support before reviewers export the final report.",
    icon: ShieldAlert,
  },
  {
    title: "Give legal, finance, and compliance one operating view",
    description:
      "Turn fragmented email review into a shared command center with document states, risk scoring, approval routing, and decision-ready summaries.",
    icon: Landmark,
  },
];

export const featureCallouts: FeatureCallout[] = [
  {
    title: "Guided 4-step compliance wizard",
    description: "Upload source files, classify procurement type, detect missing evidence, and generate an audit-ready report from one enterprise workflow.",
    metric: "4 steps",
  },
  {
    title: "Document-state intelligence",
    description: "Track Missing, Approved, Needs Review, and High Risk across contracts, award memos, approvals, and funding packets.",
    metric: "4 statuses",
  },
  {
    title: "Board-level readiness dashboard",
    description: "Present compliance score, unresolved evidence gaps, cycle time, and escalation flags in a format leadership can read fast.",
    metric: "91/100",
  },
];

export const workflowSteps: WorkflowStep[] = [
  {
    step: "01",
    title: "Upload documents",
    description: "Bring in RFPs, IFBs, funding source documentation, contracts, approvals, FEMA files, and supporting evidence into one review case.",
  },
  {
    step: "02",
    title: "Classify procurement type",
    description: "Tag the packet as RFP, IFB, Small Purchase, Emergency Procurement, or Contract Award so the AI applies the right control set.",
  },
  {
    step: "03",
    title: "Detect missing evidence",
    description: "Scan for absent approvals, missing funding support, unsigned exhibits, and risk clauses that should be escalated before award.",
  },
  {
    step: "04",
    title: "Generate compliance report",
    description: "Produce a reviewer-ready summary with findings, risk score, unresolved gaps, and an audit evidence trail for finance and legal teams.",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "ProcureAI turned our RFx packet review from scattered email threads into a controlled workflow with explainable evidence gaps and cleaner audit preparation.",
    name: "Elena Morales",
    role: "Procurement Director, regional infrastructure authority",
  },
  {
    quote:
      "Our finance and legal reviewers finally saw the same contract packet, the same missing approvals, and the same score before release. That changed the speed of sign-off.",
    name: "Marcus Howell",
    role: "Compliance lead, public funding program office",
  },
];

export const pricingTiers: PricingTier[] = [
  {
    name: "Pilot Review",
    price: "Custom",
    description: "For teams validating AI-assisted procurement review on a live packet set.",
    features: ["Single department pilot", "RFx + contract review workflow", "Compliance report export"],
  },
  {
    name: "Compliance Studio",
    price: "Request Pilot",
    description: "Full enterprise-ready workspace for procurement, legal, finance, and audit collaboration.",
    features: ["4-step guided review wizard", "Evidence gap detection", "Compliance score dashboard", "Approval and audit trail views"],
    highlighted: true,
  },
  {
    name: "Program Rollout",
    price: "Enterprise",
    description: "For multi-entity procurement programs, funding controls, and formal audit operations.",
    features: ["Multi-team reviewer roles", "Funding source control sets", "Executive reporting", "Implementation support"],
  },
];

export const integrations: IntegrationItem[] = [
  { name: "SharePoint", category: "Document source" },
  { name: "Box", category: "Evidence repository" },
  { name: "DocuSign", category: "Approvals" },
  { name: "Power BI", category: "Executive reporting" },
  { name: "ERP / AP feed", category: "Finance traceability" },
  { name: "Case archive", category: "Audit retention" },
];

export const trendData: TrendPoint[] = [
  { month: "Jan", revenue: 72, efficiency: 63 },
  { month: "Feb", revenue: 76, efficiency: 67 },
  { month: "Mar", revenue: 81, efficiency: 71 },
  { month: "Apr", revenue: 84, efficiency: 76 },
  { month: "May", revenue: 88, efficiency: 79 },
  { month: "Jun", revenue: 91, efficiency: 83 },
  { month: "Jul", revenue: 94, efficiency: 86 },
  { month: "Aug", revenue: 96, efficiency: 89 },
];

export const pipeline: PipelineStage[] = [
  { name: "Upload intake", value: 126, width: "92%", colors: "from-cyan-400 to-sky-500" },
  { name: "Classification", value: 109, width: "78%", colors: "from-violet-400 to-fuchsia-500" },
  { name: "Evidence gaps", value: 53, width: "48%", colors: "from-amber-400 to-orange-500" },
  { name: "Report ready", value: 34, width: "30%", colors: "from-emerald-400 to-teal-500" },
];

export const activity: ActivityItem[] = [
  { title: "Emergency procurement packet flagged for missing FEMA memo", source: "Case EP-204", time: "8 min ago", status: "High risk" },
  { title: "Contract award exhibits approved by finance reviewer", source: "Award CA-118", time: "24 min ago", status: "Approved" },
  { title: "Small purchase file missing funding source documentation", source: "SP-447", time: "51 min ago", status: "Needs review" },
  { title: "RFP compliance report exported for audit archive", source: "RFP-32A", time: "1h ago", status: "Delivered" },
];

export const opportunities: OpportunityItem[] = [
  { name: "RFP-32A / Broadband Upgrade", stage: "Report ready", owner: "Procurement", arr: "91/100" },
  { name: "EP-204 / Emergency Fleet Repair", stage: "Evidence gaps", owner: "Compliance", arr: "74/100" },
  { name: "IFB-89 / Facilities Maintenance", stage: "Classification", owner: "Legal", arr: "88/100" },
  { name: "CA-118 / Contract Award Packet", stage: "Approved", owner: "Finance", arr: "96/100" },
];

export const statuses: StatusItem[] = [
  { label: "Control library", value: "FEMA + funding active" },
  { label: "Review queue", value: "18 open packets" },
  { label: "Approvals awaiting sign-off", value: "6 items" },
  { label: "Audit escalation", value: "2 high risk" },
];

export const onboardingTasks: OnboardingTask[] = [
  { title: "Map procurement types to control sets", owner: "Compliance", eta: "Today", status: "Ready" },
  { title: "Invite legal and finance approvers", owner: "Admin", eta: "1 day", status: "In progress" },
  { title: "Connect evidence archive folder", owner: "Records", eta: "2 days", status: "Ready" },
  { title: "Finalize emergency procurement rules", owner: "Policy", eta: "Blocked", status: "Blocked" },
];

export const teamMembers: TeamMember[] = [
  { name: "Alina Pierce", role: "Procurement lead", access: "Packet review + release" },
  { name: "Jordan Kim", role: "Legal reviewer", access: "Clauses + approvals" },
  { name: "Vanessa Ortiz", role: "Finance approver", access: "Funding + award evidence" },
];

export const billingItems: BillingItem[] = [
  { plan: "Compliance Studio Pilot", renewal: "June 18", amount: "Custom", status: "Active" },
  { plan: "Additional packet review volume", renewal: "Current cycle", amount: "Usage-based", status: "Monitoring" },
];

export const industryVariants: IndustryVariant[] = [
  {
    name: "Procurement",
    focus: "RFx controls, packet completeness, approval routing",
    icon: FolderKanban,
  },
  {
    name: "Compliance",
    focus: "evidence gaps, policy mapping, audit readiness",
    icon: ClipboardCheck,
  },
  {
    name: "Legal + Finance",
    focus: "contract clauses, funding support, release confidence",
    icon: FileCheck2,
  },
];
