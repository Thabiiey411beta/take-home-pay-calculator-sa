/**
 * Original guide content for Take-Home Pay Calculator SA.
 * All text is written for this site — nothing copied from TaxTim, PayGrade
 * or any other calculator site. Figures are the SARS 2026/27 rates
 * (see js/tax.js) and the DPSA Circular 15 of 2026 levels.
 *
 * Content model: each page has a slug, title, meta description, h1 and
 * sections of HTML. scripts/generate-guides.js wraps them in the site shell.
 */
var PAGES = [
  {
    slug: "guides/how-paye-is-calculated",
    title: "How PAYE Is Calculated in South Africa (2026/27) | Take-Home Pay Calculator SA",
    description: "PAYE in five steps: annualise your salary, subtract retirement contributions, apply the SARS tax brackets, subtract the rebate and medical credits, divide by 12. Worked example on R25,000 a month.",
    h1: "How PAYE is calculated",
    intro: "PAYE — Pay As You Earn — is the income tax your employer deducts from your salary every month and pays to SARS on your behalf. It is not a separate tax. It is your normal income tax, collected monthly so you do not owe one big amount at the end of the year. The calculation has five steps.",
    sections: [
      { h2: "Step 1: Annualise your salary", html: "<p>Your employer starts by turning your monthly salary into an annual figure. If you earn R25,000 a month, that is R300,000 a year. SARS taxes annual income, so everything below works on the yearly number and is divided by 12 at the end.</p>" },
      { h2: "Step 2: Subtract your retirement contributions", html: "<p>Money you put into a pension, provident or retirement annuity fund comes off your taxable income before tax is calculated — up to 27.5% of your salary, capped at R430,000 a year (2026/27). If you contribute nothing, this step is zero and your taxable income is your full salary.</p>" },
      { h2: "Step 3: Apply the tax brackets", html: "<p>South Africa has seven tax brackets. Only the part of your income inside each bracket is taxed at that bracket's rate — the whole salary is never taxed at the top rate. For 2026/27 the brackets are: 18% up to R245,100; 26% to R383,100; 31% to R530,200; 36% to R695,800; 39% to R887,000; 41% to R1,878,600; and 45% above that.</p><div class=\"example\"><p><strong>Worked example — R25,000 a month (R300,000 a year), no pension:</strong></p><p>First R245,100 at 18% = R44,118. Remaining R54,900 at 26% = R14,274. Total tax before rebates: R58,392 a year.</p></div>" },
      { h2: "Step 4: Subtract the rebate and medical credits", html: "<p>Every taxpayer under 65 gets a primary rebate of R17,820 a year (2026/27), which comes straight off the tax. If you belong to a medical aid, you also get a fixed monthly tax credit: R376 for yourself, R376 for your first dependant, and R254 for each additional dependant. These credits reduce the tax you pay — they are not deductions from your income.</p><div class=\"example\"><p><strong>Continuing the example:</strong> R58,392 − R17,820 rebate = R40,572 tax for the year. No medical aid, so no credits to subtract.</p></div>" },
      { h2: "Step 5: Divide by 12", html: "<p>R40,572 ÷ 12 = R3,381 a month. That is the PAYE on your payslip. UIF (1% of salary, capped at R177.12 a month) is deducted separately, so the take-home pay is R25,000 − R3,381 − R177.12 = <strong>R21,441.88</strong>.</p><p>One honest caveat: your employer's payroll does not use exactly this method. It uses SARS's monthly tax tables, which spread the brackets across the months slightly differently. The difference is a few rand — R3,386 instead of R3,381 at R25,000 a month. That is normal, and it is why this site is an estimate. See <a href=\"why-is-my-payslip-different.html\">why is my payslip different?</a></p>" },
    ],
  },
  {
    slug: "guides/marginal-vs-effective-tax-rate",
    title: "Marginal vs Effective Tax Rate — What's the Difference? | Take-Home Pay Calculator SA",
    description: "Your marginal rate is the tax on your next rand. Your effective rate is the tax on your whole salary. They are different numbers — here is why, with a worked example.",
    h1: "Marginal vs effective tax rate",
    intro: "If someone asks \"what tax rate do you pay?\" there are two honest answers, and they are different numbers. Confusing them is how people end up believing a raise will make them poorer. It will not.",
    sections: [
      { h2: "Marginal rate: the tax on your next rand", html: "<p>Your marginal rate is the rate in the bracket your <em>last</em> rand of income falls into. Earn R25,000 a month (R300,000 a year) and your marginal rate is 26%, because R300,000 sits in the 26% bracket (R245,101–R383,100). Earn one more rand and that rand is taxed at 26%.</p>" },
      { h2: "Effective rate: the tax on your whole salary", html: "<p>Your effective rate is the total tax you pay, divided by your total income. It is always lower than your marginal rate, because the first R245,100 of your income is taxed at only 18%, and the R17,820 rebate comes off on top of that.</p><div class=\"example\"><p><strong>R25,000 a month, 2026/27:</strong> PAYE is R3,381 a month, or R40,572 a year. R40,572 ÷ R300,000 = 13.5% effective rate — even though the marginal rate is 26%.</p><p><strong>R50,000 a month, 2026/27:</strong> PAYE is R11,075.58 a month, or R132,907 a year. R132,907 ÷ R600,000 = 22.2% effective rate — even though the marginal rate is 36%.</p></div>" },
      { h2: "Which one matters?", html: "<p>Both, for different questions. Use your <strong>marginal rate</strong> when you are deciding about extra income: overtime, a second job, a bonus, or a raise. That extra money is taxed at the marginal rate. Use your <strong>effective rate</strong> when you want to know, overall, what share of your salary goes to tax.</p><p>And remember: a higher marginal rate never means your whole salary is taxed at that rate. The 18% bracket still applies to your first R245,100, whatever you earn.</p>" },
    ],
  },
  {
    slug: "guides/why-a-raise-never-reduces-take-home",
    title: "Why a Raise Never Reduces Your Take-Home Pay | Take-Home Pay Calculator SA",
    description: "Tax brackets only tax the part of your income above each line. A raise can push you into a higher bracket — and you still take home more. The numbers prove it.",
    h1: "Why a raise never reduces your take-home pay",
    intro: "This is the most common tax myth in South Africa: \"Don't take the raise, you'll move into a higher tax bracket and end up with less.\" It is wrong, and the reason is in how brackets work.",
    sections: [
      { h2: "Brackets only tax the part above the line", html: "<p>When your salary crosses into a higher bracket, only the income <em>above</em> the bracket line is taxed at the higher rate. Everything below the line keeps being taxed at the lower rates. Your whole salary is never re-taxed at the top rate.</p>" },
      { h2: "The numbers", html: "<div class=\"example\"><p><strong>Earning R20,000 a month (R240,000 a year):</strong> PAYE R2,115, UIF R177.12, take-home <strong>R17,707.88</strong>.</p><p><strong>Raise to R21,000 a month (R252,000 a year):</strong> the extra R12,000 a year crosses the R245,100 line, so R6,900 of it is taxed at 26% instead of 18%. PAYE rises to R2,341 a month. Take-home: <strong>R18,481.88</strong> — R774 more, not less.</p></div><p>That pattern holds at every bracket boundary. A raise always increases your take-home pay, because at most 45% of the extra money goes to tax — and at most of the boundaries it is 26% or 31%. You keep at least 55 cents of every extra rand, and usually 69–74 cents.</p>" },
      { h2: "Where the myth comes from", html: "<p>Two real things get confused with it. First, a raise can push you over a threshold for something else — a subsidy, a benefit, a means-tested grant — and losing that benefit can leave you worse off. That is a benefits cliff, not a tax problem. Second, some employers adjust a bonus or 13th cheque in the same month as a raise, and the bonus tax method (see <a href=\"bonus-tax.html\">how bonus tax works</a>) makes that month's payslip look heavily taxed. Your take-home for the year still goes up.</p><p>So take the raise. Then use the <a href=\"../index.html\">calculator</a> to see exactly what it is worth after tax.</p>" },
    ],
  },
  {
    slug: "guides/uif-ceiling-explained",
    title: "The UIF Ceiling Explained (R177.12 a Month) | Take-Home Pay Calculator SA",
    description: "UIF is 1% of your salary — but only up to R17,712 a month. Above that you pay a flat R177.12. Who pays, who doesn't, and what UIF covers.",
    h1: "The UIF ceiling, explained",
    intro: "UIF — the Unemployment Insurance Fund — is the 1% that comes off your payslip every month. It is the simplest deduction on your payslip, and the one with the hardest cap.",
    sections: [
      { h2: "1% of your salary, up to a ceiling", html: "<p>You pay 1% of your remuneration to UIF, and your employer pays another 1% on top. But the 1% is only charged on the first R17,712 of your monthly salary. Earn more than that and your UIF stays at <strong>R177.12 a month</strong> — it never goes higher, no matter how much you earn.</p><div class=\"example\"><p><strong>R10,000 a month:</strong> UIF = R100.00</p><p><strong>R17,712 a month:</strong> UIF = R177.12</p><p><strong>R25,000 a month:</strong> UIF = R177.12 (1% would be R250, but the ceiling caps it)</p><p><strong>R100,000 a month:</strong> UIF = R177.12</p></div>" },
      { h2: "Who does not pay UIF", html: "<p>National and provincial government employees do not contribute to UIF — the state is effectively its own insurer for its staff. That is why the calculator has a government-employee option, and why the <a href=\"dpsa-salary-levels.html\">DPSA salary levels</a> show no UIF deduction. Municipal employees, by contrast, do pay UIF.</p><p>People who work less than 24 hours a month for an employer are also excluded, and UIF does not apply to income that is not remuneration — for example, a once-off payment that SARS does not treat as remuneration.</p>" },
      { h2: "What UIF covers", html: "<p>UIF pays out if you lose your job, go on maternity leave, take adoption leave, or cannot work because of illness — and it pays a dependant's benefit if a contributor dies. The payout is a percentage of your salary, up to the same R17,712 ceiling, for a limited number of months based on how long you contributed. Claiming is done through the Department of Employment and Labour (uFiling online, or a labour centre). The ceiling has not moved in years, which is why it feels small next to today's salaries — it is set by regulation, not by the annual Budget.</p>" },
    ],
  },
  {
    slug: "guides/medical-aid-tax-credits",
    title: "Medical Aid Tax Credits (MTC) 2026/27 — R376 a Month | Take-Home Pay Calculator SA",
    description: "SARS gives you a fixed monthly tax credit for belonging to a medical aid: R376 for you, R376 for your first dependant, R254 for each additional dependant. How it works and how much it is worth.",
    h1: "Medical aid tax credits",
    intro: "If you pay for a medical aid, SARS gives you money back — not as a refund at year end, but as a credit that reduces the PAYE your employer deducts every month. It is called the Medical Scheme Fees Tax Credit (MTC).",
    sections: [
      { h2: "How much is it? (2026/27)", html: "<p>The credit is a fixed rand amount per person on the scheme, per month:</p><ul><li><strong>R376</strong> for you (the main member)</li><li><strong>R376</strong> for your first dependant</li><li><strong>R254</strong> for each additional dependant</li></ul><p>So a family of four on one medical aid gets R376 + R376 + R254 + R254 = <strong>R1,260 a month</strong> off their tax bill — R15,120 a year. For 2025/26 the amounts were R364, R364 and R246.</p>" },
      { h2: "It is a credit, not a deduction", html: "<p>This matters. A <em>deduction</em> lowers your taxable income, so its value depends on your tax bracket. A <em>credit</em> lowers the tax itself, rand for rand. R376 of credit means R376 less PAYE, whatever you earn — as long as you owe at least that much tax. If your tax bill is smaller than your credits, the extra credit is simply lost; SARS does not pay it out as a refund.</p><div class=\"example\"><p><strong>R25,000 a month, 2 people on medical aid:</strong> PAYE without medical aid is R3,381. With the R752 monthly credit (R376 × 2), PAYE drops to R2,629 — and take-home rises from R21,441.88 to R22,193.88.</p></div>" },
      { h2: "How do I get it?", html: "<p>Usually you do nothing. If your medical aid contribution comes off your payroll, your employer applies the credit automatically — you should see it reflected in a lower PAYE figure on your payslip. If you pay your medical aid yourself (not through payroll), you claim the credit when you file your tax return, and SARS includes it in your assessment.</p><p>One thing the MTC does not do: it does not refund your medical aid contributions. It is a fixed credit, and it is almost always smaller than the contribution itself. There is a separate, additional credit for out-of-pocket medical expenses in some cases (25% of qualifying expenses above 7.5% of taxable income for under-65s), but that is claimed at filing time, not on your monthly payslip — so this calculator does not include it.</p>" },
    ],
  },
  {
    slug: "guides/retirement-fund-tax-deduction",
    title: "Retirement Fund Tax Deduction — 27.5% Up to R430,000 | Take-Home Pay Calculator SA",
    description: "Contributions to a pension, provident or retirement annuity fund are tax-deductible up to 27.5% of your salary, capped at R430,000 a year. How it lowers your PAYE — with numbers.",
    h1: "Retirement fund tax deduction",
    intro: "Of all the legal ways to pay less tax in South Africa, contributing to a retirement fund is the biggest one available to an ordinary salary earner. The money comes off your taxable income before SARS works out your tax — so you pay less PAYE every month.",
    sections: [
      { h2: "The limits (2026/27)", html: "<p>You may deduct contributions to a pension fund, provident fund or retirement annuity (RA) up to <strong>27.5% of the greater of your remuneration or taxable income</strong>, capped at <strong>R430,000 a year</strong>. Contribute more than that and the excess is not lost — it carries forward to future tax years, and it counts against the tax-free portion when you eventually retire or withdraw. For 2025/26 the cap was R350,000.</p><p>Most employer pension funds take 7.5% from you and 7.5%–13% from the employer. The employer's contribution is also part of your taxable picture, but the 27.5% limit applies to the total of your contributions plus the employer's contributions that count as a fringe benefit. This calculator keeps it simple: enter your own contribution as a percentage of gross, and it applies the 27.5% / R430,000 limits.</p>" },
      { h2: "What it is worth", html: "<div class=\"example\"><p><strong>R30,000 a month, no pension:</strong> PAYE R4,681, take-home R25,141.88.</p><p><strong>Same salary, 7.5% pension (R2,250 a month):</strong> taxable income drops by R27,000 a year, PAYE falls to R4,096, take-home is R25,726.88 — and R2,250 a month is going into your retirement fund. Your bank balance is R585 higher <em>and</em> you are saving R2,250.</p></div><p>That is the deal: the tax saving partly pays for the contribution. The higher your marginal rate, the bigger the saving — at a 26% marginal rate, every R100 you contribute costs you about R74 of take-home pay.</p>" },
      { h2: "The catch", html: "<p>Retirement money is locked away. You generally cannot touch a pension or RA until age 55, and when you do retire, only the first R550,000 of the lump sum is tax-free (the rest is taxed on a sliding scale). So do not put money into a retirement fund that you will need before 55. The tax break is real, but it is a trade: less tax now, less access until retirement.</p>" },
    ],
  },
  {
    slug: "guides/bonus-tax",
    title: "How Bonus Tax Works in South Africa (13th Cheque) | Take-Home Pay Calculator SA",
    description: "SARS taxes a bonus by taxing your salary plus the bonus, then subtracting the tax on your salary alone. That is why a bonus feels heavily taxed — with a worked example.",
    h1: "How bonus tax works",
    intro: "Every December the same complaint appears: \"My 13th cheque was taxed at 40%!\" It was not taxed at 40%. But it can feel like it, because of the method SARS prescribes for taxing once-off payments.",
    sections: [
      { h2: "The SARS method", html: "<p>When your employer pays you a bonus, it must work out the tax like this:</p><ol><li>Work out the annual tax on your <strong>salary plus the bonus</strong>.</li><li>Work out the annual tax on your <strong>salary alone</strong>.</li><li>The difference is the tax on the bonus.</li></ol><p>Because the bonus is added on top of your full annual salary, it lands in your highest tax bracket — your marginal rate, or higher. A bonus does not get the benefit of the 18% bracket or the rebate, because your salary has already used those up.</p>" },
      { h2: "Worked example", html: "<div class=\"example\"><p><strong>Salary R30,000 a month (R360,000 a year), bonus R30,000:</strong></p><p>Tax on salary alone: R56,172 a year. Tax on salary + bonus (R390,000): R64,317 a year. Difference: <strong>R8,145</strong> tax on the bonus — 27.2% of the bonus. UIF on the bonus: R0, because the salary already hits the UIF ceiling. Net bonus in your bank: <strong>R21,855</strong>.</p></div><p>Notice the bonus was taxed at 27.2%, not 40%. The feeling of a 40% tax usually comes from the month the bonus is paid: your payslip shows a much bigger PAYE number that month, because it includes the normal monthly PAYE <em>plus</em> the R8,145 bonus tax. Add them together and the deduction looks enormous — but the bonus itself was taxed at your marginal rate.</p>" },
      { h2: "Is the bonus tax final?", html: "<p>No. PAYE on a bonus is an estimate, like all PAYE. When you file your tax return, SARS works out your tax on your total income for the year. If your employer over-deducted, you get a refund; if it under-deducted, you owe the difference. A bonus does not create extra tax by itself — it creates extra income, and the tax follows the income. If your bonus month looks wrong, use the <a href=\"../index.html#bonus\">bonus calculator</a> above and compare it with your payslip.</p>" },
    ],
  },
  {
    slug: "guides/why-is-my-payslip-different",
    title: "Why Is My Payslip Different From This Calculator? | Take-Home Pay Calculator SA",
    description: "A few rand difference is normal: SARS monthly tax tables vs statutory rates. Bigger differences usually mean a bonus month, medical aid, pension, or a deduction you forgot. The full checklist.",
    h1: "Why is my payslip different?",
    intro: "You ran the numbers, and your payslip says something slightly — or very — different. Before assuming one of them is wrong, run through this list. Most differences have a boring explanation.",
    sections: [
      { h2: "A few rand: SARS tables vs statutory rates", html: "<p>This calculator uses the statutory method: annualise your salary, apply the brackets, subtract the rebate, divide by 12. Your employer's payroll uses SARS's monthly tax tables, which spread the same annual brackets across the months in a slightly different way. The result is usually a few rand apart. At R25,000 a month, the statutory method gives PAYE of R3,381; the SARS tables give about R3,386. Both are correct — they reconcile at year end when you file your return.</p>" },
      { h2: "Bigger differences: check these first", html: "<ul><li><strong>Retirement contributions.</strong> If your employer deducts a pension or provident fund contribution, your taxable income is lower and so is your PAYE. Enter your contribution percentage in the calculator.</li><li><strong>Medical aid.</strong> If your contribution comes off payroll, your employer applies the medical tax credits (R376/R376/R254 a month) and your PAYE drops. Enter the number of people on your medical aid.</li><li><strong>Bonus or 13th cheque month.</strong> In the month a bonus is paid, PAYE jumps — see <a href=\"bonus-tax.html\">how bonus tax works</a>. Compare a normal month, not the bonus month.</li><li><strong>Other deductions.</strong> Garnishee orders, staff loans, union fees, and voluntary deductions (extra tax, savings) come off after tax and are not PAYE. They lower your take-home without changing your tax.</li><li><strong>Non-salary income on the payslip.</strong> Travel allowances, overtime, and commission are taxed in the month they are paid and push that month's PAYE up.</li><li><strong>Tax year.</strong> If you are checking an old payslip, make sure the calculator is set to that tax year — the 2025/26 brackets and rebate are lower than 2026/27.</li><li><strong>You are 65 or older.</strong> This calculator uses the under-65 rebate (R17,820). Taxpayers 65+ get a bigger rebate (R27,585 in 2026/27) and pay less tax. A 65+ option is coming.</li></ul>" },
      { h2: "When to worry", html: "<p>If the difference is large and none of the above explains it, ask your payroll department for a tax breakdown — they can show you the taxable income and the table they used. If the difference is more than a few hundred rand a month and persists across normal months, it is worth a query. And if your employer is deducting tax but you suspect it is not being paid to SARS, you can check your tax status on SARS eFiling.</p>" },
    ],
  },
  {
    slug: "guides/dpsa-salary-levels",
    title: "DPSA Salary Levels Explained (2026/27) — Levels 1–16 | Take-Home Pay Calculator SA",
    description: "Public service jobs are graded on salary levels 1 to 16. What each level means, what it pays from 1 April 2026, and what it is worth after tax.",
    h1: "DPSA salary levels, explained",
    intro: "Every government job advert lists a salary level — Level 5, Level 9, Level 13 — but the advert never explains what the number means. It is a single scale that runs from Level 1 (general workers) to Level 16 (directors-general), set by the Department of Public Service and Administration (DPSA). Once you know how to read it, it tells you a lot about a post before you even open the advert.",
    sections: [
      { h2: "What the levels mean", html: "<p>Levels 1–10 are the general public service: cleaners and drivers at the bottom, clerks and technicians in the middle, assistant directors at the top. Levels 11–12 are Middle Management Service (deputy directors), paid as all-inclusive packages — a single amount that covers salary, pension and benefits together. Levels 13–16 are Senior Management Service (directors, chief directors, deputy directors-general and directors-general), also paid as packages, set separately from the main scale.</p><p>Most posts start at the first notch of their level, and the advert states that figure. You move up notches with years of service, and you move up levels by applying for a higher-graded post.</p>" },
      { h2: "What each level pays (first notch, from 1 April 2026)", html: "<p>These figures are the first notch of each level after the 4% cost-of-living adjustment of 1 April 2026 (DPSA Circular 15 of 2026). Take-home is calculated with no UIF — government employees do not pay it — and no pension or medical aid deducted, so your real take-home will be lower once those come off.</p><div class=\"example\"><p><strong>Level 5 — Administration clerk:</strong> R237,453 a year (R19,787.75 a month). PAYE R2,076.80, take-home <strong>R17,710.95</strong> a month before pension and medical aid.</p><p><strong>Level 7 — Senior administration clerk:</strong> R338,106 a year. Take-home about R23,969 a month before pension and medical aid.</p><p><strong>Level 9 — Assistant Director:</strong> R487,197 a year. Take-home about R32,700 a month before pension and medical aid.</p></div><p>See the full table with every level on the <a href=\"../index.html#dpsa\">calculator page</a> — tap any row to load that salary into the calculator.</p>" },
      { h2: "What the advert figure does not include", html: "<p>The advertised salary is the basic salary (or the package, for levels 11 and up). On top of that, public servants typically get a 13th cheque, a housing allowance, and an employer pension contribution of 13% of basic salary. The 13th cheque is taxed like a bonus (see <a href=\"bonus-tax.html\">how bonus tax works</a>). And because the salary is quoted per year, always check whether the figure in the advert is the first notch or a range — some adverts quote the whole level range, and your starting pay is the bottom of it.</p>" },
    ],
  },
];

