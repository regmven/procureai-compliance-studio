# ProcureAI Compliance Studio

Public, deployable MVP for an enterprise SaaS platform that uses AI to review procurement documents, RFx packets, contracts, funding documentation, FEMA compliance files, approvals, and audit evidence.

## Selected system

- **Vertical:** Procurement Compliance
- **Theme:** Monaco Navy
- **Archetype direction:** Guided Intelligence Wizard + Boardroom Dashboard
- **Primary CTA:** Start Compliance Review
- **Secondary CTA:** Request Pilot

## What this MVP demonstrates

ProcureAI Compliance Studio shows how procurement, legal, finance, and compliance teams could:

- upload procurement packets into one guided workspace
- classify review cases as RFP, IFB, Small Purchase, Emergency Procurement, or Contract Award
- detect missing evidence before release or audit
- flag high-risk clauses or unsupported documentation
- generate a compliance report for internal reviewers, leadership, or auditors

## Premium build discipline used

This MVP was built using the premium operating workflow codified in `../skills/mvp-premium-ops/SKILL.md` and aligned to the imported premium skill direction:

- premium-mvp-director
- premium-visual-system
- premium-asset-strategy
- premium-content-depth
- premium-reference-director
- premium-storytelling-system
- premium-polish-qa-gate

## Original visual assets included

This MVP includes at least 5 original code-built visual treatments:

1. hero with platform mockup
2. 4-step guided compliance wizard
3. compliance score dashboard
4. document cards with Missing / Approved / Needs Review / High Risk states
5. procurement review timeline
6. consistent enterprise icon system across documents, risk, approvals, and audit surfaces

No lorem ipsum, gray placeholders, or copied brand assets were used.

## Example use cases

- RFP packet review
- IFB support file validation
- Small Purchase compliance checks
- Emergency Procurement audit preparation
- Contract Award packet verification
- Funding Source Documentation traceability

## Stack

- Next.js 16
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Recharts
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

## Validate

```bash
npm run lint
npm run build
```

## Deploy

This repo is intended to be deployable on Vercel.
