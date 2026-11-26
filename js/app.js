/* Take-Home Pay Calculator SA — UI wiring. Pure DOM code; all maths lives in js/tax.js. */
(function () {
  "use strict";

  var T = window.SaTax;
  var $ = function (id) { return document.getElementById(id); };

  var state = {
    mode: "gross", // "gross" | "net"
    amount: 25000,
    period: "monthly",
    year: "2026/27",
    retirementPct: 0,
    medicalMembers: 0,
    gov: false,
    bonus: 25000,
  };

  var lastResult = null; // last grossToNet result, for share/copy/print

  function num(el, fallback) {
    var v = parseFloat(el.value);
    return isNaN(v) || v < 0 ? fallback : v;
  }

  function fmt(n) { return T.formatZAR(n); }
  function pct(x) { return (x * 100).toFixed(1).replace(/\.0$/, "") + "%"; }

  function readInputs() {
    state.amount = num($("amount"), 0);
    state.period = $("period").value;
    state.year = $("taxYear").value;
    state.retirementPct = Math.min(27.5, num($("retirement"), 0));
    state.medicalMembers = parseInt($("medical").value, 10) || 0;
    state.gov = $("govEmployee").checked;
    state.bonus = num($("bonusAmount"), 0);
  }

  function optsFromState() {
    return {
      yearKey: state.year,
      retirementPct: state.retirementPct / 100,
      medicalMembers: state.medicalMembers,
      govEmployee: state.gov,
    };
  }

  function annualGrossFromState() {
    return state.amount * T.PERIODS[state.period].perYear;
  }

  function render() {
    readInputs();
    var opts = optsFromState();
    var result;
    var targetMonthlyNet = 0;

    if (state.mode === "net") {
      // Amount is the take-home the user wants, in the chosen period.
      targetMonthlyNet = state.amount * T.PERIODS[state.period].perYear / 12;
      result = T.netToGross(targetMonthlyNet, opts);
    } else {
      result = T.grossToNet(Object.assign({ annualGross: annualGrossFromState() }, opts));
    }
    lastResult = result;

    // --- Main result ---
    if (state.mode === "net") {
      $("resultLabel").textContent = "Gross salary you need to ask for";
      $("takeHomeBig").textContent = fmt(result.monthlyGross);
      $("takeHomePer").textContent = "gross per month";
      $("takeHomeAnnual").textContent =
        "That's " + fmt(result.annualGross) + " gross per year, to take home " + fmt(targetMonthlyNet) + " per month.";
    } else {
      $("resultLabel").textContent = "Your take-home pay";
      $("takeHomeBig").textContent = fmt(result.takeHomeMonthly);
      $("takeHomePer").textContent = "per month";
      $("takeHomeAnnual").textContent = fmt(result.takeHomeAnnual) + " per year — you keep " + pct(result.pctKept) + " of your gross pay.";
    }

    $("chips").innerHTML =
      chip("PAYE", fmt(result.payeMonthly) + " / mo") +
      chip("UIF", fmt(result.uifMonthly) + " / mo") +
      chip("Marginal rate", pct(result.marginalRate)) +
      chip("Effective rate", pct(result.effectiveRate));

    $("breakdownTable").innerHTML =
      row("Gross salary", fmt(result.monthlyGross), "per month") +
      row("PAYE", "− " + fmt(result.payeMonthly), "") +
      row("UIF", "− " + fmt(result.uifMonthly), "") +
      (result.retirementMonthly > 0 ? row("Retirement fund contribution", fmt(result.retirementMonthly), "comes out of gross before tax — it lowers your PAYE, it is not deducted again below") : "") +
      row("Take-home pay", fmt(result.takeHomeMonthly), "per month", true) +
      noteRow("Your take-home is gross minus PAYE minus UIF. Retirement contributions are paid from your gross salary before tax is worked out, so they reduce your taxable income (and your PAYE) — they are not subtracted a second time here.");

    $("workingTable").innerHTML =
      row("Gross salary (annual)", fmt(result.annualGross), "") +
      row("Less retirement deduction", "− " + fmt(result.retirementAnnual), "27.5% cap, max " + fmt(T.TAX_YEARS[state.year].retirementCapAnnual, false) + "/yr") +
      row("Taxable income", fmt(result.taxableIncome), "") +
      row("Tax on taxable income", fmt(result.taxBeforeRebatesAnnual), "SARS " + state.year + " brackets") +
      row("Less primary rebate", "− " + fmt(result.primaryRebateAnnual), "") +
      (result.medicalCreditAnnual > 0 ? row("Less medical scheme tax credits", "− " + fmt(result.medicalCreditAnnual), fmt(result.medicalCreditMonthly) + " / month") : "") +
      row("PAYE for the year", fmt(result.payeAnnual), "") +
      row("PAYE per month", fmt(result.payeMonthly), "annual PAYE ÷ 12") +
      row("UIF per month", fmt(result.uifMonthly), "1% of gross, capped at " + fmt(T.TAX_YEARS[state.year].uifCeilingMonthly, false) + " / mo") +
      row("Take-home per month", fmt(result.takeHomeMonthly), "gross − PAYE − UIF", true);

    renderCompare();
    renderPeriods(result);
    renderCTC(result);
    renderBonus(result);
    updateShareUrl();
  }

  function chip(label, value) {
    return '<span class="chip">' + label + ': <b>' + value + "</b></span>";
  }

  function row(label, value, note, total) {
    return "<tr" + (total ? ' class="total"' : "") + "><td>" + label +
      (note ? '<br><span style="font-size:14px;color:#5c5c5c">' + note + "</span>" : "") +
      '</td><td class="num">' + value + "</td></tr>";
  }

  function noteRow(text) {
    return '<tr class="note"><td colspan="2">' + text + "</td></tr>";
  }

  // --- Compare two offers ---
  function renderCompare() {
    var a = T.grossToNet({
      annualGross: num($("offerA-gross"), 0) * 12,
      yearKey: state.year,
      retirementPct: num($("offerA-ret"), 0) / 100,
      medicalMembers: parseInt($("offerA-med").value, 10) || 0,
      govEmployee: state.gov,
    });
    var b = T.grossToNet({
      annualGross: num($("offerB-gross"), 0) * 12,
      yearKey: state.year,
      retirementPct: num($("offerB-ret"), 0) / 100,
      medicalMembers: parseInt($("offerB-med").value, 10) || 0,
      govEmployee: state.gov,
    });
    $("offerA-net").textContent = fmt(a.takeHomeMonthly);
    $("offerB-net").textContent = fmt(b.takeHomeMonthly);
    var diff = b.takeHomeMonthly - a.takeHomeMonthly;
    if (Math.abs(diff) < 0.01) {
      $("compareVerdict").textContent = "Both offers pay exactly the same after tax.";
    } else if (diff > 0) {
      $("compareVerdict").textContent = "Offer B pays " + fmt(diff) + " more per month (" + fmt(diff * 12) + " more per year) after tax.";
    } else {
      $("compareVerdict").textContent = "Offer A pays " + fmt(-diff) + " more per month (" + fmt(-diff * 12) + " more per year) after tax.";
    }
  }

  // --- Pay periods ---
  function renderPeriods(result) {
    var rows = "";
    ["hourly", "daily", "weekly", "fortnightly", "monthly", "annual"].forEach(function (key) {
      var per = T.PERIODS[key].perYear;
      rows += "<tr><td>" + T.PERIODS[key].label + "</td>" +
        '<td class="num">' + fmt(result.annualGross / per) + "</td>" +
        '<td class="num">' + fmt(result.takeHomeAnnual / per) + "</td></tr>";
    });
    $("periodTable").querySelector("tbody").innerHTML = rows;
  }

  // --- Cost to company ---
  function renderCTC(result) {
    var ctc = T.costToCompany({ annualGross: result.annualGross, yearKey: state.year, govEmployee: state.gov });
    $("ctcTable").innerHTML =
      row("Your gross salary", fmt(ctc.monthlyGross), "per month") +
      row("Employer UIF (1%)", "+ " + fmt(ctc.employerUifMonthly), state.gov ? "government employers do not pay UIF" : "") +
      row("Skills Development Levy (1%)", "+ " + fmt(ctc.sdlMonthly), "only if employer payroll exceeds R500,000/yr") +
      row("Total cost to company", fmt(ctc.ctcMonthly), "per month (" + fmt(ctc.ctcAnnual) + " / year)", true);
  }

  // --- Bonus ---
  function renderBonus(result) {
    var b = T.bonusTax({
      annualGross: result.annualGross,
      bonusAnnual: state.bonus,
      yearKey: state.year,
      retirementPct: state.retirementPct / 100,
      medicalMembers: state.medicalMembers,
      govEmployee: state.gov,
    });
    $("bonusTable").innerHTML =
      row("Bonus (before tax)", fmt(b.bonusAnnual), "") +
      row("Tax on the bonus", "− " + fmt(b.taxOnBonus), "effective " + pct(b.effectiveRateOnBonus) + " on the bonus") +
      (b.uifOnBonus > 0 ? row("Extra UIF", "− " + fmt(b.uifOnBonus), "") : "") +
      row("Bonus in your bank", fmt(b.netBonus), "", true);
  }

  // --- Common salaries table ---
  function renderCommonTable() {
    var rows = "";
    [10000, 15000, 20000, 25000, 30000, 40000, 50000, 75000, 100000].forEach(function (m) {
      var r = T.grossToNet({ annualGross: m * 12, yearKey: state.year });
      rows += '<tr data-gross="' + m + '"><td>' + fmt(m, false) + '</td>' +
        '<td class="num">' + fmt(r.payeMonthly) + "</td>" +
        '<td class="num">' + fmt(r.uifMonthly) + "</td>" +
        '<td class="num"><b>' + fmt(r.takeHomeMonthly) + "</b></td></tr>";
    });
    $("commonTable").querySelector("tbody").innerHTML = rows;
  }

  // --- DPSA table ---
  function renderDpsaTable() {
    var rows = "";
    T.DPSA_LEVELS.forEach(function (lvl) {
      var r = T.grossToNet({ annualGross: lvl.annual, yearKey: state.year, govEmployee: true });
      rows += '<tr data-gross="' + Math.round(lvl.annual / 12) + '"><td>Level ' + lvl.level + "</td><td>" + lvl.role +
        (lvl.pkg ? " *" : "") + "</td>" +
        '<td class="num">' + fmt(lvl.annual, false) + "</td>" +
        '<td class="num"><b>' + fmt(r.takeHomeMonthly) + "</b></td></tr>";
    });
    $("dpsaTable").querySelector("tbody").innerHTML = rows;
  }

  // --- Share / copy / print ---
  function shareUrl() {
    var base = (window.SITE_CONFIG && window.SITE_CONFIG.SITE_URL) || window.location.origin + window.location.pathname;
    var p = new URLSearchParams();
    p.set("mode", state.mode);
    p.set("gross", String(Math.round(state.amount)));
    p.set("period", state.period);
    p.set("year", state.year);
    if (state.retirementPct) p.set("ret", String(state.retirementPct));
    if (state.medicalMembers) p.set("med", String(state.medicalMembers));
    if (state.gov) p.set("gov", "1");
    return base + "?" + p.toString();
  }

  function updateShareUrl() {
    try {
      var url = shareUrl();
      history.replaceState(null, "", url.replace(/^https?:\/\/[^/]+/, ""));
    } catch (e) { /* history API unavailable; ignore */ }
  }

  function resultText() {
    var r = lastResult;
    if (!r) return "";
    var lines = [
      "My take-home pay (SA, " + state.year + "):",
      "Gross: " + fmt(r.monthlyGross) + "/month",
      "PAYE: " + fmt(r.payeMonthly) + "/month",
      "UIF: " + fmt(r.uifMonthly) + "/month",
      "Take-home: " + fmt(r.takeHomeMonthly) + "/month (" + fmt(r.takeHomeAnnual) + "/year)",
      "Marginal rate " + pct(r.marginalRate) + " · Effective rate " + pct(r.effectiveRate),
      "Work it out for yourself: " + shareUrl(),
    ];
    return lines.join("\n");
  }

  function copyText(text, btn, doneLabel) {
    function done() {
      var old = btn.textContent;
      btn.textContent = doneLabel;
      setTimeout(function () { btn.textContent = old; }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  // --- Mode toggle ---
  function setMode(mode) {
    state.mode = mode;
    $("modeGross").setAttribute("aria-pressed", mode === "gross" ? "true" : "false");
    $("modeNet").setAttribute("aria-pressed", mode === "net" ? "true" : "false");
    $("amountLabel").textContent = mode === "net" ? "Take-home pay you want" : "Gross salary";
    render();
  }

  // --- URL params on load ---
  function loadFromUrl() {
    var p = new URLSearchParams(window.location.search);
    if (p.get("mode") === "net") state.mode = "net";
    if (p.get("gross")) $("amount").value = p.get("gross");
    if (p.get("period") && T.PERIODS[p.get("period")]) $("period").value = p.get("period");
    if (p.get("year") && T.TAX_YEARS[p.get("year")]) $("taxYear").value = p.get("year");
    if (p.get("ret")) $("retirement").value = p.get("ret");
    if (p.get("med")) $("medical").value = p.get("med");
    if (p.get("gov") === "1") $("govEmployee").checked = true;
    renderCommonTable();
    renderDpsaTable();
    setMode(state.mode);
  }

  // --- Wire events ---
  ["amount", "period", "taxYear", "retirement", "medical", "govEmployee", "bonusAmount",
   "offerA-gross", "offerA-ret", "offerA-med", "offerB-gross", "offerB-ret", "offerB-med"
  ].forEach(function (id) {
    var el = $(id);
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });

  $("modeGross").addEventListener("click", function () { setMode("gross"); });
  $("modeNet").addEventListener("click", function () { setMode("net"); });

  $("taxYear").addEventListener("change", function () {
    renderCommonTable();
    renderDpsaTable();
  });

  // Click a common-salary or DPSA row to load it into the calculator.
  document.querySelectorAll("table.data tbody").forEach(function (tbody) {
    tbody.addEventListener("click", function (e) {
      var tr = e.target.closest("tr[data-gross]");
      if (!tr) return;
      setMode("gross");
      $("period").value = "monthly";
      $("amount").value = tr.getAttribute("data-gross");
      render();
      document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
      $("amount").focus();
    });
  });

  $("copyResult").addEventListener("click", function () {
    copyText(resultText(), $("copyResult"), "Copied!");
  });
  $("copyLink").addEventListener("click", function () {
    copyText(shareUrl(), $("copyLink"), "Link copied!");
  });
  $("shareWhatsApp").addEventListener("click", function () {
    var url = "https://wa.me/?text=" + encodeURIComponent(resultText());
    window.open(url, "_blank", "noopener");
  });
  $("printBtn").addEventListener("click", function () {
    window.print();
  });

  // --- Init ---
  renderCommonTable();
  renderDpsaTable();
  loadFromUrl();
})();