var STATIC_PAGES = [
  {
    slug: "faq",
    title: "Frequently Asked Questions | Take-Home Pay Calculator SA",
    description: "Answers to the most common questions about take-home pay, PAYE, UIF, medical credits, retirement deductions and bonus tax in South Africa.",
    h1: "Frequently asked questions",
    intro: "",
    isFaq: true,
    faqs: [
      { q: "How accurate is this calculator?", a: "It uses the SARS statutory rates for 2026/27 (and 2025/26 for old payslips) and matches the published worked examples exactly — R25,000 a month gives PAYE of R3,381 and take-home of R21,441.88. Your employer's payroll uses SARS's monthly tax tables, which can differ by a few rand. Treat every result as an estimate, not tax advice." },
      { q: "Do I need to sign up or pay?", a: "No. The calculator is free, with no account, no email address and no sign-up. The calculation happens in your browser — your salary never leaves your device." },
      { q: "What is the difference between gross and net pay?", a: "Gross pay is your salary before anything is taken off. Net pay — take-home pay — is what lands in your bank after PAYE (income tax) and UIF are deducted. Retirement fund contributions also come out of your gross pay, but they lower your taxable income first, so they reduce your PAYE." },
      { q: "Why is my take-home pay less than the calculator says?", a: "The usual reasons: a pension or provident fund contribution, medical aid (which lowers PAYE but the contribution itself comes off your pay), a bonus in that month, a garnishee order, or a voluntary deduction. A difference of a few rand is normal — SARS's monthly tables differ slightly from the statutory calculation. See the full checklist in our guide to why your payslip is different." },
      { q: "How much tax do I pay on R20,000 a month?", a: "In 2026/27, with no pension and no medical aid: PAYE R2,115, UIF R177.12, take-home R17,707.88 a month. On R30,000: PAYE R4,681, take-home R25,141.88. On R50,000: PAYE R11,075.58, take-home R38,747.30." },
      { q: "Does a raise ever reduce my take-home pay?", a: "No. Tax brackets only tax the income above each bracket line, so a raise always increases your take-home pay. You keep at least 55 cents of every extra rand, and usually 69–74 cents." },
      { q: "Do government employees pay UIF?", a: "No. National and provincial government employees do not contribute to UIF. Municipal employees do. The calculator has a government-employee option that removes the UIF deduction." },
      { q: "How is a bonus taxed?", a: "SARS taxes a bonus by working out the tax on your salary plus the bonus, then subtracting the tax on your salary alone. The difference is the tax on the bonus — which is why it is taxed at your marginal rate. On a R30,000 salary with a R30,000 bonus, the tax on the bonus is R8,145 and you keep R21,855." },
      { q: "What is the medical aid tax credit?", a: "SARS gives you a fixed monthly credit for belonging to a medical aid: R376 for you, R376 for your first dependant, R254 for each additional dependant (2026/27). It reduces your PAYE rand for rand. If your contribution comes off payroll, your employer applies it automatically." },
      { q: "When do the tax tables change?", a: "Every year, in the Budget Speech (February). The new tables apply from 1 March. This site is updated when SARS publishes the new rates — the current tables are 2026/27, checked on 26 November 2026." },
    ],
  },
  {
    slug: "about",
    title: "About | Take-Home Pay Calculator SA",
    description: "A free, no-sign-up South African take-home pay calculator using the SARS 2026/27 tables. Why it exists and how it stays accurate.",
    h1: "About this calculator",
    intro: "",
    sections: [
      { h2: "Why it exists", html: "<p>Every month, millions of South Africans look at their payslip and wonder where the money went. The existing salary calculators either push you into a paid tax-filing service, hide the full breakdown behind an email wall, or run on last year's tables. This site does one thing: it shows you, line by line, how your gross salary becomes your take-home pay — free, with no account and no sign-up.</p>" },
      { h2: "How it stays accurate", html: "<p>The calculator encodes the SARS rates of tax for individuals, the primary rebate, the medical scheme fees tax credits, the UIF ceiling and the retirement deduction limits for the 2026/27 tax year (1 March 2026 – 28 February 2027), plus the 2025/26 tables for checking old payslips. The rates are checked against the SARS website — the current tables were checked on 26 November 2026 — and the maths is unit-tested against the published worked examples (R20,000, R25,000 and R30,000 a month). When the Budget changes the tables, this site is updated.</p><p>Sources: <a href=\"https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/\">SARS — Rates of Tax for Individuals</a> and <a href=\"https://www.sars.gov.za/types-of-tax/personal-income-tax/medical-credits/\">SARS — Medical Credits</a>. DPSA salary levels are from DPSA Circular 15 of 2026.</p>" },
      { h2: "What it is not", html: "<p>This is an estimate, not tax advice, and not a tax-filing service. It covers salary income for a taxpayer under 65. It does not cover rental income, capital gains, business income, or the additional rebates for taxpayers over 65. If your tax situation is complex, speak to a registered tax practitioner.</p>" },
    ],
  },
  {
    slug: "contact",
    title: "Contact | Take-Home Pay Calculator SA",
    description: "Contact the Take-Home Pay Calculator SA team — corrections, suggestions and questions about the calculator.",
    h1: "Contact",
    intro: "",
    sections: [
      { h2: "Email", html: "<p>For corrections (especially if a SARS rate has changed and this site has not caught up yet), suggestions, or questions about the calculator, email <a href=\"mailto:thabangzulu94@gmail.com\">thabangzulu94@gmail.com</a>.</p><p>If you found a wrong number, please include the salary, tax year and what your payslip says — that is the fastest way to get it checked and fixed.</p>" },
      { h2: "What we cannot do", html: "<p>We cannot give personal tax advice, file your return, or deal with SARS on your behalf. For official questions about your tax, use <a href=\"https://www.sars.gov.za/\">sars.gov.za</a> or call the SARS contact centre on 0800 00 7277.</p>" },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy | Take-Home Pay Calculator SA",
    description: "Privacy policy: the calculator runs entirely in your browser. Your salary is never sent to a server, stored, or shared.",
    h1: "Privacy policy",
    intro: "",
    sections: [
      { h2: "Your salary never leaves your device", html: "<p>The calculator runs entirely in your web browser. The salary and options you enter are used to compute the result on your own device. They are not sent to a server, stored in a database, or shared with anyone. There is no account, no sign-up, and no email address collected.</p><p>When you use the share link feature, your inputs are encoded into the link itself (in the web address). The link only goes where you send it — to WhatsApp, or to someone you copy it to. We do not see it.</p>" },
      { h2: "Cookies and advertising", html: "<p>This site shows no advertising until Google AdSense is connected. Once AdSense is enabled, Google may use cookies to serve ads, including personalised advertising based on your browsing. You can opt out of personalised advertising at <a href=\"https://adssettings.google.com/\">Google Ads Settings</a>. This site itself sets no tracking cookies and runs no analytics that identify you.</p>" },
      { h2: "External links", html: "<p>This site links to SARS (sars.gov.za) and WhatsApp (wa.me) for sharing. Those sites have their own privacy policies, which apply when you follow the links.</p>" },
      { h2: "Changes", html: "<p>If this policy changes, the updated version will be published on this page. Last updated: 26 November 2026.</p>" },
    ],
  },
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PAGES: PAGES, STATIC_PAGES: STATIC_PAGES };
}
