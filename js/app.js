(() => {
  "use strict";
  const roleCopy = {
    student: { kicker: "STUDENT ACCESS", title: "Welcome back.", desc: "Sign in to your student workspace.", name: true, identityLabel: "Registered mobile number", identityHint: "+91 00000 00000", password: false, desk: false, button: "Request one-time password", status: "Preview only: no OTP or login request will be sent." },
    staff: { kicker: "STAFF ACCESS", title: "Your staff workspace.", desc: "Secure access for teachers and school staff.", name: false, identityLabel: "Staff ID or school email", identityHint: "Enter your staff ID", password: true, desk: false, button: "Continue to secure sign-in", status: "Preview only: staff authentication is not connected." },
    admin: { kicker: "ADMINISTRATION", title: "Administrative access.", desc: "Choose your authorised school role.", name: false, identityLabel: "School account ID", identityHint: "Enter your account ID", password: true, desk: true, button: "Continue to secure sign-in", status: "Preview only: admin authentication is not connected." }
  };
  const roles = Array.from(document.querySelectorAll(".role-option"));
  const byId = (id) => document.getElementById(id);
  let activeRole = "student";
  function chooseRole(role) {
    activeRole = role;
    const copy = roleCopy[role];
    roles.forEach((button) => button.classList.toggle("active", button.dataset.role === role));
    byId("form-kicker").textContent = copy.kicker;
    byId("form-title").textContent = copy.title;
    byId("form-desc").textContent = copy.desc;
    byId("name-field").classList.toggle("hidden", !copy.name);
    byId("password-field").classList.toggle("hidden", !copy.password);
    byId("desk-field").classList.toggle("hidden", !copy.desk);
    byId("mobile-label").textContent = copy.identityLabel;
    byId("identity").placeholder = copy.identityHint;
    byId("identity").value = "";
    byId("full-name").value = "";
    byId("password").value = "";
    byId("submit-login").innerHTML = copy.button + " <span>→</span>";
    byId("form-status").textContent = copy.status;
  }
  roles.forEach((button) => button.addEventListener("click", () => chooseRole(button.dataset.role)));
  byId("login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    byId("form-status").textContent = "This is a public UI prototype. No login or OTP was attempted. Backend authentication must be configured and security-tested before use.";
  });
  const modal = byId("dashboard-modal");
  byId("preview-dashboard").addEventListener("click", () => {
    byId("dashboard-title").textContent = activeRole === "admin" ? "Administration dashboard" : activeRole === "staff" ? "Staff dashboard" : "Student dashboard";
    modal.classList.remove("hidden");
    byId("close-dashboard").focus();
  });
  function closeModal() { modal.classList.add("hidden"); }
  byId("close-dashboard").addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });
})();