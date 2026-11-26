/**
 * Take-Home Pay Calculator South Africa — tax engine (pure functions, no DOM).
 *
 * Rates are the SARS "Rates of Tax for Individuals" for the 2027 tax year
 * (1 March 2026 – 28 February 2027) and the 2026 tax year
 * (1 March 2025 – 28 February 2026), as published by SARS:
 * https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/
 * Medical scheme fees tax credits (MTC) per SARS:
 * https://www.sars.gov.za/types-of-tax/personal-income-tax/medical-credits/
 *
 * Assumptions (stated on the page): taxpayer under 65, South African
 * resident, salary only (no other income), monthly PAYE = annual tax / 12.
 * UIF: 1% of remuneration, capped at the R17,712/month ceiling
 * (max R177.12/month). Government (national/provincial) employees do not
 * contribute to UIF.
 *
 * Works in the browser (window.SaTax) and in Node (module.exports) so the
 * same code is unit-tested.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SaTax = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var TAX_YEARS = {
    "2026/27": {
      label: "2026/27 (1 Mar 2026 – 28 Feb 2027)",
      // [upper bound of bracket (annual), marginal rate, base tax at bracket start]
      brackets: [
        [245100, 0.18, 0],
        [383100, 0.26, 44118],
        [530200, 0.31, 79998],
        [695800, 0.36, 125599],
        [887000, 0.39, 185215],
        [1878600, 0.41, 259783],
        [Infinity, 0.45, 666339],
      ],
      primaryRebate: 17820,
      thresholdUnder65: 99000,
      // MTC per month: main member, first dependant, each additional dependant
      mtc: [376, 376, 254],
      uifCeilingMonthly: 17712,
      retirementCapAnnual: 430000,
      retirementPct: 0.275,
    },
    "2025/26": {
      label: "2025/26 (1 Mar 2025 – 28 Feb 2026)",
      brackets: [
        [237100, 0.18, 0],
        [370500, 0.26, 42678],
        [512800, 0.31, 77362],
        [673000, 0.36, 121475],
        [857900, 0.39, 179147],
        [1817000, 0.41, 251258],
        [Infinity, 0.45, 644489],
      ],
      primaryRebate: 17235,
      thresholdUnder65: 95750,
      mtc: [364, 364, 246],
      uifCeilingMonthly: 17712,
      retirementCapAnnual: 350000,
      retirementPct: 0.275,
    },
  };

  // DPSA public-service salary levels, first notch, from 1 April 2026
  // (DPSA Circular 15 of 2026, 4% cost-of-living adjustment).
  // Levels 1–10 are basic salaries; levels 11–12 are all-inclusive
  // Middle Management Service packages (total cost to employer).
  // Levels 13–16 (Senior Management Service) are set separately and are
  // not quoted here. Government employees do not pay UIF.
  var DPSA_LEVELS = [
    { level: 1, role: "Cleaner, general worker", annual: 134910, pkg: false },
    { level: 2, role: "Driver, security, messenger", annual: 144024, pkg: false },
    { level: 3, role: "Clerical assistant", annual: 170226, pkg: false },
    { level: 4, role: "Senior clerical assistant", annual: 201093, pkg: false },
    { level: 5, role: "Administration clerk", annual: 237453, pkg: false },
    { level: 6, role: "Personal assistant, technician", annual: 280278, pkg: false },
    { level: 7, role: "Senior administration clerk, administration officer", annual: 338106, pkg: false },
    { level: 8, role: "Senior administration officer, junior professional", annual: 413001, pkg: false },
    { level: 9, role: "Assistant Director", annual: 487197, pkg: false },
    { level: 10, role: "Assistant Director (higher grade), specialist", annual: 605742, pkg: false },
    { level: 11, role: "Deputy Director (MMS package)", annual: 932292, pkg: true },
    { level: 12, role: "Deputy Director, higher grade (MMS package)", annual: 1101468, pkg: true },
  ];

  // Pay-period conversion assumptions (stated on the page).
  var PERIODS = {
    hourly: { label: "Hourly", perYear: 40 * 52 }, // 40 hrs/week, 52 weeks
    daily: { label: "Daily", perYear: 260 }, // 5 days/week, 52 weeks
    weekly: { label: "Weekly", perYear: 52 },
    fortnightly: { label: "Fortnightly", perYear: 26 },
    monthly: { label: "Monthly", perYear: 12 },
    annual: { label: "Annual", perYear: 1 },
  };

  function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
  }

  function getYear(key) {
    var y = TAX_YEARS[key];
    if (!y) throw new Error("Unknown tax year: " + key);
    return y;
  }

  /** Annual normal tax on taxable income, BEFORE rebates/credits. */
  function annualTaxBeforeRebates(taxableIncome, yearKey) {
    var y = getYear(yearKey);
    if (taxableIncome <= 0) return 0;
    var prev = 0;
    for (var i = 0; i < y.brackets.length; i++) {
      var b = y.brackets[i];
      if (taxableIncome <= b[0]) {
        return b[2] + (taxableIncome - prev) * b[1];
      }
      prev = b[0];
    }
    return 0; // unreachable (last bracket is Infinity)
  }

  /** Marginal tax rate (the rate on the next rand) for a taxable income. */
  function marginalRate(taxableIncome, yearKey) {
    var y = getYear(yearKey);
    for (var i = 0; i < y.brackets.length; i++) {
      if (taxableIncome <= y.brackets[i][0]) return y.brackets[i][1];
    }
    return 0.45;
  }

  /** Monthly medical scheme fees tax credit for `members` people on the scheme (incl. main member). */
  function monthlyMTC(members, yearKey) {
    var y = getYear(yearKey);
    if (!members || members <= 0) return 0;
    var credit = y.mtc[0];
    if (members >= 2) credit += y.mtc[1];
    if (members > 2) credit += y.mtc[2] * (members - 2);
    return credit;
  }

  /** Monthly UIF employee contribution. 0 for government employees. */
  function monthlyUIF(monthlyGross, yearKey, govEmployee) {
    if (govEmployee) return 0;
    var y = getYear(yearKey);
    return round2(Math.min(monthlyGross, y.uifCeilingMonthly) * 0.01);
  }

  /**
   * Gross -> net. opts: { annualGross, yearKey, retirementPct (0-1, of gross),
   *   retirementAmountAnnual (overrides pct if given), medicalMembers, govEmployee }
   */
  function grossToNet(opts) {
    var y = getYear(opts.yearKey || "2026/27");
    var annualGross = Math.max(0, Number(opts.annualGross) || 0);
    var monthlyGross = annualGross / 12;

    var retirementAnnual = 0;
    if (opts.retirementAmountAnnual != null) {
      retirementAnnual = Math.max(0, Number(opts.retirementAmountAnnual) || 0);
    } else if (opts.retirementPct) {
      retirementAnnual = annualGross * Math.min(1, Math.max(0, Number(opts.retirementPct) || 0));
    }
    // SARS allows 27.5% of the greater of remuneration / taxable income,
    // capped at R430,000 (2026/27) / R350,000 (2025/26) per year.
    var retirementAllowed = Math.min(
      retirementAnnual,
      y.retirementCapAnnual,
      annualGross * y.retirementPct
    );
    retirementAnnual = Math.min(retirementAnnual, retirementAllowed);

    var taxableIncome = Math.max(0, annualGross - retirementAnnual);
    var taxBefore = annualTaxBeforeRebates(taxableIncome, opts.yearKey || "2026/27");
    var rebate = taxableIncome > 0 ? y.primaryRebate : 0;
    var mtcMonthly = monthlyMTC(opts.medicalMembers || 0, opts.yearKey || "2026/27");
    var mtcAnnual = mtcMonthly * 12;
    var payeAnnual = Math.max(0, round2(taxBefore - rebate - mtcAnnual));
    var payeMonthly = round2(payeAnnual / 12);
    var uifMonthly = monthlyUIF(monthlyGross, opts.yearKey || "2026/27", !!opts.govEmployee);
    var uifAnnual = round2(uifMonthly * 12);

    var takeHomeMonthly = round2(monthlyGross - payeMonthly - uifMonthly);
    var takeHomeAnnual = round2(takeHomeMonthly * 12);
    var marginal = taxableIncome > 0 ? marginalRate(taxableIncome, opts.yearKey || "2026/27") : 0;
    var effective = taxableIncome > 0 ? payeAnnual / annualGross : 0;

    return {
      yearKey: opts.yearKey || "2026/27",
      annualGross: round2(annualGross),
      monthlyGross: round2(monthlyGross),
      retirementAnnual: round2(retirementAnnual),
      retirementMonthly: round2(retirementAnnual / 12),
      taxableIncome: round2(taxableIncome),
      taxBeforeRebatesAnnual: round2(taxBefore),
      primaryRebateAnnual: rebate,
      medicalCreditMonthly: mtcMonthly,
      medicalCreditAnnual: mtcAnnual,
      payeAnnual: payeAnnual,
      payeMonthly: payeMonthly,
      uifMonthly: uifMonthly,
      uifAnnual: uifAnnual,
      takeHomeMonthly: takeHomeMonthly,
      takeHomeAnnual: takeHomeAnnual,
      marginalRate: marginal,
      effectiveRate: round2(effective * 10000) / 10000,
      pctKept: annualGross > 0 ? round2((takeHomeAnnual / annualGross) * 10000) / 10000 : 0,
      belowThreshold: taxableIncome > 0 && taxableIncome < y.thresholdUnder65,
    };
  }

  /**
   * Net -> gross (reverse): "I want to take home R X per month — what gross
   * must I earn?" Solved by bisection; net(gross) is monotonic.
   */
  function netToGross(targetMonthlyNet, opts) {
    opts = opts || {};
    var target = Math.max(0, Number(targetMonthlyNet) || 0);
    if (target === 0) return grossToNet(Object.assign({}, opts, { annualGross: 0 }));
    var lo = target * 12; // gross is at least net
    var hi = Math.max(lo * 3, lo + 120000); // generous upper bound
    for (var i = 0; i < 80; i++) {
      var mid = (lo + hi) / 2;
      var r = grossToNet(Object.assign({}, opts, { annualGross: mid }));
      if (Math.abs(r.takeHomeMonthly - target) < 0.005) return r;
      if (r.takeHomeMonthly < target) lo = mid; else hi = mid;
    }
    return grossToNet(Object.assign({}, opts, { annualGross: (lo + hi) / 2 }));
  }

  /**
   * Bonus / 13th-cheque tax, SARS method: tax on (salary + bonus) minus
   * tax on salary alone. opts: { annualGross, bonusAnnual, yearKey,
   * retirementPct, medicalMembers, govEmployee }.
   */
  function bonusTax(opts) {
    var base = grossToNet({
      annualGross: opts.annualGross,
      yearKey: opts.yearKey,
      retirementPct: opts.retirementPct,
      medicalMembers: opts.medicalMembers,
      govEmployee: opts.govEmployee,
    });
    var withBonus = grossToNet({
      annualGross: opts.annualGross + (Number(opts.bonusAnnual) || 0),
      yearKey: opts.yearKey,
      retirementPct: opts.retirementPct,
      medicalMembers: opts.medicalMembers,
      govEmployee: opts.govEmployee,
    });
    var bonus = Math.max(0, Number(opts.bonusAnnual) || 0);
    // UIF on a bonus is capped by the monthly ceiling, so in practice the
    // extra UIF is usually R0 once salary already hits the ceiling; compute
    // it honestly from the monthly figures.
    var baseMonthly = base.monthlyGross;
    var bonusMonthly = bonus / 12;
    var uifOnBonus = round2(
      Math.max(0, monthlyUIF(baseMonthly + bonusMonthly, opts.yearKey, !!opts.govEmployee) * 12 - base.uifAnnual)
    );
    var taxOnBonus = round2(Math.max(0, withBonus.payeAnnual - base.payeAnnual));
    var netBonus = round2(bonus - taxOnBonus - uifOnBonus);
    return {
      bonusAnnual: round2(bonus),
      taxOnBonus: taxOnBonus,
      uifOnBonus: uifOnBonus,
      netBonus: netBonus,
      effectiveRateOnBonus: bonus > 0 ? round2((taxOnBonus / bonus) * 10000) / 10000 : 0,
    };
  }

  /**
   * Cost to company: employer on-costs (UIF 1%, SDL 1%). These are paid by
   * the employer and are NEVER deducted from the employee's pay.
   * SDL applies only if the employer's total payroll exceeds R500,000/year;
   * shown with that note.
   */
  function costToCompany(opts) {
    var y = getYear(opts.yearKey || "2026/27");
    var monthlyGross = (Number(opts.annualGross) || 0) / 12;
    var employerUifMonthly = opts.govEmployee
      ? 0
      : round2(Math.min(monthlyGross, y.uifCeilingMonthly) * 0.01);
    var sdlMonthly = round2(monthlyGross * 0.01);
    return {
      monthlyGross: round2(monthlyGross),
      employerUifMonthly: employerUifMonthly,
      sdlMonthly: sdlMonthly,
      ctcMonthly: round2(monthlyGross + employerUifMonthly + sdlMonthly),
      ctcAnnual: round2((monthlyGross + employerUifMonthly + sdlMonthly) * 12),
      sdlAppliesNote: "SDL (1%) applies only if the employer's total annual payroll exceeds R500,000.",
    };
  }

  /** Convert an amount in one pay period to all periods, gross and net. */
  function convertPeriods(amount, fromPeriod, opts) {
    var p = PERIODS[fromPeriod];
    if (!p) throw new Error("Unknown period: " + fromPeriod);
    var annualGross = (Number(amount) || 0) * p.perYear;
    var net = grossToNet(Object.assign({}, opts, { annualGross: annualGross }));
    var out = {};
    Object.keys(PERIODS).forEach(function (key) {
      var per = PERIODS[key].perYear;
      out[key] = {
        label: PERIODS[key].label,
        gross: round2(annualGross / per),
        net: round2(net.takeHomeAnnual / per),
      };
    });
    return { annualGross: round2(annualGross), net: net, periods: out };
  }

  /**
   * Format a rand amount the way South African payslips and the SARS
   * worked examples write it: comma thousands separator, dot decimal
   * (R21,441.88). Deliberately NOT toLocaleString("en-ZA"): that locale
   * renders "R21 441,88" (space separator, comma decimal) in some
   * browsers, which would not match the figures quoted on this site.
   */
  function formatZAR(n, withCents) {
    var v = Number(n) || 0;
    var neg = v < 0;
    var fixed = withCents === false
      ? String(Math.round(Math.abs(v)))
      : Math.abs(v).toFixed(2);
    var parts = fixed.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (neg ? "-R" : "R") + parts.join(".");
  }

  return {
    TAX_YEARS: TAX_YEARS,
    DPSA_LEVELS: DPSA_LEVELS,
    PERIODS: PERIODS,
    annualTaxBeforeRebates: annualTaxBeforeRebates,
    marginalRate: marginalRate,
    monthlyMTC: monthlyMTC,
    monthlyUIF: monthlyUIF,
    grossToNet: grossToNet,
    netToGross: netToGross,
    bonusTax: bonusTax,
    costToCompany: costToCompany,
    convertPeriods: convertPeriods,
    formatZAR: formatZAR,
    round2: round2,
  };
});
