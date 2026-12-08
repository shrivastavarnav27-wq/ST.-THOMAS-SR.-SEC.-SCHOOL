"use client";

import { useState } from "react";

type Role = "student" | "staff" | "admin";

const roleDetails: Record<Role, { label: string; title: string; description: string; identity: string; placeholder: string; button: string }> = {
  student: {
    label: "STUDENT ACCESS",
    title: "Welcome back.",
    description: "Sign in to your student workspace.",
    identity: "Registered mobile number",
    placeholder: "+91 00000 00000",
    button: "Request one-time password"
  },
  staff: {
    label: "STAFF ACCESS",
    title: "Your staff workspace.",
    description: "Secure access for teachers and school staff.",
    identity: "Staff ID or school email",
    placeholder: "Enter your staff ID",
    button: "Continue to secure sign-in"
  },
  admin: {
    label: "ADMINISTRATION",
    title: "Administrative access.",
    description: "For authorised school administrators.",
    identity: "School account ID",
    placeholder: "Enter your account ID",
    button: "Continue to secure sign-in"
  }
};

export default function HomePage() {
  const [role, setRole] = useState<Role>("student");
  const [notice, setNotice] = useState("Preview only: no OTP or login request will be sent.");
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const details = roleDetails[role];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Prototype only. No login or OTP was attempted. A secure, approved backend is required before launch.");
  }

  return (
    <>
      <div className="ambient ambientOne" />
      <div className="ambient ambientTwo" />
      <header className="topbar">
        <a className="brand" href="#" aria-label="St Thomas Digital Campus home">
          <span className="brandMark">ST</span>
          <span><b>ST. THOMAS&apos;</b><small>Digital Campus · Proposal</small></span>
        </a>
        <nav><a href="#platform">Platform</a><a href="#leadership">Leadership</a><a href="/portal">Open portal pages</a></nav>
        <a className="outlineLink" href="/portal">Open portal ↗</a>
      </header>

      <main>
        <section className="hero shell">
          <div className="heroCopy">
            <div className="eyebrow"><span className="pulse" /> THE PROPOSED DIGITAL CAMPUS</div>
            <h1>One campus.<br /><span>One connected</span><br />experience.</h1>
            <p>A modern school management platform designed to bring students, teachers, parents and school administration together in one secure place.</p>
            <div className="actions"><a className="primaryButton" href="/portal">Explore working pages <span>→</span></a><a className="quietButton" href="#platform">Discover features</a></div>
            <div className="microTrust">◇ Security-first architecture · Designed for every screen</div>
          </div>
          <div className="previewWrap">
            <div className="preview glass">
              <div className="windowHead"><span>● ● ●</span> STUDENT OVERVIEW <em>PREVIEW</em></div>
              <div className="welcome"><div><small>WELCOME TO YOUR CAMPUS</small><h2>Your day,<br />at a glance.</h2></div><div className="avatar">ST</div></div>
              <div className="statGrid"><div><small>ATTENDANCE</small><b>—</b><span>Awaiting approved data</span></div><div><small>ASSIGNMENTS</small><b>—</b><span>Your learning space</span></div></div>
              <div className="previewRow"><span>▤</span><div><b>Class timetable</b><small>Your daily schedule</small></div><i>↗</i></div>
              <div className="previewRow"><span>◇</span><div><b>Notices & updates</b><small>School announcements</small></div><i>↗</i></div>
              <div className="previewFoot">● Prototype preview · No student data connected</div>
            </div>
            <div className="floatTag tagTop">✦ Connected campus</div>
            <div className="floatTag tagBottom">⌁ Built with security in mind</div>
          </div>
        </section>

        <section className="community shell"><span>DESIGNED FOR THE SCHOOL COMMUNITY</span><b>STUDENTS</b><i /> <b>TEACHERS</b><i /> <b>ADMINISTRATION</b><i /> <b>PARENTS</b></section>

        <section className="section shell" id="platform">
          <div className="sectionHeading"><div className="eyebrow">A UNIFIED SCHOOL WORKSPACE</div><h2>Everything important.<br /><span>In one place.</span></h2><p>Planned modules for everyday school operations, with access controlled by each person&apos;s role.</p></div>
          <div className="featureGrid">
            <article className="feature glass"><div className="featureIcon">▦</div><h3>Academic life</h3><p>Attendance, homework, assignments, timetable, examinations and results.</p><small>01 / LEARNING</small></article>
            <article className="feature glass"><div className="featureIcon violet">◈</div><h3>School communication</h3><p>Notices, school calendar, messages, leave requests and notifications.</p><small>02 / CONNECT</small></article>
            <article className="feature glass"><div className="featureIcon mint">₹</div><h3>Fees & accounts</h3><p>Fee records, payment status, receipts and restricted finance workflows.</p><small>03 / FINANCE</small></article>
            <article className="feature glass"><div className="featureIcon pink">⌂</div><h3>School operations</h3><p>Admissions, staff attendance, library, transport and administration reports.</p><small>04 / OPERATIONS</small></article>
          </div>
        </section>

        <section className="leadership shell section" id="leadership">
          <div><div className="eyebrow">SCHOOL LEADERSHIP</div><h2>Built around the<br /><span>school community.</span></h2><p>A proposed platform for St. Thomas&apos; School, with clear role boundaries and administrative oversight.</p></div>
          <div className="leaders">
            <article className="leader glass"><span>✦</span><div><small>PRINCIPAL</small><b>Philip Paulson</b><p>School leadership</p></div></article>
            <article className="leader glass"><span className="violetText">◇</span><div><small>COORDINATOR</small><b>Mrs. Kshitija Tibrewal</b><p>Academic coordination</p></div></article>
            <article className="leader glass"><span className="mintText">⌁</span><div><small>CLASS 7-B TEACHER</small><b>Mr. Amit Pandey</b><p>Classroom coordination</p></div></article>
          </div>
        </section>

        <section className="section shell" id="portal">
          <div className="sectionHeading"><div className="eyebrow">PORTAL ACCESS</div><h2>A dedicated space<br /><span>for every role.</span></h2><p>Choose a portal to preview its planned sign-in experience. Authentication is not connected in this prototype.</p></div>
          <div className="portalLayout">
            <div className="rolePanel glass">
              <button className={role === "student" ? "role active" : "role"} onClick={() => { setRole("student"); setNotice(roleDetails.student.description + " Prototype only."); }}><span>♙</span><div><b>Student portal</b><small>Name + registered mobile + OTP</small></div><i>→</i></button>
              <button className={role === "staff" ? "role active" : "role"} onClick={() => { setRole("staff"); setNotice("Preview only: staff authentication is not connected."); }}><span>▣</span><div><b>Teacher & staff</b><small>Staff account + secure sign-in</small></div><i>→</i></button>
              <button className={role === "admin" ? "role active" : "role"} onClick={() => { setRole("admin"); setNotice("Preview only: admin authentication is not connected."); }}><span>⌘</span><div><b>Administration</b><small>Principal, VP, accounts & reception</small></div><i>→</i></button>
              <div className="securityNote">◇ <p><b>Protected by design</b><small>Role permissions and server-side authentication are required before launch.</small></p></div>
            </div>
            <div className="loginPanel glass">
              <div className="loginHeading"><div><small>{details.label}</small><h3>{details.title}</h3><p>{details.description}</p></div><span>⌑</span></div>
              <form onSubmit={handleSubmit}>
                {role === "student" && <label>Student name<input autoComplete="name" placeholder="Enter your registered name" /></label>}
                <label>{details.identity}<input autoComplete={role === "student" ? "tel" : "username"} placeholder={details.placeholder} /></label>
                {role !== "student" && <label>Password<input type="password" autoComplete="current-password" placeholder="Enter your password" /></label>}
                {role === "admin" && <label>Administration role<select><option>Principal</option><option>Vice Principal</option><option>Accountant</option><option>Receptionist</option></select></label>}
                <button className="primaryButton submit" type="submit">{details.button} <span>→</span></button>
              </form>
              <p className="status" role="status" aria-live="polite">{notice}</p>
              <div className="prototypeLabel">PROTOTYPE MODE</div>
              <button className="quietButton dashboardButton" onClick={() => setDashboardOpen(true)}>View sample dashboard ↗</button>
              <p className="privacy">Do not enter real student details. This public prototype does not store or transmit form data.</p>
            </div>
          </div>
        </section>

        <section className="closing shell glass"><div><div className="eyebrow">THE NEXT CHAPTER</div><h2>A smarter campus<br /><span>starts with a secure foundation.</span></h2><p>Prototype first. School review next. Production only after formal approval.</p></div><a className="primaryButton" href="https://github.com/shrivastavarnav27-wq/ST.-THOMAS-SR.-SEC.-SCHOOL">View project repository ↗</a></section>
      </main>

      <footer className="shell"><div className="brand"><span className="brandMark">ST</span><span><b>ST. THOMAS&apos;</b><small>Proposed Digital Campus</small></span></div><span>Concept prototype · Not an official school service</span><span>© 2026 · Project preview</span></footer>

      {dashboardOpen && <div className="modalBackdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setDashboardOpen(false); }}><section className="modal glass" role="dialog" aria-modal="true" aria-labelledby="dashboardTitle"><button className="close" onClick={() => setDashboardOpen(false)} aria-label="Close dashboard">×</button><div className="eyebrow">SAMPLE WORKSPACE · FICTIONAL DATA ONLY</div><h2 id="dashboardTitle">{role === "admin" ? "Administration dashboard" : role === "staff" ? "Staff dashboard" : "Student dashboard"}</h2><p className="muted">Visual preview only. No real records are connected.</p><div className="statGrid modalStats"><div><small>ATTENDANCE</small><b>—</b><span>Awaiting approved data</span></div><div><small>HOMEWORK</small><b>—</b><span>No records loaded</span></div></div><div className="modalLinks"><p>▤ <span><b>Timetable</b><small>Daily class schedule</small></span></p><p>◇ <span><b>Notices</b><small>School announcements</small></span></p><p>⌂ <span><b>My profile</b><small>Available after secure sign-in</small></span></p></div><p className="privacy">Sample interface only — no marks, attendance, fees or personal records are displayed.</p></section></div>}
    </>
  );
}
