# 🎓 AcadPulse — College Faculty & Workload Management System

[![Live on Vercel](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://acadpulse-nine.vercel.app)
[![GitHub Pages](https://img.shields.io/badge/Mirror-GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)](https://ayushkulkarni2021-debug.github.io/AcadPulse/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)

> **Centralized Academic ERP for Faculty Profiles, Real-Time Workload Balancing & Clash-Free Timetable Scheduling.**

## 🌐 Live Deployments

* **Primary Production (Vercel):** [https://acadpulse-nine.vercel.app](https://acadpulse-nine.vercel.app)
* **Secondary Mirror (GitHub Pages):** [https://ayushkulkarni2021-debug.github.io/AcadPulse/](https://ayushkulkarni2021-debug.github.io/AcadPulse/)

---

## 📌 Overview

**AcadPulse** replaces fragmented spreadsheets and manual paper registers with a unified, browser-first academic management platform. Designed specifically for college departments and academic administrators, it synchronizes **faculty profiles**, **curriculum subject allocations**, **weekly teaching hour thresholds**, and **conflict-checked timetables** in real time.

---

## 🎯 Problem Statement Addressed

Academic institutions routinely face four critical bottlenecks when managing teaching staff manually:

1. **Fragmented Faculty Records:** Designations, specializations, and contact details live across disconnected files.
2. **Silent Workload Imbalances:** Without live hour tracking, senior faculty frequently exceed safe weekly teaching caps (`>18 hrs/week`), while others remain underutilized (`<10 hrs/week`).
3. **Unmapped Curriculum Courses:** Electives and newly introduced lab courses can be missed during semester allocation.
4. **Timetable Double-Bookings:** Manual scheduling often assigns two batches to the same classroom or books an instructor into two overlapping sessions.

---

## ✨ Key Features & Architecture

### 1. 📊 Executive Dashboard & Live Compliance Audit
* **Real-Time KPI Cards:** Tracks active faculty count, subject coverage ratio (`assigned/total`), institutional average weekly load, and overload violation counts.
* **Department Utilization Bars:** Visualizes allocated contact hours against maximum departmental capacity across `CSE`, `ECE`, `MECH`, and `MATH`.
* **Automated Audit Engine:** Continuously scans for overloaded instructors and unassigned courses, surfacing actionable alerts immediately on load.

### 2. 👨‍🏫 Faculty Profiles Directory (Full CRUD)
* Instant search by **Name**, **Employee ID**, or **Domain Specialization**.
* Multi-criteria filtering by **Department** and **Workload State** (`Overloaded`, `Optimal`, `Underloaded`).
* Interactive **Schedule & Profile Inspector Modal** detailing assigned courses and weekly lecture slots.

### 3. 📚 Dynamic Subject & Course Allocation
* Inline faculty reassignment dropdowns for every theory, lab, and elective course.
* Changing an instructor instantaneously recalculates weekly hours, updates status badges, and syncs existing timetable slots.

### 4. 🗓️ Weekly Timetable with Built-In Clash Guard
* Interactive **Monday–Saturday** grid filterable by **Master College View**, **Individual Faculty**, or **Department**.
* **Automated Conflict Prevention:** Intercepts scheduling requests before saving to block:
  * **Instructor Clashes:** Same professor booked in two places at the same day & time.
  * **Classroom Clashes:** Two courses scheduled in the same lecture hall or lab simultaneously.

### 5. 💾 Zero-Setup Persistence & Reporting
* **`localStorage` State Engine:** All edits persist automatically across browser reloads.
* **One-Click CSV Export:** Generates a downloadable `faculty_workload_report.csv` for department heads and accreditation audits.
* **Demo Reset:** Restores the pre-populated college dataset in one click between presentations.

---

## 🗂️ Project Structure

```text
AcadPulse/
├── index.html      # Semantic layout, navigation shell, views, and modals
├── style.css       # Custom CSS variables, responsive grids, status badges, and timetable UI
├── app.js          # State store, workload calculator, clash guard engine, and CSV exporter
└── README.md       # Project documentation, live links, and setup guide
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Structure** | HTML5 | Modular multi-view layout, accessible tables, and modal dialogs |
| **Styling** | CSS3 (Grid & Flexbox) | Responsive SaaS dashboard styling, progress bars, and print-friendly layout |
| **Logic & State** | Vanilla JavaScript (ES6+) | Reactive DOM rendering, workload threshold engine, and clash detection |
| **Storage** | Browser `localStorage` | Client-side data persistence with zero backend setup required |
| **Typography** | Google Fonts (`Inter`) | Clean, legible geometric UI typography |
| **Hosting** | Vercel & GitHub Pages | Continuous static hosting with instant HTTPS delivery |

---

## 🚀 Getting Started Locally

No `npm install`, build tools, or backend servers are required.

### Option 1: Clone & Launch in Browser
1. Clone the repository:
   ```bash
   git clone https://github.com/ayushkulkarni2021-debug/AcadPulse.git
   cd AcadPulse
   ```
2. Double-click `index.html` to launch the application in **Chrome**, **Edge**, or **Firefox**.

### Option 2: VS Code Live Server
1. Open the `AcadPulse` folder in **Visual Studio Code**.
2. Right-click `index.html` and choose **Open with Live Server**.

---

## 🎤 Hackathon Demo Walkthrough (2-Minute Flow)

1. **Spot Live Alerts (`Dashboard`):** Point out the pre-loaded **Overload Warning** on *Dr. Rajeshwari Kulkarni* (`19/18 hrs/wk`) and the **Unassigned Course** alert (`CS705`).
2. **Rebalance Load (`Subjects & Allocation`):** Assign *CS705 Generative AI & LLMs* to an underloaded professor and watch the dashboard KPIs and compliance alerts update live.
3. **Trigger Clash Guard (`Timetable & Clash Check`):** Click **+ Schedule Class Slot** and attempt to schedule *Dr. Rajeshwari Kulkarni* on **Monday (09:00 - 10:00)** or book **Room LH-101** at the same time to demonstrate real-time conflict prevention.
4. **Export Report (`Topbar`):** Click **Export Workload CSV** to download an instant departmental summary sheet.

---

## 🔮 Future Roadmap

* **Role-Based Access Control (RBAC):** Separate Dean, HOD, and Faculty login portals.
* **AI Auto-Scheduler:** Automated timetable generation using constraint satisfaction algorithms.
* **Leave & Substitution Tracker:** One-click substitute faculty assignment when an instructor is on leave.