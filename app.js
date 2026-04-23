/* ============================================================
   MASITHUTHUKE BANK — APPLICATION LOGIC
   Bank Customer Service Clerk | SAQA 110240
   ============================================================ */

/* ---- STATE ---- */
let learnerName = "";
let learnerID = "";
let timerInterval = null;
let timerSeconds = 15 * 60;   // 15 minutes
let timerStarted = false;
let timeUsed = 0;

let current = 0;
let completed = {};     // { scenarioIdx: { stepIdx: bool } }
let actionTriggered = {};  // { scenarioIdx: { key: bool } }

/* ============================================================
   REGISTRATION
   ============================================================ */
function startAssessment() {
  const nameInput = document.getElementById("learner-name").value.trim();
  const idInput   = document.getElementById("learner-id").value.trim();
  const errEl     = document.getElementById("reg-error");

  if (!nameInput) {
    errEl.textContent = "Please enter your full name.";
    errEl.classList.add("show");
    document.getElementById("learner-name").focus();
    return;
  }
  if (!/^\d{13}$/.test(idInput)) {
    errEl.textContent = "Please enter a valid 13-digit South African ID number.";
    errEl.classList.add("show");
    document.getElementById("learner-id").focus();
    return;
  }
  errEl.classList.remove("show");

  learnerName = nameInput;
  learnerID   = idInput;

  document.getElementById("topbar-name").textContent = learnerName;
  document.getElementById("topbar-id").textContent   = "ID: " + learnerID;

  document.getElementById("registration-overlay").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");

  startTimer();
  loadScenario(0);
}

/* Allow pressing Enter in the ID field */
document.getElementById("learner-id").addEventListener("keydown", function(e) {
  if (e.key === "Enter") startAssessment();
});
document.getElementById("learner-name").addEventListener("keydown", function(e) {
  if (e.key === "Enter") document.getElementById("learner-id").focus();
});

/* ============================================================
   TIMER
   ============================================================ */
function startTimer() {
  timerStarted = true;
  timerSeconds = 15 * 60;
  timerInterval = setInterval(tickTimer, 1000);
}

function tickTimer() {
  timerSeconds--;
  timeUsed++;

  const mins = Math.floor(timerSeconds / 60);
  const secs = timerSeconds % 60;
  const display = String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
  const dispEl  = document.getElementById("timer-display");
  const barEl   = document.getElementById("timer-bar");

  dispEl.textContent = display;

  const pct = (timerSeconds / (15 * 60)) * 100;
  barEl.style.width = pct + "%";

  if (timerSeconds <= 60) {
    dispEl.className = "timer-display critical";
    barEl.className  = "timer-bar-fill critical";
  } else if (timerSeconds <= 180) {
    dispEl.className = "timer-display warning";
    barEl.className  = "timer-bar-fill warning";
  } else {
    dispEl.className = "timer-display";
    barEl.className  = "timer-bar-fill";
  }

  if (timerSeconds <= 0) {
    clearInterval(timerInterval);
    dispEl.textContent = "00:00";
    completeAssessment(true);
  }
}

function formatTimeUsed(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return m + " min " + s + " sec";
}

/* ============================================================
   COMPLETE / RESULTS
   ============================================================ */
