(function () {
  "use strict";
  var form = document.getElementById("fitForm");
  if (!form) return;
  var result = document.getElementById("fitResult");
  var toast = document.getElementById("toast");
  var brief = "";

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    window.setTimeout(function () { toast.classList.remove("show"); }, 2400);
  }

  function validGithubUrl(value) {
    try {
      var url = new URL(value);
      var parts = url.pathname.split("/").filter(Boolean);
      return url.protocol === "https:" && url.hostname === "github.com" && parts.length >= 2;
    } catch (e) { return false; }
  }

  // Signals that mean out-of-scope for v1. Checked BEFORE any payment step.
  // Matching is whole-word (with plurals), not substring: "auth" must not
  // reject "author", and benign uses of "session" (e.g. "session counter"
  // in a focus timer) must not reject. Bare "session" is deliberately NOT
  // a block word — real session middleware is caught by "express-session"
  // and "session secret", and anything subtler is caught by manual review
  // plus the pipeline's dependency scan. This checker is a pre-screen:
  // false positives lose customers, false negatives go to manual review.
  var BLOCK_KEYWORDS = [
    "database","postgres","postgresql","mysql","mongodb","mongo","sqlite",
    "supabase","firebase","prisma","auth","authentication","authorization",
    "login","log in","sign in","signin","oauth",
    "express-session","express session","session secret",
    "password","user account","user accounts",
    "stripe secret","api secret","secret key","private key","access token",
    ".env","environment variable","env var","backend server","custom backend",
    "express server","django","rails server","websocket server"
  ];

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function findBlockSignal(text) {
    var lower = String(text || "").toLowerCase();
    for (var i = 0; i < BLOCK_KEYWORDS.length; i++) {
      var pattern = escapeRegExp(BLOCK_KEYWORDS[i]).replace(/\s+/g, "\\s+");
      // Whole word (or phrase) with an optional plural "s", bounded by
      // non-word characters on both sides. Lookbehind/lookahead keep
      // ".env" working (its leading dot is a non-word char).
      var re = new RegExp("(?<![A-Za-z0-9_])" + pattern + "s?(?![A-Za-z0-9_])");
      if (re.test(lower)) return BLOCK_KEYWORDS[i];
    }
    return null;
  }

  function frameworkName(v) {
    if (v === "vite") return "Vite / React";
    if (v === "next") return "Next.js (static export)";
    return v;
  }

  function makeBrief(data) {
    return [
      "BranchToBrowser — Founding Pilot Request",
      "================================",
      "",
      "Repository: " + data.repo,
      "Project name: " + (data.projectName || "(not provided)"),
      "Contact email: " + (data.email || "(not provided)"),
      "Framework: " + frameworkName(data.framework),
      "Services: Front end only (no database, no auth, no secrets)",
      "Description: " + (data.description || "(not provided)"),
      "",
      "Confirmations:",
      "- This is a public GitHub repository I own or have permission to submit.",
      "- It contains no secrets, passwords, tokens, or private code.",
      "- It does not require a database, login/auth, or a custom backend.",
      "",
      "Requested package ($19 flat, one-time):",
      "- Eligibility review BEFORE payment (payment link only after I pass)",
      "- Build check and up to 3 focused repair attempts",
      "- Verified output artifact: dist/index.html or out/index.html",
      "- Patch summary with exact installed package versions",
      "- Clean README with setup + deploy instructions",
      "- Live link + project page",
      "- Hosting: guided deploy to my own free hosting account; the live link is mine to keep",
      "- Auto-refund: full $19 if it cannot ship after 3 attempts",
      "",
      "Support (pilot, broken delivery only): support@branchtobrowser.com",
      "",
      "Next step: BranchToBrowser reviews this brief manually and replies",
      "with a payment link only if the repo passes eligibility."
    ].join("\n");
  }

  function renderWait(title, message, note) {
    brief = "";
    result.className = "result show wait";
    result.innerHTML = "";
    var div = document.createElement("div");
    var h = document.createElement("h3"); h.textContent = title;
    var p = document.createElement("p"); p.textContent = message;
    div.appendChild(h); div.appendChild(p);
    if (note) {
      var noteP = document.createElement("p"); noteP.textContent = note;
      div.appendChild(noteP);
    }
    var actions = document.createElement("div"); actions.className = "result-actions";
    var a = document.createElement("a"); a.className = "btn btn-secondary"; a.href = "#scope"; a.textContent = "Review scope";
    actions.appendChild(a);
    result.appendChild(div); result.appendChild(actions);
  }

  function renderFit(data) {
    brief = makeBrief(data);
    result.className = "result show fit";
    result.innerHTML = "";
    var div = document.createElement("div");
    var h = document.createElement("h3"); h.textContent = "Good fit for the founding pilot.";
    var p = document.createElement("p");
    p.textContent = "This looks like a public, front-end-only project in a supported stack. Send it with the Email brief button — it opens your mail app addressed to support@branchtobrowser.com with the brief filled in — or copy/download it and email it yourself. We review manually first, and only send a payment link after eligibility passes. No payment is taken by this checker.";
    div.appendChild(h); div.appendChild(p);
    var actions = document.createElement("div"); actions.className = "result-actions";
    var mailBtn = document.createElement("a"); mailBtn.className = "btn btn-primary"; mailBtn.textContent = "Email brief to support@";
    mailBtn.href = "mailto:support@branchtobrowser.com?subject=" + encodeURIComponent("BranchToBrowser pilot request") + "&body=" + encodeURIComponent(brief);
    var copyBtn = document.createElement("button"); copyBtn.type = "button"; copyBtn.className = "btn btn-secondary"; copyBtn.textContent = "Copy brief";
    var dlBtn = document.createElement("button"); dlBtn.type = "button"; dlBtn.className = "btn btn-secondary"; dlBtn.textContent = "Download brief";
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(brief).then(function () { showToast("Request brief copied"); }, function () { showToast("Copy unavailable — download instead"); });
      } else { showToast("Copy unavailable — download instead"); }
    });
    dlBtn.addEventListener("click", function () {
      var blob = new Blob([brief], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url; link.download = "branchtobrowser-pilot-request.txt";
      document.body.appendChild(link); link.click(); link.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 500);
      showToast("Request brief downloaded");
    });
    actions.appendChild(mailBtn); actions.appendChild(copyBtn); actions.appendChild(dlBtn);
    result.appendChild(div); result.appendChild(actions);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var repo = document.getElementById("repoUrl").value.trim();
    var projectName = document.getElementById("projectName").value.trim();
    var email = document.getElementById("email").value.trim();
    var framework = document.getElementById("framework").value;
    var services = document.getElementById("services").value;
    var description = document.getElementById("description").value.trim();
    var ownsRepo = document.getElementById("ownsRepo").checked;
    var noSecrets = document.getElementById("noSecrets").checked;

    if (!validGithubUrl(repo)) {
      result.className = "result show wait";
      result.innerHTML = "";
      var d = document.createElement("div");
      var h = document.createElement("h3"); h.textContent = "Use a public GitHub repository URL.";
      var p = document.createElement("p"); p.textContent = "Paste the full HTTPS link, such as https://github.com/you/project. This checker does not upload or clone your code.";
      d.appendChild(h); d.appendChild(p); result.appendChild(d);
      document.getElementById("repoUrl").focus();
      return;
    }
    if (framework === "other") {
      renderWait("Not a fit for v1 — yet.", "The founding pilot is limited to Vite / React and static Next.js projects so repairs stay predictable and verifiable.");
      return;
    }
    // DB / auth / secret rejection — BEFORE checkout, by design.
    if (services !== "static") {
      renderWait("Rejected before checkout — by design.", "Projects that need a database, user accounts / auth, private secrets, or a persistent backend are out of scope for v1. You will not be asked to pay for an out-of-scope repo, and no charge is taken here.");
      return;
    }
    var signal = findBlockSignal(description + " " + projectName);
    if (signal) {
      renderWait("Rejected before checkout — by design.", "Your description mentions \u201C" + signal + "\u201D, which suggests a database, auth, secret, or backend requirement. Those are out of scope for v1, so we stop here — before any payment — rather than charging and refunding later.", "If this looks wrong — for example, the word is used in a different sense — email support@branchtobrowser.com with your repo link and we will review it manually instead of stopping here.");
      return;
    }
    if (!ownsRepo || !noSecrets) {
      renderWait("Two confirmations needed.", "Please confirm you own the repo (or have permission to submit it) and that it contains no secrets. We never want passwords, tokens, or keys — in the repo or in this form.");
      return;
    }
    renderFit({ repo: repo, projectName: projectName, email: email, framework: framework, description: description });
  });
})();
