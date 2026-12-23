# AnomaPay Payroll Dry-Run Studio
BNB Chain Privacy Hackathon — AnomaPay track ($10,000 pool), solo entry by Luân (Đỗ Nguyễn Thành Luân), manual QA engineer. AI assistance (Muse) disclosed.
## What it is
Employers rehearse a private payroll batch before money moves: paste CSV → QA gate validates wallets/duplicates/amounts → three explicit views: public (hash commitments + total only), employee (own receipt), auditor (selective-disclosure export).
## Honest scope
Dry-run simulation. Real AnomaPay settlement requires Heliax backend/indexer credentials; not claimed. All validation/commitment logic runs locally for real.
## Run
Open index.html, or `npm test` (8/8). Zero dependencies.
## Differentiation
Not a token guard / explainer / scanner (saturated in this track): a payroll workflow rehearsal + selective-disclosure evidence pack, QA gate-first.
