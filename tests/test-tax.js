/**
 * Unit tests for js/tax.js — run with: node tests/test-tax.js
 * Worked examples are the SARS 2026/27 figures agreed across TaxTim,
 * PayGrade and Rateweb (see research report §4):
 *   R25,000/mo -> PAYE R3,381.00, UIF R177.12, take-home R21,441.88
 *   R20,000/mo -> PAYE R2,115.00, UIF R177.12, take-home R17,707.88
 *   R30,000/mo -> PAYE R4,681.00, UIF R177.12, take-home R25,141.88
 *   R50,000/mo -> PAYE ~R11,076, take-home ~R38,747
 * Reverse-mode check: take home R25,000 -> gross ~R29,808 (ZARWise example).
 */
var SaTax = require("../js/tax.js");

var passed = 0;
var failed = 0;

function eq(actual, expected, label) {
  var ok = Math.abs(actual - expected) < 0.011; // to the cent
  if (ok) {
    passed++;
    console.log("  PASS " + label + " = " + actual);
  } else {
    failed++;
    console.log("  FAIL " + label + ": expected " + expected + ", got " + actual);
  }
}

function section(name) {
  console.log("\n" + name);
}

// --- Worked examples (2026/27, under 65, no pension, no medical aid) ---
section("Worked examples — 2026/27");

var r25 = SaTax.grossToNet({ annualGross: 25000 * 12, yearKey: "2026/27" });
eq(r25.payeMonthly, 3381.0, "R25k PAYE/mo");
eq(r25.uifMonthly, 177.12, "R25k UIF/mo");
eq(r25.takeHomeMonthly, 21441.88, "R25k take-home/mo");
eq(r25.marginalRate, 0.26, "R25k marginal rate");

var r20 = SaTax.grossToNet({ annualGross: 20000 * 12, yearKey: "2026/27" });
eq(r20.payeMonthly, 2115.0, "R20k PAYE/mo");
eq(r20.uifMonthly, 177.12, "R20k UIF/mo");
eq(r20.takeHomeMonthly, 17707.88, "R20k take-home/mo");

var r30 = SaTax.grossToNet({ annualGross: 30000 * 12, yearKey: "2026/27" });
eq(r30.payeMonthly, 4681.0, "R30k PAYE/mo");
eq(r30.uifMonthly, 177.12, "R30k UIF/mo");
eq(r30.takeHomeMonthly, 25141.88, "R30k take-home/mo");

var r50 = SaTax.grossToNet({ annualGross: 50000 * 12, yearKey: "2026/27" });
eq(r50.payeMonthly, 11075.58, "R50k PAYE/mo");
eq(r50.takeHomeMonthly, 38747.3, "R50k take-home/mo");

// --- Threshold / zero-tax edge cases ---
section("Thresholds and edges");

var r8 = SaTax.grossToNet({ annualGross: 8250 * 12, yearKey: "2026/27" });
eq(r8.payeMonthly, 0, "R8,250/mo (threshold) PAYE = 0");
eq(r8.uifMonthly, 82.5, "R8,250/mo UIF");
eq(r8.takeHomeMonthly, 8167.5, "R8,250/mo take-home");

var r10 = SaTax.grossToNet({ annualGross: 10000 * 12, yearKey: "2026/27" });
eq(r10.payeMonthly, 315.0, "R10k PAYE/mo"); // (120000*.18-17820)/12
eq(r10.takeHomeMonthly, 9585.0, "R10k take-home/mo"); // 10000-315-100

var r0 = SaTax.grossToNet({ annualGross: 0, yearKey: "2026/27" });
eq(r0.payeMonthly, 0, "R0 PAYE = 0");
eq(r0.takeHomeMonthly, 0, "R0 take-home = 0");

