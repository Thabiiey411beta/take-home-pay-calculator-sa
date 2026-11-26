# Take-Home Pay Calculator South Africa

Free, no-sign-up South African salary calculator: gross → take-home pay with
the SARS 2026/27 PAYE tables (tax year 1 March 2026 – 28 February 2027),
plus UIF, retirement deductions and medical scheme tax credits.

Live site (after deploy): https://take-home-pay-calculator-sa.vercel.app

## What it does (v1)

Single static page, no backend, no accounts, no framework — plain
HTML/CSS/JS so it loads fast on cheap Android phones and slow data.

- **Gross → net** — live as you type: PAYE, UIF, retirement, medical
  credits, marginal rate, effective rate, % kept, and a line-by-line
  "show your working" breakdown (annualised).
- **Net → gross (reverse)** — "I want to take home R25,000 — what gross
  must I ask for?" (solved by bisection; R25,000 take-home ≈ R29,808 gross).
- **Compare two offers** side by side, with the take-home difference in
  R/month and R/year.
- **Pay-period conversion** — hourly / daily / weekly / fortnightly /
  monthly / annual, before and after tax (40 h/week, 52 weeks, 260 days).
- **Cost-to-company view** — employer UIF (1%, max R177.12) + SDL (1%),
  shown as employer on-costs, never deducted from the employee.
- **Bonus / 13th-cheque tax** — the SARS method (tax on salary+bonus minus
  tax on salary), with a worked example.
- **DPSA public-service salary levels 1–12** (first notch, 1 April 2026,
  DPSA Circular 15 of 2026) with UIF correctly excluded for government
  employees. Levels 11–12 are all-inclusive packages — flagged as such.
- **Share / save / print, free** — shareable URL encoding the inputs,
  WhatsApp share, copy-result, and a print-friendly payslip breakdown.
- **Pre-filled common-salary table** — R10k–R100k/month, each row clickable
  to load the calculator.
- **Tax-year selector** — 2026/27 (current) and 2025/26 (for old payslips).
- **Supporting original content** — 9 guides with worked examples, FAQ
  (with FAQPage schema), About, Contact, Privacy. No copied text from
  TaxTim, PayGrade or any other calculator site.

## Rates (checked 26 November 2026 against SARS)

- 2026/27 brackets: 18% to R245,100; 26% to R383,100; 31% to R530,200;
  36% to R695,800; 39% to R887,000; 41% to R1,878,600; 45% above.
- Primary rebate R17,820; under-65 threshold R99,000/yr.
- Medical credits R376 / R376 / R254 per month.
- UIF 1%, ceiling R17,712/mo (max R177.12/mo); government employees exempt.
- Retirement deduction 27.5%, capped at R430,000/yr.
- Sources: https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/
  and https://www.sars.gov.za/types-of-tax/personal-income-tax/medical-credits/

Update the tables in `js/tax.js` (`TAX_YEARS`) when the Budget changes
them (February/March), and update the "Rates checked" date in `index.html`,
the guides, and `config.js`.

## Tests

```sh
node tests/test-tax.js        # 61 checks: worked examples, edges, UIF, MTC,
                              # retirement caps, 2025/26, reverse mode, bonus,
                              # CTC, periods, DPSA, formatting
node tests/test-app-smoke.js  # 12 checks: runs js/app.js against a stub DOM
```

Worked examples the tests pin down (2026/27, under 65, no pension/medical):

| Gross / month | PAYE | UIF | Take-home |
|---|---|---|---|
| R20,000 | R2,115.00 | R177.12 | R17,707.88 |
| R25,000 | R3,381.00 | R177.12 | R21,441.88 |
| R30,000 | R4,681.00 | R177.12 | R25,141.88 |
| R50,000 | R11,075.58 | R177.12 | R38,747.30 |

## Regenerating the content pages

Guides, FAQ, About, Contact and Privacy are generated from
`scripts/guides-content.js` (original text) by `scripts/generate-guides.js`:

```sh
node scripts/generate-guides.js
```

Edit the content file, re-run the generator, and commit the outputs.

## AdSense (not connected yet — deliberately)

- `config.js` has `ADSENSE_CLIENT_ID: ""`. Ad slots (`js/ads.js`) render
  **nothing** — no script, no request, no empty box — until a client ID
  is set. Set it only after the AdSense account is approved for this site.
- Do **not** reuse another site's publisher ID here. The AdSense account
  owner question must be settled first (see the Upskill note: the
  ca-pub-… account was denied for both musehacks007 and thabangzulu94 —
  it belongs to a different Google account).
- After approval: set `ADSENSE_CLIENT_ID` in `config.js`, optionally
  `ADSENSE_SLOT_ID`, add `ads.txt` at the site root with the
  `google.com, pub-XXXXXXXX, DIRECT, f08c47fec0942fa0` line, redeploy,
  then add the site in AdSense and request review.
- If the Vercel project name differs from `take-home-pay-calculator-sa`,
  update `SITE_URL` in `config.js`, the canonical/OG URLs, `robots.txt`
  and `sitemap.xml` to the real live URL.

## Deploy

Static site — any static host works. Intended host: Vercel, project
`take-home-pay-calculator-sa` (import the GitHub repo, no build command,
no framework preset). No environment variables are needed (AdSense is a
config value, not an env var, until the site is approved).

## Repo

https://github.com/Thabiiey411beta/take-home-pay-calculator-sa
