# 🏥 Healthcare Automation Suite

A comprehensive, enterprise-grade end-to-end automation framework designed for **Healthcare Management Systems**. This suite demonstrates robust automation patterns for both UI and API layers, ensuring high reliability in clinical and administrative workflows.

---

## 📋 Table of Contents

- [Tools & Technologies](#-tools--technologies)
- [Key Validations](#-key-validations)
- [Project Coverage](#-project-coverage)
- [Quick Start](#-quick-start)
- [Running Tests](#-running-tests)
- [Project Structure](#-project-structure)
- [Test Credentials](#-test-credentials)

---

## 🛠 Tools & Technologies

| Component         | Technology              |
|-------------------|-------------------------|
| UI Automation     | [Playwright](https://playwright.dev/) (TypeScript) |
| API Automation    | [REST Assured](https://rest-assured.io/) (Java)     |
| Test Runner       | Playwright Test / TestNG |
| Build Tool        | Maven (API)             |
| Reporting         | Allure Report           |
| Target App        | Healthcare Admin Demo   |

---

## ✅ Key Validations

- **Robust Locators**: Uses Playwright's `getByRole`, `getByPlaceholder`, and `getByText` for resilient selectors.
- **Dynamic Session Handling**: Standardized login synchronization to handle single-page application (SPA) redirections.
- **POM Architecture**: Clean Page Object Model for all major modules (Admin, PIM, Leave, Recruitment).
- **Hybrid Testing**: API-based verification for backend logic combined with UI verification.

---

## 🏗 Project Coverage

| Module | Verification Areas |
|---|---|
| **Admin** | System User Search, User Role Management |
| **PIM** | Add Employee, Search Employee, Record Verification |
| **Leave** | Navigation, Leave Application Flow Visibility |
| **Recruitment** | Candidate Registration, Shortlist Status Verification |
| **Login** | Valid/Invalid login, Logout session clearing |

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js 20+** (for UI tests)
- **Java 17+** & **Maven** (for API tests)

### 2. UI Setup
```cmd
cd ui-tests
npm install
npx playwright install chromium
```

### 3. API Setup
```cmd
cd api-tests
# Maven will handle dependencies on run
```

---

## 🧪 Running Tests

### UI Tests (Playwright) via PowerShell
Our helper script simplifies execution and handles common environment issues:
```powershell
# From the ui-tests directory
powershell -ExecutionPolicy Bypass -File .\run_tests.ps1
```

### UI Tests via CMD
```cmd
cd ui-tests
npx playwright test
```

### API Tests (REST Assured)
```cmd
cd api-tests
mvn clean test
```

---

## 📂 Project Structure

```
healthcare-automation-suite/
├── ui-tests/                       # 🎭 Playwright TypeScript
│   ├── pages/                      # Page Object Model
│   │   ├── LoginPage.ts
│   │   ├── DashboardPage.ts
│   │   ├── PimPage.ts
│   │   ├── AdminPage.ts
│   │   ├── LeavePage.ts
│   │   └── RecruitmentPage.ts
│   ├── tests/
│   │   ├── orangehrm-login.spec.ts
│   │   ├── orangehrm-pim.spec.ts
│   │   ├── orangehrm-admin.spec.ts
│   │   ├── orangehrm-leave.spec.ts
│   │   └── orangehrm-recruitment.spec.ts
│   └── run_tests.ps1               # Helper for Windows execution
│
├── api-tests/                      # 🔌 REST Assured Java
│   ├── src/test/java/com/healthcare/
│   │   ├── base/
│   │   │   ├── BaseTest.java       # Global setup/specs
│   │   │   └── ApiEndpoints.java   # Centralized API Routes
│   │   └── tests/
│   │       └── EmployeeApiTest.java # Employee CRUD verification
│
└── README.md
```

---

## 🔐 Test Credentials

| Role   | Username | Password   |
|--------|----------|------------|
| Admin  | Admin    | admin123   |

---


