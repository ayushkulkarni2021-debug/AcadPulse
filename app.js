// SUPABASE CONFIGURATION

const SUPABASE_URL = "https://yacskxsxripbijftlqem.supabase.co";

const SUPABASE_KEY = "sb_publishable_zh15nZjzrA211DsedDoBYw_O6CYu1Td";

const db = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


console.log("AcadPulse Supabase initialized!");

async function testSupabaseConnection() {
    const { data, error } = await db
        .from("faculty")
        .select("*");

    if (error) {
        console.error("Supabase connection failed:", error.message);
    } else {
        console.log("Supabase connected successfully!");
        console.log("Faculty records:", data);
    }
}

testSupabaseConnection();

const STORAGE_KEY = "acadpulse_fms_v1";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TIME_SLOTS = [
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:15 - 12:15",
  "12:15 - 01:15",
  "02:00 - 04:00"
];

const DEFAULT_DATA = {
  faculty: [
    {
      id: "f1",
      empId: "FAC-101",
      name: "Dr. Rajeshwari Kulkarni",
      dept: "CSE",
      role: "Professor",
      email: "r.kulkarni@college.edu",
      specialization: "Machine Learning & Data Mining",
      maxHours: 18
    },
    {
      id: "f2",
      empId: "FAC-102",
      name: "Prof. Vikramaditya Rao",
      dept: "CSE",
      role: "Associate Professor",
      email: "v.rao@college.edu",
      specialization: "Operating Systems & Cloud",
      maxHours: 18
    },
    {
      id: "f3",
      empId: "FAC-103",
      name: "Dr. Meenakshi Sundaram",
      dept: "ECE",
      role: "Professor",
      email: "m.sundaram@college.edu",
      specialization: "VLSI Design & Embedded Systems",
      maxHours: 18
    },
    {
      id: "f4",
      empId: "FAC-104",
      name: "Prof. Karthikeya Hegde",
      dept: "MECH",
      role: "Assistant Professor",
      email: "k.hegde@college.edu",
      specialization: "Thermodynamics & Robotics",
      maxHours: 18
    },
    {
      id: "f5",
      empId: "FAC-105",
      name: "Dr. Shruti Deshpande",
      dept: "MATH",
      role: "Associate Professor",
      email: "s.deshpande@college.edu",
      specialization: "Discrete Mathematics & Linear Algebra",
      maxHours: 16
    }
  ],
  subjects: [
    { id: "s1", code: "CS501", name: "Database Management Systems", dept: "CSE", sem: "Sem 5", type: "Theory", hours: 5, facultyId: "f1" },
    { id: "s2", code: "CS502", name: "Machine Learning Foundations", dept: "CSE", sem: "Sem 5", type: "Theory", hours: 6, facultyId: "f1" },
    { id: "s3", code: "CS503", name: "AI & ML Practical Lab", dept: "CSE", sem: "Sem 5", type: "Lab", hours: 8, facultyId: "f1" },
    { id: "s4", code: "CS301", name: "Operating Systems", dept: "CSE", sem: "Sem 3", type: "Theory", hours: 5, facultyId: "f2" },
    { id: "s5", code: "CS302", name: "Computer Networks", dept: "CSE", sem: "Sem 3", type: "Theory", hours: 6, facultyId: "f2" },
    { id: "s6", code: "CS705", name: "Generative AI & LLMs", dept: "CSE", sem: "Sem 7", type: "Elective", hours: 4, facultyId: "" },
    { id: "s7", code: "EC401", name: "Digital Signal Processing", dept: "ECE", sem: "Sem 5", type: "Theory", hours: 6, facultyId: "f3" },
    { id: "s8", code: "EC402", name: "VLSI Design Lab", dept: "ECE", sem: "Sem 5", type: "Lab", hours: 6, facultyId: "f3" },
    { id: "s9", code: "ME304", name: "Fluid Mechanics", dept: "MECH", sem: "Sem 3", type: "Theory", hours: 6, facultyId: "f4" },
    { id: "s10", code: "MA301", name: "Discrete Mathematical Structures", dept: "MATH", sem: "Sem 3", type: "Theory", hours: 8, facultyId: "f5" }
  ],
  schedule: [
    { id: "t1", day: "Mon", time: "09:00 - 10:00", subjectId: "s1", room: "LH-101" },
    { id: "t2", day: "Mon", time: "10:00 - 11:00", subjectId: "s4", room: "LH-102" },
    { id: "t3", day: "Tue", time: "11:15 - 12:15", subjectId: "s7", room: "EC-201" },
    { id: "t4", day: "Wed", time: "02:00 - 04:00", subjectId: "s3", room: "AI-Lab-1" },
    { id: "t5", day: "Thu", time: "09:00 - 10:00", subjectId: "s10", room: "LH-301" },
    { id: "t6", day: "Fri", time: "10:00 - 11:00", subjectId: "s9", room: "ME-105" }
  ]
};