function completeAssessment(autoEnded) {
  if (timerInterval) clearInterval(timerInterval);

  const totalSteps = scenarios.reduce((sum, s) => sum + s.steps.length, 0);
  let doneSteps = 0;
  scenarios.forEach((s, idx) => {
    if (completed[idx]) {
      doneSteps += Object.values(completed[idx]).filter(Boolean).length;
    }
  });

  const pct = Math.round((doneSteps / totalSteps) * 100);
  const pass = pct >= 70;

  /* Header */
  document.getElementById("results-learner-name").textContent = learnerName;
  document.getElementById("results-learner-id").textContent = "ID: " + learnerID;

  /* Circle */
  const circumference = 326.73;
  const ring = document.getElementById("score-ring");
  const offset = circumference - (pct / 100) * circumference;
  ring.style.strokeDashoffset = offset;
  ring.className = pass ? "score-ring" : "score-ring fail";

  document.getElementById("score-pct").textContent = pct + "%";
  const verdict = document.getElementById("score-verdict");
  verdict.textContent = pass ? "COMPETENT" : "NOT YET COMPETENT";
  verdict.className = pass ? "pass" : "fail";

  /* Meta */
  document.getElementById("meta-done").textContent = doneSteps + " / " + totalSteps;
  document.getElementById("meta-time").textContent = formatTimeUsed(timeUsed);
  document.getElementById("meta-date").textContent = new Date().toLocaleDateString("en-ZA", { day:"2-digit", month:"long", year:"numeric" });

  /* Breakdown table */
  let tableHTML = `<table class="breakdown-table">
    <thead>
      <tr>
        <th>Scenario</th>
        <th>Steps done</th>
        <th>Score</th>
        <th>Result</th>
      </tr>
    </thead>
    <tbody>`;

  scenarios.forEach((s, idx) => {
    const total = s.steps.length;
    const done  = completed[idx] ? Object.values(completed[idx]).filter(Boolean).length : 0;
    const sPct  = Math.round((done / total) * 100);
    const sPass = sPct >= 70;
    const barClass = sPct >= 70 ? "" : sPct >= 50 ? "mid" : "low";
    tableHTML += `<tr>
      <td>${s.title.replace("Scenario ", "")}</td>
      <td>${done} / ${total}</td>
      <td>
        <div class="pct-bar-wrap">
          <div class="pct-bar-track"><div class="pct-bar-fill ${barClass}" style="width:${sPct}%"></div></div>
          <span class="pct-label">${sPct}%</span>
        </div>
      </td>
      <td><span class="verdict-pill ${sPass ? "pass" : "fail"}">${sPass ? "Pass" : "Fail"}</span></td>
    </tr>`;
  });

  tableHTML += `<tr class="total-row">
    <td>Overall</td>
    <td>${doneSteps} / ${totalSteps}</td>
    <td>
      <div class="pct-bar-wrap">
        <div class="pct-bar-track"><div class="pct-bar-fill ${pass ? "" : "low"}" style="width:${pct}%"></div></div>
        <span class="pct-label">${pct}%</span>
      </div>
    </td>
    <td><span class="verdict-pill ${pass ? "pass" : "fail"}">${pass ? "Competent" : "Not yet"}</span></td>
  </tr></tbody></table>`;

  document.getElementById("breakdown-table").innerHTML = tableHTML;

  /* Store result for Firebase */
  window._lastResult = {
    learnerName, learnerID,
    score: pct,
    stepsCompleted: doneSteps,
    totalSteps,
    timeUsed,
    pass,
    date: new Date().toISOString(),
    scenarioScores: scenarios.map((s, idx) => {
      const total = s.steps.length;
      const done  = completed[idx] ? Object.values(completed[idx]).filter(Boolean).length : 0;
      return { title: s.title, done, total, pct: Math.round((done/total)*100) };
    })
  };

  document.getElementById("results-overlay").classList.remove("hidden");
}

/* ============================================================
   FIREBASE INTEGRATION
   ============================================================
   TO ACTIVATE FIREBASE:
   1. Create a Firebase project at https://console.firebase.google.com
   2. Add a Firestore database (start in test mode for development)
   3. Install the Firebase SDK or use the CDN (add to index.html):
      <script src="https://www.gstatic.com/firebasejs/10.x.x/firebase-app-compat.js"></script>
      <script src="https://www.gstatic.com/firebasejs/10.x.x/firebase-firestore-compat.js"></script>
   4. Replace the firebaseConfig values below with your project's config
   5. Uncomment the Firebase code in saveToFirebase()
   ============================================================ */

/* UNCOMMENT AND FILL IN YOUR FIREBASE CONFIG:

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

*/

async function saveToFirebase() {
  const statusEl = document.getElementById("firebase-status");
  const result   = window._lastResult;

  /* ---- UNCOMMENT THIS BLOCK ONCE FIREBASE IS CONFIGURED ----
  try {
    statusEl.className = "firebase-status info";
    statusEl.textContent = "Saving to database...";

    await db.collection("assessmentResults").add({
      ...result,
      savedAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    statusEl.className = "firebase-status success";
    statusEl.textContent = "✓ Result saved successfully for " + result.learnerName + ". The assessor can view all 18 results in the Firebase console.";
    document.getElementById("firebase-save-btn").textContent = "Saved ✓";
    document.getElementById("firebase-save-btn").disabled = true;
  } catch (err) {
    statusEl.className = "firebase-status error";
    statusEl.textContent = "Error saving to database: " + err.message;
  }
  ---- END FIREBASE BLOCK ---- */

  /* DEMO MESSAGE — remove this once Firebase is configured */
  statusEl.className = "firebase-status info";
  statusEl.textContent = "ℹ Firebase is not yet configured. See the setup instructions in js/app.js (lines 130–170). Once connected, results for all 18 learners will save automatically here.";
}

/* ============================================================
   RESET FOR NEXT LEARNER
   ============================================================ */
