# PawPrint Petstore (pet-store-ui)

A minimal Petstore web app built with **Next.js** and **TailwindCSS**, designed **TDD-first**.  
Core flow: **Create Pet → List Inventory → Evaluate Match (AI) → Adopt**.

This project intentionally starts small and production-minded: stable selectors, typed contracts, and a clean path to adding an AI-backed API.

---

## Why this exists
Most demos jump straight to “AI features” without a system behind them. PawPrint Petstore treats AI as a **decision-support layer**:

- The adopter fills out a profile
- The system evaluates adopter ↔ pet compatibility
- The LLM returns a **structured match conclusion**
- The UI renders a **personalized adoption description** that is explicitly derived from that conclusion

---

## MVP Scope (v0)
### Features
- Pet inventory:
    - Empty state
    - Add pet (name, type, age)
    - List pets
    - Adopt pet (status changes to `adopted`)
- Adopter profile:
    - Store a single adopter profile in UI state (v0)
- AI match evaluation:
    - “Evaluate match” generates:
        - match score (0–100)
        - verdict (`strong_match` | `medium_match` | `not_recommended`)
        - reasons + cautions
        - **personalized description written from the evaluation conclusion**


---

## Tech Stack
- Next.js (App Router recommended)
- React + TypeScript
- TailwindCSS
- Validation: Zod (for AI JSON response safety)
- Testing (recommended):
    - E2E: Playwright
    - Unit: Vitest or Jest

---

## Getting Started

### Prerequisites
- Node.js 18+ (recommended 20+)
- npm / pnpm / yarn

### Install
```bash
npm install
# pet-store-ui
