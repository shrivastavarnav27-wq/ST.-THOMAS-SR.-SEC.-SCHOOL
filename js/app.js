let generatedOTP = "";
let currentRole = "student";

function switchLoginTab(role) {
  currentRole = role;
  document.querySelectorAll(".tab-btn").forEach((b, i) => {
    b.classList.toggle("active", ["student", "staff", "admin"][i] === role);
  });
  ["student", "staff", "admin"].forEach(r => {
    document.getElementById(`form-${r}`).classList.toggle("hidden", r !== role);
  });
}

function sendOTP() {
  const mobile = document.getElementById("student-mobile").value.trim();
  if (mobile.length !== 10) return alert("Enter a valid 10-digit registered mobile number.");
  generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
  document.getElementById("otp-section").classList.remove("hidden");
  document.getElementById("otp-hint").innerText = `SMS Gateway OTP for +91-${mobile}: ${generatedOTP}`;
  document.getElementById("student-otp").value = generatedOTP;
}

function verifyStudentOTP(e) {
  e.preventDefault();
  if (document.getElementById("student-otp").value !== generatedOTP) return alert("Invalid OTP.");
  launchPortal("student", SCHOOL_DATA.studentFee.studentName);
}

function loginWithPassword(e, role) {
  e.preventDefault();
  const label = role === "admin" ? document.getElementById("admin-desk").value : "Faculty Member (Class VII)";
  launchPortal(role, label);
}

function launchPortal(role, userLabel) {
  currentRole = role;
  document.getElementById("login-view").classList.add("hidden");
  document.getElementById("portal-view").classList.remove("hidden");
  document.getElementById("user-badge").innerText = `${role.toUpperCase()} PORTAL • ${userLabel}`;

  const nav = document.getElementById("sidebar-nav");
  nav.innerHTML = PORTAL_ROUTES[role]
    .map((route, idx) => `<button class="nav-item ${idx === 0 ? "active" : ""}" onclick="renderPage('${route.id}', this)">${route.label}</button>`)
    .join("");

  renderPage(PORTAL_ROUTES[role][0].id);
}

function renderPage(pageId, btnEl) {
  if (btnEl) {
    document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
    btnEl.classList.add("active");
  }
  const container = document.getElementById("page-container");
  const title = document.getElementById("page-title");

  if (pageId === "fees") {
    title.innerText = "Fees & Accounts Ledger";
    const fee = SCHOOL_DATA.studentFee;
    container.innerHTML = `
      <div class="stat-grid">
        <div class="glass-card card-pad">
          <small>Payable Balance</small>
          <h2 style="font-size:2rem; margin:0.4rem 0;">₹${fee.dueAmount.toLocaleString("en-IN")}</h2>
          <span>Due Date: <strong>${fee.dueDate}</strong> (${fee.status})</span>
        </div>
        <div class="glass-card card-pad">
          <small>Fee Breakdown</small>
          ${fee.breakdown.map(b => `<p style="margin-top:0.4rem;">${b.head}: <strong>₹${b.amount}</strong></p>`).join("")}
          ${fee.dueAmount > 0 ? `<button class="btn-primary" style="margin-top:1rem;" onclick="paySchoolFee()">Pay Online Now (UPI / Card)</button>` : `<p style="color:#4ade80; margin-top:1rem;">✓ Fee Cleared — Digital Receipt Generated</p>`}
        </div>
      </div>`;
  } else if (pageId === "assignments") {
    title.innerText = "Class Assignments";
    container.innerHTML = SCHOOL_DATA.assignments.map(a => `
      <div class="glass-card card-pad">
        <h4>${a.subject}: ${a.title}</h4>
        <p style="color:var(--text-muted); margin-top:0.3rem;">Submission Deadline: ${a.due}</p>
      </div>`).join("");
  } else if (pageId === "leave") {
    title.innerText = "Apply for Leave";
    container.innerHTML = `
      <form class="glass-card card-pad auth-form" onsubmit="event.preventDefault(); alert('Leave request submitted to Class Teacher & Coordinator Mrs. Kshitija Tibrewal.');">
        <label>Leave Date</label><input type="date" required />
        <label>Reason</label><input type="text" placeholder="Medical / Family function..." required />
        <button class="btn-primary" type="submit">Submit Leave Application</button>
      </form>`;
  } else if (pageId === "tests") {
    title.innerText = "Daily Tests & Results";
    container.innerHTML = SCHOOL_DATA.dailyTests.map(t => `
      <div class="glass-card card-pad">
        <h4>${t.subject} — ${t.topic}</h4>
        <p>Date: ${t.date} | Marks Obtained: <strong>${t.score}</strong></p>
      </div>`).join("");
  } else {
    title.innerText = pageId.toUpperCase() + " MODULE";
    container.innerHTML = `<div class="glass-card card-pad"><h4>Active Workspace: ${pageId.toUpperCase()}</h4><p style="color:var(--text-muted); margin-top:0.5rem;">Connected to ${SCHOOL_DATA.name} live state.</p></div>`;
  }
}

function paySchoolFee() {
  SCHOOL_DATA.studentFee.dueAmount = 0;
  SCHOOL_DATA.studentFee.status = "Paid via UPI";
  renderPage("fees");
}

function logout() {
  document.getElementById("portal-view").classList.add("hidden");
  document.getElementById("login-view").classList.remove("hidden");
}
