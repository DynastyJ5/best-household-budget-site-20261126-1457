# DompetKeluarga — Anggaran Rumah Tangga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/DynastyJ5/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/DynastyJ5/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Entered in the [make.fun "Make the best household budget site" bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).

A working household budget site for a fictional Indonesian family
(Keluarga Hartono, Jakarta): income and spending, budgets per category,
savings goals, and a monthly report — all as fast static files with no
network requests, on desktop and on a phone.

## What it is

- **Beranda** — month summary (income, spending, what's left, total budget),
  spending per category as a bar chart, latest transactions, a quick-add form,
  and the five budgets closest to their limit.
- **Transaksi** — the full transaction list for the month, filterable by kind
  and category, searchable by note; add a transaction or delete one, and the
  dashboard, budgets, goals, and report all update. Everything persists in
  localStorage.
- **Anggaran** — one card per spending category with a progress bar, a status
  pill (Aman / Hampir habis / Lewat anggaran), and an editable monthly budget.
- **Tujuan** — four savings goals (emergency fund, family holiday, house down
  payment, child's education) with progress and a form to add to each.
- **Laporan** — monthly totals, savings rate, a 6-month income-vs-spending
  trend chart, a spending-share donut, per-category table with budget
  comparison, and the five biggest expenses.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with
`vendor/makefun-frontend.ts` from the kit, unchanged.

## Data

All figures are example data for November 2026, held in `app/data.js` and
in the browser's localStorage once you edit anything. Nothing is sent
anywhere.
