# Mini Task Board 📋

A lightweight, highly responsive, and feature-rich Kanban task management application built with **React**, **TypeScript**, and **Tailwind CSS**. This project was developed as a final evaluation to demonstrate robust frontend architecture, state synchronization, and clean code practices.

---

## 🚀 Live Demo & API Integration

This application integrates with a live simulated REST API to persist and sync your tasks in real-time:

- **API Endpoint:** `https://6a54c612e49d9eb2cc551f7a.mockapi.io/todoApp`
- **Offline Backup:** LocalStorage is utilized as a robust cache to ensure instant loading on subsequent visits.

---

## ✨ Features Implemented

- **Three-Column Kanban Board:** Seamlessly manage workflow states across `To Do`, `In Progress`, and `Done` columns.
- **Instant Task Creation:** Add new tasks with title validation, optional descriptions, priority selection (`Low`, `Medium`, `High`), and due dates.
- **Smart Filtering & Search:** Filter tasks instantly by priority or search by title in real-time.
- **State Synchronization:** Combines the remote REST API and local browser cache (`localStorage`) for maximum stability.
- **Robust UI States:** Elegant visual treatments for:
  - 🔄 **Loading state** (non-blocking spinner while fetching tasks).
  - ⚠️ **Error state** (with a graceful "Retry" mechanism).
  - 📦 **Empty state** (informative placeholder with an option to clear filters).
- **Responsive Layout:** Fully optimized for mobile, tablet, and desktop viewports.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React 18
- **Language:** TypeScript (Strict typing, no explicit `any` types used)
- **Styling:** Tailwind CSS (Modern, utility-first UI)
- **Icons:** Lucide React
- **Build Tool:** Vite

---

## 🧠 Architectural Decisions & Best Practices

During the development, several conscious engineering decisions were made to prioritize **clean code**, **reusability**, and **performance**:

### 1. Separation of Concerns (Business Logic vs. UI)

- All state management, HTTP requests, and data mapping are decoupled from the UI and centralized inside the custom hook **`useTasks.ts`**.
- Presentation components (like `TaskCard` and `TaskColumn`) remain pure, lightweight, and predictable, receiving actions via callbacks.

### 2. Optimistic Updates for Fluid UX

- Operations like moving tasks between columns (`moveTask`) and deleting tasks (`deleteTask`) utilize **Optimistic Updates**.
- The local React state updates immediately to ensure zero UI lag, while the HTTP `PUT`/`DELETE` requests run concurrently in the background.

### 3. Bulletproof Custom Hook for LocalStorage

- The **`useLocalStorage`** hook is wrapped in `try/catch` blocks to protect the app from crashing in environments where storage is blocked (e.g., Safari Private Browsing) or when encountering corrupted data.
- It utilizes **Lazy Initialization** to ensure expensive read operations from `localStorage` only run once on mount.

### 4. Zero `any` Types in TypeScript

- ESLint rules were strictly followed. All data structures, API responses, and event handlings are fully typed to prevent type-safety bypasses.

---

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd <project-directory>
   ```
2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Running the Project:**
   To start the development server with hot-reload in your local browser

   ```bash
   npm run dev
   ```

4. **Building for Production:**
   To compile and bundle the application into highly optimized, production-ready static assets:
   ```bash
   npm run build
   ```
5. **Preview:**
   To preview the production build locally before deploying:
   ```bash
   npm run preview
   ```