var r100 = SaTax.grossToNet({ annualGross: 100000 * 12, yearKey: "2026/27" });
eq(r100.marginalRate, 0.41, "R100k marginal rate 41%");
// tax on R1,200,000: 259783 + 41%*313000 = 388113; -17820 = 370293/yr = 30857.75/mo
eq(r100.payeMonthly, 30857.75, "R100k PAYE/mo");
eq(r100.takeHomeMonthly, 68965.13, "R100k take-home/mo");

// --- UIF ceiling ---
section("UIF");

eq(SaTax.monthlyUIF(17712, "2026/27", false), 177.12, "UIF at ceiling");
eq(SaTax.monthlyUIF(50000, "2026/27", false), 177.12, "UIF above ceiling stays 177.12");
eq(SaTax.monthlyUIF(50000, "2026/27", true), 0, "UIF = 0 for government employee");
eq(SaTax.monthlyUIF(10000, "2026/27", false), 100.0, "UIF 1% below ceiling");

// --- Medical credits ---
section("Medical credits (MTC)");

eq(SaTax.monthlyMTC(0, "2026/27"), 0, "2026/27 MTC 0 members");
eq(SaTax.monthlyMTC(1, "2026/27"), 376, "2026/27 MTC 1 member");
eq(SaTax.monthlyMTC(2, "2026/27"), 752, "2026/27 MTC 2 members");
eq(SaTax.monthlyMTC(4, "2026/27"), 1260, "2026/27 MTC 4 members (376+376+254+254)");
eq(SaTax.monthlyMTC(2, "2025/26"), 728, "2025/26 MTC 2 members (364+364)");
eq(SaTax.monthlyMTC(3, "2025/26"), 974, "2025/26 MTC 3 members (364+364+246)");

// Medical credit reduces PAYE: R25k + 2 members -> PAYE 3381 - 752 = 2629
var r25med = SaTax.grossToNet({ annualGross: 25000 * 12, yearKey: "2026/27", medicalMembers: 2 });
eq(r25med.payeMonthly, 2629.0, "R25k + medical (2 members) PAYE/mo");
eq(r25med.takeHomeMonthly, 22193.88, "R25k + medical (2 members) take-home/mo");

// --- Retirement deduction (27.5% cap, R430k cap) ---
section("Retirement deduction");

var r30ret = SaTax.grossToNet({ annualGross: 30000 * 12, yearKey: "2026/27", retirementPct: 0.075 });
eq(r30ret.retirementAnnual, 27000, "R30k @7.5% retirement annual");
eq(r30ret.taxableIncome, 333000, "R30k @7.5% taxable income");
// tax on 333000: 44118 + 26%*87900 = 66972; -17820 = 49152/yr = 4096/mo
eq(r30ret.payeMonthly, 4096.0, "R30k @7.5% PAYE/mo");
eq(r30ret.takeHomeMonthly, 25726.88, "R30k @7.5% take-home/mo");

var rBig = SaTax.grossToNet({ annualGross: 200000 * 12, yearKey: "2026/27", retirementPct: 0.5 });
eq(rBig.retirementAnnual, 430000, "Retirement capped at R430,000/yr");

// --- 2025/26 (old payslips) ---
section("2025/26 tax year");

var r25old = SaTax.grossToNet({ annualGross: 25000 * 12, yearKey: "2025/26" });
// tax on 300000: 42678 + 26%*62900 = 59032; -17235 = 41797/yr = 3483.08/mo
eq(r25old.payeMonthly, 3483.08, "R25k 2025/26 PAYE/mo");
eq(r25old.takeHomeMonthly, 21339.8, "R25k 2025/26 take-home/mo");

// --- Reverse mode (net -> gross) ---
section("Reverse mode (net -> gross)");

var rev = SaTax.netToGross(25000, { yearKey: "2026/27" });
eq(rev.takeHomeMonthly, 25000.0, "Reverse: take-home R25,000 reproduced");
// ZARWise example: take home R25,000 -> ask ~R29,808 gross
if (Math.abs(rev.monthlyGross - 29808) < 5) {
  passed++;
  console.log("  PASS Reverse gross ~R29,808 (got " + rev.monthlyGross + ")");
} else {
  failed++;
  console.log("  FAIL Reverse gross: expected ~29808, got " + rev.monthlyGross);
}
var rev2 = SaTax.netToGross(50000, { yearKey: "2026/27" });
eq(rev2.takeHomeMonthly, 50000.0, "Reverse: take-home R50,000 reproduced");