let state = loadState();

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : structuredClone(DEFAULT_DATA);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.add("hidden"), 3000);
}

/* ---------- WORKLOAD CALCULATION ENGINE ---------- */
function getFacultyHours(facultyId) {
  return state.subjects
    .filter((s) => s.facultyId === facultyId)
    .reduce((sum, s) => sum + Number(s.hours || 0), 0);
}

function getLoadStatus(hours, maxHours = 18) {
  if (hours > maxHours) return { code: "OVERLOAD", label: "Overloaded", badge: "badge-high", bar: "high" };
  if (hours < 10) return { code: "UNDERLOAD", label: "Underloaded", badge: "badge-low", bar: "low" };
  return { code: "OPTIMAL", label: "Optimal Load", badge: "badge-ok", bar: "ok" };
}

/* ---------- NAVIGATION ---------- */
const VIEW_META = {
  dashboard: ["Dashboard & Workload Analytics", "Centralized overview of faculty capacity, subject allocation, and schedule health."],
  faculty: ["Faculty Profiles Directory", "Manage faculty records, academic specializations, and weekly hour limits."],
  subjects: ["Subjects & Course Allocation", "Assign courses to faculty and monitor live workload thresholds."],
  timetable: ["Weekly Timetable & Clash Detector", "Schedule lectures and labs with automated faculty & room conflict prevention."]
};

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const view = btn.dataset.view;
    document.querySelectorAll(".view-section").forEach((sec) => sec.classList.remove("active"));
    document.getElementById(`view-${view}`).classList.add("active");

    document.getElementById("pageTitle").textContent = VIEW_META[view][0];
    document.getElementById("pageSubtitle").textContent = VIEW_META[view][1];
    renderAll();
  });
});

