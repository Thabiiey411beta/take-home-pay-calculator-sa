/**
 * Generates the static content pages from scripts/guides-content.js.
 * Run with: node scripts/generate-guides.js
 * Outputs: guides/<slug>.html, guides/index.html, faq.html, about.html,
 * contact.html, privacy.html — all sharing the site shell.
 */
var fs = require("fs");
var path = require("path");
var content = require("./guides-content.js");

var SITE_URL = "https://take-home-pay-calculator-sa.vercel.app";
var ROOT = path.join(__dirname, "..");

function shell(page, bodyHtml, extraJsonLd) {
  var canonical = SITE_URL + "/" + page.slug + ".html";
  var nav = function (href, label, active) {
    return '<a href="' + href + '"' + (active ? ' class="active"' : "") + ">" + label + "</a>";
  };
  var isGuide = page.slug.indexOf("guides/") === 0;
  var navHtml =
    nav(isGuide ? "../index.html" : "index.html", "Calculator", false) +
    nav(isGuide ? "index.html" : "guides/index.html", "Guides", isGuide) +
    nav(isGuide ? "../faq.html" : "faq.html", "FAQ", page.slug === "faq") +
    nav(isGuide ? "../about.html" : "about.html", "About", page.slug === "about");
  return (
    "<!DOCTYPE html>\n<html lang=\"en-ZA\">\n<head>\n<meta charset=\"utf-8\">\n" +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + page.title + "</title>\n" +
    '<meta name="description" content="' + page.description + '">\n' +
    '<link rel="canonical" href="' + canonical + '">\n' +
    '<meta property="og:type" content="article">\n' +
    '<meta property="og:title" content="' + page.title + '">\n' +
    '<meta property="og:description" content="' + page.description + '">\n' +
    '<meta property="og:url" content="' + canonical + '">\n' +
    '<meta property="og:site_name" content="Take-Home Pay Calculator SA">\n' +
    '<meta name="twitter:card" content="summary">\n' +
    '<link rel="stylesheet" href="' + (isGuide ? "../styles.css" : "styles.css") + '">\n' +
    (extraJsonLd ? '<script type="application/ld+json">\n' + extraJsonLd + "\n</script>\n" : "") +
    "</head>\n<body>\n" +
    '<header class="site"><div class="wrap">' +
    '<a class="brand" href="' + (isGuide ? "../index.html" : "index.html") + '">Take-Home Pay <span>Calculator SA</span></a>' +
    '<nav class="main" aria-label="Main">' + navHtml + "</nav>" +
    "</div></header>\n" +
    '<main class="wrap"><article class="guide">\n' +
    bodyHtml +
    "\n</article></main>\n" +
    '<footer class="site"><div class="wrap">' +
    '<nav aria-label="Footer">' +
    '<a href="' + (isGuide ? "../index.html" : "index.html") + '">Calculator</a>' +
    '<a href="' + (isGuide ? "index.html" : "guides/index.html") + '">Guides</a>' +
    '<a href="' + (isGuide ? "../faq.html" : "faq.html") + '">FAQ</a>' +
    '<a href="' + (isGuide ? "../about.html" : "about.html") + '">About</a>' +
    '<a href="' + (isGuide ? "../contact.html" : "contact.html") + '">Contact</a>' +
    '<a href="' + (isGuide ? "../privacy.html" : "privacy.html") + '">Privacy</a>' +
    "</nav>" +
    "<p>Take-Home Pay Calculator SA — free South African salary calculator. All results are estimates, not tax advice. Rates checked 26 November 2026 against " +
    '<a href="https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/">SARS</a>.</p>' +
    "</div></footer>\n</body>\n</html>\n"
  );
}

function articleJsonLd(page) {
  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.h1,
      description: page.description,
      url: SITE_URL + "/" + page.slug + ".html",
      author: { "@type": "Organization", name: "Take-Home Pay Calculator SA" },
      datePublished: "2026-11-26",
      dateModified: "2026-11-26",
    },
    null,
    2
  );
}

function writePage(page, bodyHtml, extraJsonLd) {
  var out = path.join(ROOT, page.slug + ".html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, shell(page, bodyHtml, extraJsonLd));
  console.log("wrote " + path.relative(ROOT, out));
}

function guideBody(page) {
  var html = "<h1>" + page.h1 + "</h1>\n";
  if (page.intro) html += "<p>" + page.intro + "</p>\n";
  html +=
    '<p class="rates-line">Rates checked <strong>26 November 2026</strong> against the SARS 2026/27 tables. Source: <a href="https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/">SARS — Rates of Tax for Individuals</a>. Try the numbers yourself in the <a href="' +
    (page.slug.indexOf("guides/") === 0 ? "../index.html" : "index.html") +
    '">calculator</a>.</p>\n';
  page.sections.forEach(function (s) {
    html += "<h2>" + s.h2 + "</h2>\n" + s.html + "\n";
  });
  return html;
}

// --- Guides ---
content.PAGES.forEach(function (page) {
  writePage(page, guideBody(page), articleJsonLd(page));
});

// --- Guides index ---
var hub = {
  slug: "guides/index",
  title: "Guides — Understand Your Payslip | Take-Home Pay Calculator SA",
  description: "Short, plain-language guides to South African PAYE, UIF, medical aid tax credits, retirement deductions, bonus tax and DPSA salary levels — with worked examples.",
  h1: "Guides",
};
var hubBody = "<h1>Understand your payslip</h1>\n<p>Short guides with worked examples — written for South Africans, not accountants. Every figure uses the SARS 2026/27 tables.</p>\n<ul class=\"guide-list\">\n";
content.PAGES.forEach(function (page) {
  hubBody += '<li><a href="' + page.slug.replace("guides/", "") + '.html">' + page.h1 + "</a><p>" + page.description + "</p></li>\n";
});
hubBody += "</ul>\n";
writePage(hub, hubBody, null);

// --- Static pages (FAQ / About / Contact / Privacy) ---
content.STATIC_PAGES.forEach(function (page) {
  var body;
  var jsonLd = null;
  if (page.isFaq) {
    body = "<h1>" + page.h1 + "</h1>\n";
    page.faqs.forEach(function (f) {
      body += '<div class="faq-item"><h3>' + f.q + "</h3><p>" + f.a + "</p></div>\n";
    });
    jsonLd = JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faqs.map(function (f) {
          return {
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          };
        }),
      },
      null,
      2
    );
  } else {
    body = guideBody(page);
  }
  writePage(page, body, jsonLd);
});

console.log("done.");