// --- Bonus tax (SARS method) ---
section("Bonus / 13th cheque");

var bon = SaTax.bonusTax({ annualGross: 30000 * 12, bonusAnnual: 30000, yearKey: "2026/27" });
// tax(390000) = 79998 + 31%*6900 = 82137; -17820 = 64317/yr
// tax(360000) = 56172/yr -> tax on bonus = 8145/yr; UIF on bonus = 0 (already at ceiling)
eq(bon.taxOnBonus, 8145.0, "R30k salary + R30k bonus: tax on bonus");
eq(bon.uifOnBonus, 0, "R30k salary + R30k bonus: extra UIF (already at ceiling)");
eq(bon.netBonus, 21855.0, "R30k salary + R30k bonus: net bonus");

// --- Cost to company ---
section("Cost to company");

var ctc = SaTax.costToCompany({ annualGross: 25000 * 12, yearKey: "2026/27" });
eq(ctc.employerUifMonthly, 177.12, "CTC R25k employer UIF");
eq(ctc.sdlMonthly, 250.0, "CTC R25k SDL 1%");
eq(ctc.ctcMonthly, 25427.12, "CTC R25k total");
var ctcGov = SaTax.costToCompany({ annualGross: 25000 * 12, yearKey: "2026/27", govEmployee: true });
eq(ctcGov.employerUifMonthly, 0, "CTC gov employer UIF = 0");

// --- Pay-period conversion ---
section("Pay-period conversion");

var conv = SaTax.convertPeriods(25000, "monthly", { yearKey: "2026/27" });
eq(conv.periods.annual.gross, 300000, "Conversion: annual gross");
eq(conv.periods.annual.net, 257302.56, "Conversion: annual net (21441.88*12)");
eq(conv.periods.weekly.gross, 5769.23, "Conversion: weekly gross");
eq(conv.periods.hourly.gross, 144.23, "Conversion: hourly gross (40h/wk)");

// --- DPSA levels (UIF excluded, first notch) ---
section("DPSA levels");

var dpsa5 = SaTax.grossToNet({ annualGross: 237453, yearKey: "2026/27", govEmployee: true });
eq(dpsa5.uifMonthly, 0, "DPSA L5 UIF = 0 (government)");
// tax on R237,453: 18% = 42741.54; -17820 = 24921.54/yr = 2076.80/mo
eq(dpsa5.payeMonthly, 2076.8, "DPSA L5 PAYE/mo");
eq(dpsa5.takeHomeMonthly, 17710.95, "DPSA L5 take-home/mo (19787.75 - 2076.80)");

// --- Rand formatting (comma thousands, dot decimal — NOT en-ZA locale) ---
section("formatZAR");

if (SaTax.formatZAR(21441.88) === "R21,441.88") { passed++; console.log("  PASS formatZAR(21441.88) = R21,441.88"); }
else { failed++; console.log("  FAIL formatZAR(21441.88): got " + SaTax.formatZAR(21441.88)); }
if (SaTax.formatZAR(25000, false) === "R25,000") { passed++; console.log("  PASS formatZAR(25000, no cents) = R25,000"); }
else { failed++; console.log("  FAIL formatZAR(25000, no cents): got " + SaTax.formatZAR(25000, false)); }
if (SaTax.formatZAR(0) === "R0.00") { passed++; console.log("  PASS formatZAR(0) = R0.00"); }
else { failed++; console.log("  FAIL formatZAR(0): got " + SaTax.formatZAR(0)); }

console.log("\n==================================");
console.log(passed + " passed, " + failed + " failed");
process.exit(failed > 0 ? 1 : 0);
