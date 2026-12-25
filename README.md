# CampusDesk — Student Management System

A modern, responsive **Student Management System** built with **Angular 22** standalone components, TypeScript, HTML, CSS, Angular Router, and Reactive Forms.

> **Important Note on Data Storage:**  
> This application is a pure frontend Angular project with **no backend database, REST API, `localStorage`, or `sessionStorage`**. All student records are managed inside an **in-memory array** in `StudentService` (seeded with 10 sample students). Any students you add, edit, or delete persist while navigating between pages, and **reset to the initial sample dataset whenever the browser page is refreshed or the application restarts**.

---

## Features

- **Dashboard Overview**
  - Summary KPI cards showing **Total Students**, **Active Students**, **Inactive Students**, and **Courses & Departments**.
  - Interactive cards that link straight to filtered views in the student directory.
  - **Enrollment by Course** distribution bars and Active vs. Inactive split meter.
  - **Students by Year** cohort bar chart (Years 1–4).
  - **Recent Enrollments** table with quick navigation to student profiles.

- **Student CRUD Operations**
  - **Create:** Add new students with automatic unique ID generation (`STU-1011`, `STU-1012`, ...).
  - **Read (List & Details):** View all students in a clean responsive table and open dedicated individual profile pages.
  - **Update:** Edit existing student details using a shared Add/Edit Reactive Form.
  - **Delete:** Remove student records through an accessible confirmation modal dialog.

- **Search & Filtering**
  - Instant live search by **Full Name**, **Email**, or **Student ID**.
  - Filter dropdowns for **Course** and **Status** (`Active` / `Inactive`).
  - Friendly empty state with a one-click **Clear All Filters** action when no matches are found.

- **Reactive Form Validation**
  - **Full Name:** Required (trimmed, 2–100 characters).
  - **Email:** Required, valid email format, and duplicate-email check across existing students.
  - **Phone Number:** Required, **exactly 10 digits** (numeric only, with live digit counter).
  - **Course & Department:** Required (selecting a course automatically suggests its default department).
  - **Year of Study, Gender & Status:** Required with clear accessible controls.
  - Clear inline validation messages and submission blocking when invalid.

- **Modern Responsive UI**
  - Deep-slate sidebar navigation with mobile drawer & backdrop.
  - Clean sticky header with current section title and quick **Add Student** button.
  - Crisp inline SVG icons (zero external icon/UI library dependencies).
  - Animated toast notifications for success and error feedback.
  - Responsive layout tailored for desktop, tablet, and mobile viewports.

---

## Technologies Used

- **Angular** `^22.3.0` (Standalone Components, Signals, Control Flow `@if`/`@for`)
- **Angular Router** (client-side routing & route parameters)
- **Angular Reactive Forms** (`FormBuilder`, `Validators`, custom validators)
- **TypeScript** `~6.0.2` (strict mode enabled)
- **HTML5 & CSS3** (custom CSS design system, CSS Grid & Flexbox)
- **Vitest** `^5.0.0` (unit testing via `@angular/build:unit-test`)
- **Node.js** `v26.15.1` / **npm** `12.2.3`

---

## Project Folder Structure

```text
student-management-ui/
├── public/
│   └── favicon.ico
├── src/
│   ├── index.html
│   ├── main.ts
│   ├── styles.css
│   └── app/
│       ├── app.ts
│       ├── app.html
│       ├── app.css
│       ├── app.config.ts
│       ├── app.routes.ts
│       ├── app.spec.ts
│       ├── models/
│       │   └── student.model.ts
│       ├── services/
│       │   ├── student.service.ts
│       │   ├── student.service.spec.ts
│       │   └── notification.service.ts
│       └── components/
│           ├── dashboard/
│           │   ├── dashboard.ts
│           │   ├── dashboard.html
│           │   └── dashboard.css
│           ├── student-list/
│           │   ├── student-list.ts
│           │   ├── student-list.html
│           │   └── student-list.css
│           ├── student-form/
│           │   ├── student-form.ts
│           │   ├── student-form.html
│           │   ├── student-form.css
│           │   └── student-form.spec.ts
│           ├── student-details/
│           │   ├── student-details.ts
│           │   ├── student-details.html
│           │   └── student-details.css
│           ├── confirm-dialog/
│           │   ├── confirm-dialog.ts
│           │   ├── confirm-dialog.html
│           │   └── confirm-dialog.css
│           └── toast-container/
│               ├── toast-container.ts
│               ├── toast-container.html
│               └── toast-container.css
├── .gitignore
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

---

## Application Routes

| Route | Component | Description |
| --- | --- | --- |
| `/` | Redirect | Redirects to `/dashboard` |
| `/dashboard` | `DashboardComponent` | Summary KPI cards, analytics bars, recent enrollments |
| `/students` | `StudentListComponent` | Searchable, filterable student directory table |
| `/students/new` | `StudentFormComponent` | Add a new student record |
| `/students/:id` | `StudentDetailsComponent` | View individual student profile |
| `/students/:id/edit` | `StudentFormComponent` | Edit an existing student record |
| `**` | Redirect | Wildcard fallback redirects to `/dashboard` |

---

## Getting Started

### Prerequisites

- **Node.js** (v22+ recommended; built with `v26.15.1`)
- **npm** (bundled with Node.js)
- **Angular CLI** (optional global install: `npm install -g @angular/cli`)

### Installation

```bash
git clone <your-repository-url>
cd student-management-ui
npm install
```

### Commands to Run

| Command | Description |
| --- | --- |
| `npm start` or `ng serve` | Start the local dev server at `http://localhost:4200/` |
| `npm run build` or `ng build` | Create an optimized production build inside `dist/` |
| `npm test` or `ng test --watch=false` | Run unit tests with Vitest |

---

## Screenshots

Screenshots can be captured locally after running `ng serve` and opening `http://localhost:4200/`.

*(No screenshot image files have been committed to this repository yet.)*

---

## Data Persistence Explanation

Student records are kept exclusively in memory inside `StudentService` using an Angular signal (`signal<Student[]>`) initialized with 10 sample students. This satisfies the pure frontend architecture requirement without any backend server, database, `localStorage`, or `sessionStorage`. Reloading the browser tab resets the dataset back to the initial 10 sample students.