function resetAssessment() {
  completed = {};
  actionTriggered = {};
  timeUsed = 0;
  timerSeconds = 15 * 60;
  learnerName = "";
  learnerID = "";
  timerStarted = false;

  if (timerInterval) clearInterval(timerInterval);

  document.getElementById("learner-name").value = "";
  document.getElementById("learner-id").value = "";
  document.getElementById("reg-error").classList.remove("show");
  document.getElementById("results-overlay").classList.add("hidden");
  document.getElementById("app").classList.add("hidden");
  document.getElementById("registration-overlay").classList.remove("hidden");
  document.getElementById("firebase-status").className = "firebase-status";
  document.getElementById("firebase-save-btn").textContent = "Save to database";
  document.getElementById("firebase-save-btn").disabled = false;

  document.getElementById("timer-display").textContent = "15:00";
  document.getElementById("timer-display").className = "timer-display";
  document.getElementById("timer-bar").style.width = "100%";
  document.getElementById("timer-bar").className = "timer-bar-fill";

  document.querySelectorAll(".scenario-btn").forEach(b => b.classList.remove("done"));
  document.getElementById("sidebar-pbar").style.width = "0%";
  document.getElementById("sidebar-pbar-text").textContent = "0%";

  document.getElementById("learner-name").focus();
}

/* ============================================================
   SCENARIO LOADING
   ============================================================ */
function loadScenario(idx) {
  current = idx;
  if (!completed[idx])       completed[idx] = {};
  if (!actionTriggered[idx]) actionTriggered[idx] = {};

  const s = scenarios[idx];

  document.querySelectorAll(".scenario-btn").forEach((b, i) => {
    b.classList.toggle("active", i === idx);
  });

  document.getElementById("ws-title").textContent = s.title;
  document.getElementById("ws-desc").textContent  = s.desc;

  const badge = document.getElementById("ws-badge");
  badge.innerHTML = `<span class="badge ${s.badgeType === "danger" ? "danger" : s.badgeType === "warn" ? "warn" : ""}">${s.badge}</span>`;

  renderLeft(s);
  renderChecklist(s, idx);
  renderActions(s, idx);

  const statusEl = document.getElementById("status-msg");
  statusEl.className = "status-msg";
  document.getElementById("tips-box").textContent = s.tips;
}

/* ============================================================
   LEFT PANEL RENDERING
   ============================================================ */
function renderLeft(s) {
  let html = "";

  /* Customer profile */
  html += `<div class="card">
    <div class="card-title">Customer profile</div>
    <div class="customer-row">
      <div class="avatar ${s.customer.avClass}">${s.customer.initials}</div>
      <div>
        <div class="cust-name">${s.customer.name}</div>
        <div class="cust-meta">${s.customer.type}${s.customer.age ? " · Age " + s.customer.age : ""}</div>
      </div>
    </div>
    <div class="field-grid">
      <div><div class="field-label">ID Number</div><div class="field-val">${s.customer.id}</div></div>
      <div><div class="field-label">Employer</div><div class="field-val">${s.customer.employer}</div></div>
      <div><div class="field-label">Phone</div><div class="field-val">${s.customer.phone}</div></div>
      <div><div class="field-label">Email</div><div class="field-val">${s.customer.email}</div></div>
    </div>
  </div>`;

  /* Accounts */
  if (s.accounts && s.accounts.length > 0) {
    html += `<div class="card"><div class="card-title">Account(s)</div>`;
    s.accounts.forEach(a => {
      html += `<div class="doc-row">
        <span>${a.type}<br><span style="font-size:11px;color:var(--text-hint)">${a.number}</span></span>
        <span class="doc-status ok" style="text-align:right">${a.balance}</span>
      </div>`;
    });
    html += `</div>`;
  }

  /* Transactions */
  if (s.txns && s.txns.length > 0) {
    html += `<div class="card"><div class="card-title">Recent transactions</div>`;
    s.txns.forEach(t => {
      html += `<div class="tx-row${t.flag ? " highlight" : ""}">
        <div>
          <div class="tx-desc">${t.desc}</div>
          <div class="tx-date">${t.date}</div>
        </div>
        <div class="tx-amt ${t.type}">${t.amt}</div>
      </div>`;
    });
    html += `</div>`;
  }

  /* KYC Documents */
  if (s.docs && s.docs.length > 0) {
    html += `<div class="card"><div class="card-title">KYC / Documents</div>`;
    s.docs.forEach(d => {
      html += `<div class="doc-row">
        <span>${d.name}</span>
        <span class="doc-status ${d.status}">${d.status === "ok" ? "✓ Present" : d.status === "missing" ? "✗ Missing" : "⏳ Pending"}</span>
      </div>`;
    });
    html += `</div>`;
  }

  /* Products */
  if (s.products) {
    html += `<div class="card"><div class="card-title">Business products catalogue</div>
      <div class="products-grid">`;
    s.products.forEach(p => {
      html += `<div class="prod-card">
        <div class="prod-name">${p.name}</div>
        <div class="prod-feat">${p.feats}</div>
      </div>`;
    });
    html += `</div></div>`;
  }

  /* Signature comparison */
  if (s.sigs) {
    html += `<div class="card"><div class="card-title">Signature comparison</div>
      <div class="sig-compare">
        <div class="sig-box">
          <div class="sig-label">Withdrawal slip</div>
          <div class="sig-img">J. Smith</div>
          <div class="sig-match mismatch">⚠ Irregular</div>
        </div>
        <div class="sig-box">
          <div class="sig-label">Profile record</div>
          <div class="sig-img" style="font-family:Georgia,serif">J. Smythe</div>
          <div class="sig-match" style="color:var(--text-hint)">On file</div>
        </div>
      </div>
    </div>`;
  }

  /* Notes area for portal scenario */
  if (s.portal) {
    html += `<div class="card">
      <div class="card-title">Notes — customer interaction record</div>
      <textarea class="note-area" placeholder="Record key details about this customer interaction here..."></textarea>
    </div>`;
  }

  document.getElementById("left-panel").innerHTML = html;
}

