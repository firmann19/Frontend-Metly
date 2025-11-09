# 🗓️ Metly Scheduler

[![Built with React](https://img.shields.io/badge/Frontend-React-blue?logo=react)](https://react.dev/)
[![Backend NestJS](https://img.shields.io/badge/Backend-NestJS-red?logo=nestjs)](https://nestjs.com/)
[![Database Prisma](https://img.shields.io/badge/ORM-Prisma-green?logo=prisma)](https://www.prisma.io/)
[![Styled with Tailwind](https://img.shields.io/badge/UI-TailwindCSS-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![State Redux Toolkit](https://img.shields.io/badge/State-Redux_Toolkit-purple?logo=redux)](https://redux-toolkit.js.org/)

> **Metly Scheduler** — a lightweight, timezone-aware scheduling app for booking, cancellation, and rescheduling of meetings.

---

## ⚙️ Setup & Run

### 🧠 Backend (NestJS + Prisma)

```bash
# Install dependencies
cd backend
npm install

# Generate Prisma schema & migrate database
npx prisma migrate dev

# Run the server
npm run start:dev
````

➡️ **Backend runs at:** [http://localhost:3000](http://localhost:3000)

---

### 💻 Frontend (React + Vite + Tailwind + Shadcn UI)

```bash
cd frontend
npm install
npm run dev
```

➡️ **Frontend runs at:** [http://localhost:5173](http://localhost:5173)

---

## 🧩 Architecture Overview

```text
Frontend (React + Redux Toolkit + Tailwind)
        │
        ▼
Backend (NestJS REST API)
        │
        ▼
  Prisma ORM → SQLite/PostgreSQL
```

### 🔹 Backend Modules

* **OrganizerService** → CRUD + working hours + blackout management
* **BookingService** → Booking creation, cancellation, rescheduling
* **SlotService** → Timezone-aware slot generation (via Luxon)

### 🔹 Frontend Pages

* `/` — Role-based home
* `/booking` — Invitee books a slot
* `/organizer/dashboard` — Organizer manages bookings
* `/organizer/create` — Setup organizer & availability

---

## 🗃️ Data Model & Concurrency

### **Organizer**

```ts
{
  id: number;
  name: string;
  email: string;
  timezone: string;
  meetingDuration: number;
  bufferMinutes: number;
  minNoticeMinutes: number;
  workingHours: Record<string, { start: string; end: string }>;
  blackoutDates?: Record<string, string>;
}
```

### **Booking**

```ts
{
  id: number;
  organizerId: number;
  inviteeName: string;
  inviteeEmail: string;
  startTime: string;
  endTime: string;
  status: "CONFIRMED" | "CANCELED" | "RESCHEDULED";
}
```

### 🔒 Concurrency Handling

* Booking creation uses **Prisma transaction** to ensure atomic updates.
* Overlap prevention:

  ```ts
  startTime < existing.endTime && endTime > existing.startTime
  ```
* Organizer deletion cascades to related bookings.

---

## 🧪 Testing Instructions

### Manual Test Flow

1. Start both backend & frontend.
2. Switch **role** (invitee/organizer) via header dropdown.
3. As Invitee → `/booking`:

   * Select slot → Confirm booking.
4. As Organizer → `/organizer/dashboard`:

   * View, cancel, or reschedule bookings.
5. Refresh page → verify booking persistence.

### Automated Tests (optional)

```bash
# Run backend unit tests
npm run test
```

---

**Verification:**
All outputs were manually reviewed, linted, and tested in a live local environment.

---

## ⚠️ Known Limitations & Next Steps

### Current

* No authentication (single organizer context).
* No email/calendar integrations.
* Manual reschedule date input (improvable UX).
* Minimal input validation.

### Next Steps 🚀

* Add **JWT-based authentication**.
* Integrate **Google Calendar API**.
* Replace modal inputs with **date/time pickers**.
* Add e2e tests (Cypress / Playwright).
* Deploy to **Vercel + Render + PostgreSQL**.

---

🧠 **Metly Scheduler** — a clean, full-stack demo of timezone-aware scheduling, built with TypeScript, React, NestJS, and Prisma.

---