/* ---------- RENDER DASHBOARD ---------- */
function renderDashboard() {
  const totalFac = state.faculty.length;
  const assignedSubs = state.subjects.filter((s) => s.facultyId).length;
  const totalSubs = state.subjects.length;
  const totalHours = state.faculty.reduce((acc, f) => acc + getFacultyHours(f.id), 0);
  const avgHours = totalFac ? (totalHours / totalFac).toFixed(1) : 0;
  const overloaded = state.faculty.filter((f) => getFacultyHours(f.id) > f.maxHours);

  document.getElementById("kpiGrid").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Active Faculty</div>
      <div class="kpi-value">${totalFac}</div>
      <div class="kpi-sub">Across 4 academic departments</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Subject Coverage</div>
      <div class="kpi-value">${assignedSubs} / ${totalSubs}</div>
      <div class="kpi-sub">${totalSubs - assignedSubs} course(s) awaiting assignment</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Avg Weekly Load</div>
      <div class="kpi-value">${avgHours} hrs</div>
      <div class="kpi-sub">Target benchmark: 14–18 hrs/wk</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Overload Alerts</div>
      <div class="kpi-value" style="color:${overloaded.length ? "var(--danger)" : "var(--success)"}">${overloaded.length}</div>
      <div class="kpi-sub">${overloaded.length ? "Exceeds max weekly cap" : "All faculty within safe limit"}</div>
    </div>
  `;

  // Department Bars
  const depts = ["CSE", "ECE", "MECH", "MATH"];
  document.getElementById("deptChartContainer").innerHTML = depts.map((dept) => {
    const deptFac = state.faculty.filter((f) => f.dept === dept);
    const hrs = deptFac.reduce((s, f) => s + getFacultyHours(f.id), 0);
    const cap = deptFac.reduce((s, f) => s + f.maxHours, 0) || 18;
    const pct = Math.min(100, Math.round((hrs / cap) * 100));
    return `
      <div>
        <div class="dept-row-top">
          <span>${dept} Department (${deptFac.length} Faculty)</span>
          <span>${hrs} / ${cap} hrs (${pct}%)</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${pct > 95 ? "high" : "ok"}" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join("");

  // Audit Alerts
  const alerts = [];
  overloaded.forEach((f) => {
    const hrs = getFacultyHours(f.id);
    alerts.push(`<div class="alert-item danger"><strong>Overload Warning:</strong> ${f.name} (${f.dept}) is assigned <strong>${hrs} hrs/wk</strong> (Limit: ${f.maxHours} hrs).</div>`);
  });
  state.subjects.filter((s) => !s.facultyId).forEach((s) => {
    alerts.push(`<div class="alert-item warning"><strong>Unassigned Course:</strong> ${s.code} – ${s.name} (${s.hours} hrs/wk) has no faculty mapped.</div>`);
  });
  if (!alerts.length) {
    alerts.push(`<div class="alert-item success"><strong>All Clear:</strong> No workload violations or unassigned courses detected.</div>`);
  }
  document.getElementById("auditAlertsList").innerHTML = alerts.join("");

  // Workload Matrix
  document.getElementById("workloadMatrix").innerHTML = state.faculty.map((f) => {
    const hrs = getFacultyHours(f.id);
    const status = getLoadStatus(hrs, f.maxHours);
    const pct = Math.min(100, Math.round((hrs / f.maxHours) * 100));
    return `
      <div class="matrix-item" onclick="openProfileModal('${f.id}')">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong>${f.name}</strong>
          <span class="badge ${status.badge}">${hrs}/${f.maxHours}h</span>
        </div>
        <div class="muted" style="margin-bottom:8px;">${f.dept} • ${f.role}</div>
        <div class="bar-track">
          <div class="bar-fill ${status.bar}" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }).join("");
}

/* ---------- RENDER FACULTY DIRECTORY ---------- */
function renderFaculty() {
  const q = document.getElementById("facultySearch").value.toLowerCase();
  const dept = document.getElementById("facultyDeptFilter").value;
  const load = document.getElementById("facultyLoadFilter").value;

  const filtered = state.faculty.filter((f) => {
    const hrs = getFacultyHours(f.id);
    const st = getLoadStatus(hrs, f.maxHours).code;
    const matchText = f.name.toLowerCase().includes(q) || f.empId.toLowerCase().includes(q) || f.specialization.toLowerCase().includes(q);
    const matchDept = dept === "ALL" || f.dept === dept;
    const matchLoad = load === "ALL" || st === load;
    return matchText && matchDept && matchLoad;
  });

  document.getElementById("facultyCardsGrid").innerHTML = filtered.map((f) => {
    const hrs = getFacultyHours(f.id);
    const status = getLoadStatus(hrs, f.maxHours);
    const initials = f.name.replace(/^Dr\.\s|^Prof\.\s/, "").split(" ").map((n) => n[0]).slice(0, 2).join("");
    const subCount = state.subjects.filter((s) => s.facultyId === f.id).length;

    return `
      <div class="faculty-card">
        <div class="fac-header">
          <div class="fac-title-wrap">
            <div class="fac-avatar">${initials}</div>
            <div>
              <h4>${f.name}</h4>
              <span class="muted">${f.empId} • ${f.role}</span>
            </div>
          </div>
          <span class="badge badge-dept">${f.dept}</span>
        </div>
        <div class="fac-meta">
          <span><strong>Specialization:</strong> ${f.specialization}</span>
          <span><strong>Email:</strong> ${f.email}</span>
          <span><strong>Allocated Courses:</strong> ${subCount} subject(s) • <strong>${hrs} / ${f.maxHours} hrs/wk</strong></span>
        </div>
        <div>
          <span class="badge ${status.badge}">${status.label}</span>
        </div>
        <div class="fac-actions">
          <button class="btn btn-secondary btn-sm" onclick="openProfileModal('${f.id}')">View Schedule</button>
          <button class="btn btn-secondary btn-sm" onclick="editFaculty('${f.id}')">Edit</button>
          <button class="btn btn-danger-outline" onclick="deleteFaculty('${f.id}')">Delete</button>
        </div>
      </div>
    `;
  }).join("") || `<p class="muted">No faculty profiles match your current filters.</p>`;
}

/* ---------- RENDER SUBJECTS TABLE ---------- */
function renderSubjects() {
  const q = document.getElementById("subjectSearch").value.toLowerCase();
  const dept = document.getElementById("subjectDeptFilter").value;

  const filtered = state.subjects.filter((s) => {
    const matchText = s.code.toLowerCase().includes(q) || s.name.toLowerCase().includes(q);
    const matchDept = dept === "ALL" || s.dept === dept;
    return matchText && matchDept;
  });

  document.getElementById("subjectsTableBody").innerHTML = filtered.map((s) => {
    const options = [`<option value="">-- Unassigned --</option>`]
      .concat(state.faculty.map((f) => {
        const hrs = getFacultyHours(f.id);
        return `<option value="${f.id}" ${s.facultyId === f.id ? "selected" : ""}>${f.name} (${f.dept} • ${hrs}/${f.maxHours}h)</option>`;
      }))
      .join("");

    let statusHtml = `<span class="badge badge-low">Unassigned</span>`;
    if (s.facultyId) {
      const fac = state.faculty.find((f) => f.id === s.facultyId);
      if (fac) {
        const st = getLoadStatus(getFacultyHours(fac.id), fac.maxHours);
        statusHtml = `<span class="badge ${st.badge}">${st.label}</span>`;
      }
    }

    return `
      <tr>
        <td><strong>${s.code}</strong></td>
        <td>${s.name}</td>
        <td>${s.dept} • ${s.sem}</td>
        <td>${s.type}</td>
        <td><strong>${s.hours} hrs</strong></td>
        <td>
          <select class="select" onchange="assignSubjectFaculty('${s.id}', this.value)">
            ${options}
          </select>
        </td>
        <td>${statusHtml}</td>
        <td>
          <button class="btn btn-danger-outline" onclick="deleteSubject('${s.id}')">Remove</button>
        </td>
      </tr>
    `;
  }).join("");
}

function assignSubjectFaculty(subjectId, facultyId) {
  const sub = state.subjects.find((s) => s.id === subjectId);
  if (!sub) return;
  sub.facultyId = facultyId;
  saveState();
  renderAll();
  showToast(`Updated allocation for ${sub.code}`);
}

/* ---------- RENDER TIMETABLE ---------- */
function renderTimetable() {
  const mode = document.getElementById("ttFilterMode").value;
  const subSelect = document.getElementById("ttSubFilter");

  if (mode === "MASTER") {
    subSelect.classList.add("hidden");
  } else {
    subSelect.classList.remove("hidden");
    const prevVal = subSelect.value;
    if (mode === "FACULTY") {
      subSelect.innerHTML = state.faculty.map((f) => `<option value="${f.id}">${f.name} (${f.dept})</option>`).join("");
    } else {
      subSelect.innerHTML = ["CSE", "ECE", "MECH", "MATH"].map((d) => `<option value="${d}">${d} Department</option>`).join("");
    }
    if ([...subSelect.options].some((o) => o.value === prevVal)) subSelect.value = prevVal;
  }

  const activeFilterVal = subSelect.value;
  const visibleSlots = state.schedule.filter((slot) => {
    const sub = state.subjects.find((s) => s.id === slot.subjectId);
    if (!sub) return false;
    if (mode === "FACULTY") return sub.facultyId === activeFilterVal;
    if (mode === "DEPT") return sub.dept === activeFilterVal;
    return true;
  });

  let html = `<div class="tt-cell tt-header">Time / Day</div>`;
  DAYS.forEach((d) => (html += `<div class="tt-cell tt-header">${d}</div>`));

  TIME_SLOTS.forEach((time) => {
    html += `<div class="tt-cell tt-time">${time}</div>`;
    DAYS.forEach((day) => {
      const cellSlots = visibleSlots.filter((sl) => sl.day === day && sl.time === time);
      const pills = cellSlots.map((sl) => {
        const sub = state.subjects.find((s) => s.id === sl.subjectId);
        const fac = state.faculty.find((f) => f.id === sub?.facultyId);
        return `
          <div class="slot-pill">
            <button class="slot-del" title="Remove slot" onclick="deleteSlot('${sl.id}')">&times;</button>
            <strong>${sub ? sub.code : "Course"} (${sl.room})</strong>
            <span>${fac ? fac.name : "Unassigned"}</span>
          </div>
        `;
      }).join("");
      html += `<div class="tt-cell">${pills}</div>`;
    });
  });

  document.getElementById("timetableGrid").innerHTML = html;
}

/* ---------- CRUD & MODALS ---------- */
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

// Add / Edit Faculty
document.getElementById("quickAddFacultyBtn").addEventListener("click", openNewFacultyModal);
document.getElementById("addFacultyBtn2").addEventListener("click", openNewFacultyModal);

function openNewFacultyModal() {
  document.getElementById("facultyForm").reset();
  document.getElementById("facId").value = "";
  document.getElementById("facultyModalTitle").textContent = "Add Faculty Profile";
  openModal("facultyModal");
}

function editFaculty(id) {
  const f = state.faculty.find((item) => item.id === id);
  if (!f) return;
  document.getElementById("facId").value = f.id;
  document.getElementById("facName").value = f.name;
  document.getElementById("facEmpId").value = f.empId;
  document.getElementById("facDept").value = f.dept;
  document.getElementById("facRole").value = f.role;
  document.getElementById("facEmail").value = f.email;
  document.getElementById("facMaxHrs").value = f.maxHours;
  document.getElementById("facSpec").value = f.specialization;
  document.getElementById("facultyModalTitle").textContent = "Edit Faculty Profile";
  openModal("facultyModal");
}

document.getElementById("facultyForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("facId").value;
  const payload = {
    id: id || "f" + Date.now(),
    name: document.getElementById("facName").value.trim(),
    empId: document.getElementById("facEmpId").value.trim(),
    dept: document.getElementById("facDept").value,
    role: document.getElementById("facRole").value,
    email: document.getElementById("facEmail").value.trim(),
    maxHours: Number(document.getElementById("facMaxHrs").value),
    specialization: document.getElementById("facSpec").value.trim()
  };

  if (id) {
    const idx = state.faculty.findIndex((f) => f.id === id);
    state.faculty[idx] = payload;
    showToast("Faculty profile updated");
  } else {
    state.faculty.push(payload);
    showToast("New faculty profile added");
  }

  saveState();
  closeModal("facultyModal");
  renderAll();
});

function deleteFaculty(id) {
  if (!confirm("Delete this faculty profile and unassign their subjects?")) return;
  state.faculty = state.faculty.filter((f) => f.id !== id);
  state.subjects.forEach((s) => {
    if (s.facultyId === id) s.facultyId = "";
  });
  saveState();
  renderAll();
  showToast("Faculty profile deleted");
}

// Add Subject
document.getElementById("openAddSubjectModal").addEventListener("click", () => {
  document.getElementById("subjectForm").reset();
  document.getElementById("subFaculty").innerHTML =
    `<option value="">-- Leave Unassigned --</option>` +
    state.faculty.map((f) => `<option value="${f.id}">${f.name} (${f.dept})</option>`).join("");
  openModal("subjectModal");
});

document.getElementById("subjectForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.subjects.push({
    id: "s" + Date.now(),
    code: document.getElementById("subCode").value.trim().toUpperCase(),
    name: document.getElementById("subName").value.trim(),
    dept: document.getElementById("subDept").value,
    sem: document.getElementById("subSem").value,
    type: document.getElementById("subType").value,
    hours: Number(document.getElementById("subHours").value),
    facultyId: document.getElementById("subFaculty").value
  });
  saveState();
  closeModal("subjectModal");
  renderAll();
  showToast("Subject added to curriculum");
});

function deleteSubject(id) {
  state.subjects = state.subjects.filter((s) => s.id !== id);
  state.schedule = state.schedule.filter((t) => t.subjectId !== id);
  saveState();
  renderAll();
  showToast("Subject removed");
}

// Add Timetable Slot with Clash Detection
document.getElementById("openAddSlotModal").addEventListener("click", () => {
  document.getElementById("clashErrorBanner").classList.add("hidden");
  const assigned = state.subjects.filter((s) => s.facultyId);
  document.getElementById("slotSubject").innerHTML = assigned.map((s) => {
    const fac = state.faculty.find((f) => f.id === s.facultyId);
    return `<option value="${s.id}">${s.code} - ${s.name} (${fac ? fac.name : ""})</option>`;
  }).join("");
  openModal("slotModal");
});

document.getElementById("slotForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const day = document.getElementById("slotDay").value;
  const time = document.getElementById("slotTime").value;
  const subjectId = document.getElementById("slotSubject").value;
  const room = document.getElementById("slotRoom").value.trim();

  const targetSub = state.subjects.find((s) => s.id === subjectId);
  const banner = document.getElementById("clashErrorBanner");

  // Check conflicts on same Day + Time
  const sameTimeSlots = state.schedule.filter((sl) => sl.day === day && sl.time === time);

  const roomClash = sameTimeSlots.find((sl) => sl.room.toLowerCase() === room.toLowerCase());
  if (roomClash) {
    banner.textContent = `Room Clash Detected: ${room} is already booked on ${day} (${time}).`;
    banner.classList.remove("hidden");
    return;
  }

  const facClash = sameTimeSlots.find((sl) => {
    const existingSub = state.subjects.find((s) => s.id === sl.subjectId);
    return existingSub && existingSub.facultyId === targetSub.facultyId;
  });

  if (facClash) {
    const fac = state.faculty.find((f) => f.id === targetSub.facultyId);
    banner.textContent = `Faculty Clash Detected: ${fac.name} is already teaching during ${day} (${time}).`;
    banner.classList.remove("hidden");
    return;
  }

  state.schedule.push({ id: "t" + Date.now(), day, time, subjectId, room });
  saveState();
  closeModal("slotModal");
  renderAll();
  showToast("Class slot verified and scheduled!");
});

function deleteSlot(id) {
  state.schedule = state.schedule.filter((s) => s.id !== id);
  saveState();
  renderAll();
  showToast("Timetable slot removed");
}

/* ---------- FACULTY INSPECTOR MODAL ---------- */
function openProfileModal(facultyId) {
  const f = state.faculty.find((item) => item.id === facultyId);
  if (!f) return;
  const hrs = getFacultyHours(f.id);
  const subs = state.subjects.filter((s) => s.facultyId === f.id);
  const slots = state.schedule.filter((sl) => subs.some((s) => s.id === sl.subjectId));

  document.getElementById("profileModalTitle").textContent = `${f.name} (${f.empId})`;
  document.getElementById("profileModalBody").innerHTML = `
    <p style="margin-bottom:12px;"><strong>${f.role}</strong> • ${f.dept} Department • ${f.email}</p>
    <p style="margin-bottom:16px;"><strong>Specialization:</strong> ${f.specialization} | <strong>Workload:</strong> ${hrs} / ${f.maxHours} hrs/wk</p>
    <h4 style="margin-bottom:8px;">Assigned Courses (${subs.length})</h4>
    <ul style="margin-left:18px;margin-bottom:16px;">
      ${subs.map((s) => `<li><strong>${s.code}</strong>: ${s.name} (${s.type}, ${s.hours} hrs/wk)</li>`).join("") || "<li>No subjects assigned yet.</li>"}
    </ul>
    <h4 style="margin-bottom:8px;">Scheduled Classes (${slots.length})</h4>
    <ul style="margin-left:18px;">
      ${slots.map((sl) => {
        const s = subs.find((item) => item.id === sl.subjectId);
        return `<li><strong>${sl.day} (${sl.time})</strong> — ${s.code} in Room <strong>${sl.room}</strong></li>`;
      }).join("") || "<li>No weekly slots scheduled yet.</li>"}
    </ul>
  `;
  openModal("profileModal");
}

/* ---------- CSV EXPORT & RESET ---------- */
document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const rows = [["Employee ID", "Faculty Name", "Department", "Designation", "Allocated Hours", "Max Capacity", "Status"]];
  state.faculty.forEach((f) => {
    const hrs = getFacultyHours(f.id);
    const st = getLoadStatus(hrs, f.maxHours).label;
    rows.push([f.empId, `"${f.name}"`, f.dept, `"${f.role}"`, hrs, f.maxHours, st]);
  });
  const csvContent = "data:text/csv;charset=utf-8," + rows.map((r) => r.join(",")).join("\n");
  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csvContent));
  link.setAttribute("download", "faculty_workload_report.csv");
  document.body.appendChild(link);
  link.click();
  link.remove();
  showToast("Exported faculty_workload_report.csv");
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  if (!confirm("Reset all changes back to the initial hackathon demo dataset?")) return;
  state = structuredClone(DEFAULT_DATA);
  saveState();
  renderAll();
  showToast("Demo dataset restored");
});

/* ---------- LIVE FILTER LISTENERS ---------- */
["facultySearch", "facultyDeptFilter", "facultyLoadFilter"].forEach((id) =>
  document.getElementById(id).addEventListener("input", renderFaculty)
);
["subjectSearch", "subjectDeptFilter"].forEach((id) =>
  document.getElementById(id).addEventListener("input", renderSubjects)
);
["ttFilterMode", "ttSubFilter"].forEach((id) =>
  document.getElementById(id).addEventListener("change", renderTimetable)
);

function renderAll() {
  renderDashboard();
  renderFaculty();
  renderSubjects();
  renderTimetable();
}

renderAll();