/* ============================================================
   CHECKLIST
   ============================================================ */
function renderChecklist(s, idx) {
  let html = "";
  s.steps.forEach((step, i) => {
    const checked = !!(completed[idx] && completed[idx][i]);
    html += `<div class="step">
      <div class="step-box${checked ? " checked" : ""}" onclick="toggleStep(${idx}, ${i})">${checked ? "✓" : ""}</div>
      <div class="step-text${checked ? " done" : ""}">${step}</div>
    </div>`;
  });
  document.getElementById("checklist").innerHTML = html;
  updateProgress(s, idx);
  updateSidebarProgress();
}

function toggleStep(idx, stepIdx) {
  if (!completed[idx]) completed[idx] = {};
  completed[idx][stepIdx] = !completed[idx][stepIdx];
  const s = scenarios[idx];
  renderChecklist(s, idx);

  /* Mark scenario as done in sidebar */
  const total = s.steps.length;
  const done  = Object.values(completed[idx]).filter(Boolean).length;
  const btnNumEl = document.getElementById("snum-" + idx);
  if (done === total) {
    document.getElementById("btn-" + idx).classList.add("done");
  } else {
    document.getElementById("btn-" + idx).classList.remove("done");
  }
}

function updateProgress(s, idx) {
  const total = s.steps.length;
  const done  = completed[idx] ? Object.values(completed[idx]).filter(Boolean).length : 0;
  const pct   = total > 0 ? Math.round((done / total) * 100) : 0;
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("score-text").textContent = done + " / " + total + " steps";
}

function updateSidebarProgress() {
  const totalSteps = scenarios.reduce((sum, s) => sum + s.steps.length, 0);
  let doneSteps = 0;
  scenarios.forEach((s, idx) => {
    if (completed[idx]) {
      doneSteps += Object.values(completed[idx]).filter(Boolean).length;
    }
  });
  const pct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;
  document.getElementById("sidebar-pbar").style.width = pct + "%";
  document.getElementById("sidebar-pbar-text").textContent = pct + "%";
}

/* ============================================================
   ACTIONS
   ============================================================ */
function renderActions(s, idx) {
  let html = "";
  s.actions.forEach(a => {
    const triggered = !!(actionTriggered[idx] && actionTriggered[idx][a.key]);
    const dangerClass = a.type === "danger" ? " danger-action" : "";
    const triggeredClass = triggered ? " triggered" : "";
    const msgEncoded = encodeURIComponent(a.msg);
    html += `<button class="action-btn${triggeredClass}${dangerClass}" onclick="triggerAction(${idx},'${a.key}','${a.type}','${msgEncoded}')">${a.label}</button>`;
  });
  document.getElementById("actions").innerHTML = html;
}

function triggerAction(idx, key, type, msgEncoded) {
  if (!actionTriggered[idx]) actionTriggered[idx] = {};
  actionTriggered[idx][key] = true;
  renderActions(scenarios[idx], idx);

  const msg  = decodeURIComponent(msgEncoded);
  const el   = document.getElementById("status-msg");
  el.textContent = msg;
  el.className = "status-msg show " + type;

  clearTimeout(el._timeout);
  el._timeout = setTimeout(() => { el.className = "status-msg"; }, 7000);
}