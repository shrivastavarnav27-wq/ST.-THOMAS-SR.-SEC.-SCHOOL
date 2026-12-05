const SCHOOL_DATA = {
  name: "ST. THOMAS' SENIOR SECONDARY SCHOOL",
  location: "Gyanpur, Bhadohi (U.P.)",
  principal: "PHILLIP PAULSON",
  coordinator: "MRS. KSHITIJA TIBREWAL",
  studentFee: {
    studentName: "Aarav Verma (Class VII-A)",
    rollNo: "ST-2026-0714",
    dueAmount: 14500,
    dueDate: "15 Dec 2026",
    status: "Pending",
    breakdown: [
      { head: "Term-III Tuition Fee", amount: 10500 },
      { head: "Computer & Robotics Lab", amount: 2200 },
      { head: "Annual Examination Fee", amount: 1800 }
    ]
  },
  assignments: [
    { subject: "Mathematics", title: "Algebraic Expressions Worksheet 4", due: "08 Dec 2026" },
    { subject: "Computer Science", title: "HTML5 & CSS Glass Card Layout", due: "10 Dec 2026" }
  ],
  dailyTests: [
    { date: "03 Dec 2026", subject: "Science", topic: "Light & Reflection", score: "19 / 20" },
    { date: "01 Dec 2026", subject: "English", topic: "Active & Passive Voice", score: "18 / 20" }
  ]
};

const PORTAL_ROUTES = {
  student: [
    { id: "fees", label: "Fees & Accounts" },
    { id: "assignments", label: "Assignments" },
    { id: "leave", label: "Apply for Leave" },
    { id: "tests", label: "Daily Tests & Results" }
  ],
  staff: [
    { id: "attendance", label: "60-Sec Attendance" },
    { id: "publish", label: "Post Assignments & Tests" },
    { id: "leaves", label: "Student Leave Queue" }
  ],
  admin: [
    { id: "accounts", label: "Fee & Accounts Ledger" },
    { id: "executive", label: "Principal & Coordinator Desk" },
    { id: "reception", label: "Reception & Admissions" }
  ]
};
