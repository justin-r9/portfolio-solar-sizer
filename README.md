# Iyidobi System Sizer ⚡

> **Industrial-Grade Solar Load Calculator**
>
> A high-precision, client-side engineering tool designed for the Nigerian solar market. Unlike typical lead-gen calculators, this tool prioritizes "Raw Engineering Power" with a physics-based engine and a transient, zero-footprint architecture.

![Project Status](https://img.shields.io/badge/Status-Production-success)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🏗️ Tech Stack

-   **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
-   **Validation:** [Zod](https://zod.dev/)
-   **Icons:** [Lucide React](https://lucide.dev/)

## ✨ Key Features

### 1. Zero-Footprint Architecture
The application runs entirely in **transient memory**. No database, no `localStorage`, no cookies. This ensures absolute privacy on shared devices and seamless session resets.

### 2. "Ghost Receipt" Print Strategy 🖨️
Press `Ctrl+P` to witness the transformation. The vibrant, Neo-Brutalist UI vanishes, replaced by a **Stark Engineering Manifest**. This print-optimized view serves as an official technical specification suitable for installation quotes.
-   Includes a unique **REF ID** (e.g., `IYI-20260214-A7B2`).
-   Appends full **Engineering Rationale** for Inverter, Battery, and Panel choices.

### 3. Real-Time Physics Engine
Complex sizing algorithms run instantly on the client:
-   **Inverter:** Dual-threshold sizing (Continuous Load vs. Surge/2.0).
-   **Batteries:** Hybrid constraint logic (Energy Capacity vs. Discharge Amperage) with C-Rate limits.
-   **Solar:** Recovery method based on daily Wh and 5.0 peak sun hours.

### 4. Neo-Brutalist Design System
Aesthetic directive: *"Don't make it look like a startup. Make it look like a generator control panel."*
-   High-Volt Yellow (`#FFDE00`) & Error Red (`#FF4D4D`).
-   Hard shadows, heavy borders, and monospaced typography.
-   Tactile interaction feedback.

---

## 🚀 Getting Started

### Prerequisites
-   Node.js 18+
-   npm / yarn / pnpm

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/YOUR_USERNAME/iyidobi-solar-sizer.git
    cd iyidobi-solar-sizer
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 📂 Project Brief / Case Study

**Objective:**
The goal was to engineer a high-precision, industrial-grade solar load calculator for the Nigerian market that eliminates the need for technical consultation calls by empowering users to accurately size inverters, batteries, and panels themselves.

**Constraint:**
The tool needed to function entirely in transient memory (zero database or localStorage) for privacy on shared devices, while generating an official "Engineering Manifest" via a custom print-to-PDF styling engine.
