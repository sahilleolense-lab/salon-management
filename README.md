# 💎 Salon Management Enterprise Platform

[![Node.js](https://img.shields.io/badge/Node.js-20.x_LTS-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Architecture](https://img.shields.io/badge/Architecture-6--Role_RBAC-6366F1)](https://github.com/)
[![Status](https://img.shields.io/badge/Build-Production_Ready-emerald)](https://github.com/)

> **Next-Generation Multi-Branch Luxury Salon Digital Operating System.**  
> Engineered to fulfill the complete 20-page salon enterprise RFP specification across **Super Owner**, **Branch Partner**, **Branch General Manager**, **Front Desk Receptionist**, **Senior Stylist**, and **VIP Guest Client** workflows.

---

## 🏛️ Executive Architecture Overview

```mermaid
graph TD
    subgraph Root["👑 Super Owner (Root Authority)"]
        O1["Executive 9-Branch KPI Dashboard"]
        O2["Network Multi-Chair Master Diary"]
        O3["Partner & Branch RBAC Governance"]
        O4["Global Catalog, Tiered Pricing & Inclusions"]
        O5["Tamper-Proof Audit Ledger"]
    end

    subgraph Partner["🤝 Branch Partner (Equity Scoped)"]
        P1["Scoped Dashboard (Assigned Branch vs Network)"]
        P2["20% Equity Draw & Yield Tracking"]
        P3["Z-Closing Sign-off & Audit Review"]
        P4["Read-Only Governance Boundary"]
    end

    subgraph Manager["🏢 Branch General Manager (Floor Cockpit)"]
        M1["Day / Week / Month Calendar Diary"]
        M2["Live Floor Operational Alerts (6 Queues)"]
        M3["Staff Roster, Attendance & Leave Approvals"]
        M4["Supervisor PIN Auth Engine (>15% Exceptions)"]
        M5["Petty Cash & Daily Z-Closing Reconcile"]
    end

    subgraph Floor["🛎️ Front Desk & Stylist Floor Workbench"]
        FD["Mangomint Multi-Chair Visual Diary & POS Checkout"]
        ST["Stylist Chair 1 Workbench & Live Commission Ticker"]
        CU["VIP Guest Client Booking App & Sanctuary Mode"]
    end

    Root --> Partner
    Partner --> Manager
    Manager --> Floor
```

---

## ✨ Key Architectural Capabilities

### 1. Unified 6-Role Role-Based Access Control (RBAC)
* **👑 Super Owner (Root Administrator):** Complete 9-branch executive oversight, primary owner account deletion protection, branch partner equity provisioning, pricing engine, audit trail, and central inventory requisition.
* **🤝 Branch Partner (20% Equity Holder):** Configurable access policy toggle (*Assigned Branch Scope* vs *Full Network Intelligence*), equity draw tracking, Z-closing sign-off, strictly prevented from mutating owner/partner accounts.
* **🏢 Branch General Manager (Floor Supervisor):** Day's activity cockpit, multi-chair calendar diary, real-time alert ribbons, staff leave approval workflows with schedule conflict checks, supervisor PIN `1234` discount authorization, stock wastage logger, petty cash vouchers, and Z-report reconciliation.
* **🛎️ Receptionist (Front Desk):** Mangomint-style multi-chair visual diary, walk-in drawer, POS checkout drawer, and skin patch test verification.
* **✂️ Senior Stylist (Chair 1 Workbench):** Live service progress tracking, VIP chemical formula history, and real-time commission split ticker (40%).
* **💎 VIP Customer (Guest Web App):** Curated service booking, preferred stylist selection, and Sanctuary Mode (Silent service protocol).

### 2. Stacked Navigation Architecture
All module navigation tabs and subsequent child views are transposed into an ergonomic **vertical left sidebar layout** (`lg:w-72 sticky top-24`). When any module is selected, its sub-options and child records (such as Live Floor Alerts, Day Diary, Week View, Month Heatmap, and Chair Capacity Rules) are presented as **full-width horizontal bars stacked from top to bottom**, ensuring zero horizontal scrolling and instant visual hierarchy.

### 3. Real-Time Shared State Engine
A lightweight, zero-dependency Node.js reactive backend manages shared state across all roles:
* Booking a walk-in at reception immediately updates the Manager's occupied chair counter, the Stylist's workstation schedule, and the Owner's live revenue KPIs.
* POS ticket settlements instantly increment net network income and calculate the 40% stylist commission split.

### 4. Luxury Design System Tokens
* **Typography:** Classic Roman luxury header serif (*Cinzel*) paired with high-legibility geometric sans (*Plus Jakarta Sans*).
* **Multi-Theme Engine:**
  * ☀️ **Clean Studio:** Bright editorial aesthetic with high-contrast borders and indigo highlights.
  * 🌙 **Midnight Rose:** Deep OLED black surface with rose-gold accents and luminous amber status badges.
  * 🌲 **Verdant Spa:** Calming sage and forest green palette designed for wellness sanctuaries.

---

## 🔐 Demo Credentials Matrix

Clicking **Switch / Logout** in the navigation header opens the authentication modal with instant one-click autofill for all six personas:

| Role | Username / Email | Password | Scope / Authority |
| :--- | :--- | :--- | :--- |
| **Super Owner** | `owner@shaukeens.com` | `admin123` | Root Enterprise Access (All 9 Branches) |
| **Branch Partner** | `julian.partner@shaukeens.com` | `partner123` | Mayfair Flagship (20% Equity Stake) |
| **Branch Manager** | `manager.mayfair@shaukeens.com` | `mgr123` | Mayfair Floor Authority (PIN: `1234`) |
| **Front Desk** | `reception.mayfair@shaukeens.com` | `front123` | Desk POS & 12-Chair Diary Dispatch |
| **Senior Stylist** | `antoine.stylist@shaukeens.com` | `style123` | Chair 1 Workbench & Commission Hub |
| **VIP Customer** | `genevieve@luxury.com` | `guest123` | Black Diamond Guest Booking Profile |

---

## 🚀 Zero-Dependency Quick Start (Works Immediately Out of the Box)

This repository is engineered with **zero external npm dependencies** for the backend (`node:http`, `node:fs`, `node:path`). **No `npm install` step is required.**

### Prerequisites
* **Node.js:** v18.0.0 or higher (or **Docker & Docker Compose**)

### Option 1: Run Natively on Localhost (Fastest — 1 Second Boot)
```bash
# 1. Clone the repository
git clone https://github.com/sahilleolense-lab/salon-management.git
cd salon-management

# 2. Launch directly (No npm install required)
node server.js
# Or:
npm start
```
👉 Open your browser to **`http://localhost:3001`**  
👉 Health Check endpoint: **`http://localhost:3001/api/health`**

---

## 🧭 Reviewer Walkthrough: Testing All Features in 2 Minutes

1. **Instant One-Click Role Switcher:**  
   Use the quick role bar in the top header (`👑 Owner`, `🤝 Partner`, `🏢 Manager`, `🛎️ Reception`, `✂️ Stylist`, `💎 Guest`) or click **Switch / Logout** to test email/password authentication.
2. **Timeframe & Date Shifting:**  
   Toggle between `Today`, `Week`, `Month`, `Year`, and `All-Time (3Y)` in the reactive period bar to inspect consolidated metrics dynamically update.
3. **Super Owner Suite (`Section 4.1`):**  
   Explore the **10 stacked modules** on the left sidebar — including 9-branch comparison, partner RBAC governance, pricing engine, and SHA-256 tamper-proof audit trail.
4. **Branch Partner Cockpit (`Section 4.2`):**  
   Toggle **Access Policy Scope** between *📍 Mayfair Only* and *🌐 Full Network Visibility (9 Branches)* to see scoped equity draw metrics vs comparative network analytics. Notice Owner/Partner creation/deletion is strictly blocked per RBAC rules.
5. **Branch General Manager Cockpit (`Section 4.3`):**  
   Click **`2. Day / Week / Month Cal`** to inspect the **5 stacked sub-options** (`Live Operational Alerts`, `Day Diary 12-Chair Operations`, `Week View`, `Month Heatmap`, and `Capacity Policies`). Test **Module 7 (Expenses & PIN Auth)** by entering supervisor PIN **`1234`** to authorize a 20% VIP courtesy discount exception.
6. **Front Desk & Live POS Synchronization:**  
   Switch to **`🛎️ Reception`**, open the **Active POS Bill**, process checkout, and switch back to **`👑 Owner`** or **`✂️ Stylist`** to see net revenue and stylist commission split update live.
7. **Luxury Design System & Theme Switcher:**  
   Toggle between **`☀️ Clean`**, **`🌙 Dark`**, and **`🌲 Spa`** in the top-right header.

---

## 🐳 Docker Deployment & Play / Pause Controls

The platform includes a containerized multi-stage Docker build with volume mounting for hot-reloading:

### Start Container in Background
```bash
docker compose up -d
```
Access at **`http://localhost:3001`**

### Instant Play & Pause Controls
```bash
# Pause container (freezes state in memory without destroying processes)
docker compose pause
# Or: npm run docker:pause

# Play / Resume container instantly
docker compose unpause
# Or: npm run docker:unpause

# Graceful stop
docker compose stop
# Or: npm run docker:stop

# Spin back up
docker compose start
# Or: npm run docker:start

# Live log streaming
docker compose logs -f

# Full teardown
docker compose down
```

---

## 📁 Repository Directory Structure

```text
salon-os/
├── .dockerignore              # Docker build exclusions
├── .gitignore                 # Git ignore rules for node_modules, logs, OS files
├── Dockerfile                 # Multi-stage lightweight Node:20 Alpine image
├── docker-compose.yml         # Container orchestration with live volume mounting
├── package.json               # NPM scripts and project metadata
├── README.md                  # Comprehensive enterprise architecture documentation
├── server.js                  # Native HTTP REST API & static file dispatch engine
└── public/
    └── index.html             # Single-Page Application (SPA) with 6-Role Suite
```

---

## 🛡️ License & Confidentiality
Proprietary & Confidential. Designed for the **Salon Management Enterprise Platform**.  
Unauthorized reproduction, distribution, or reverse engineering is strictly prohibited.
