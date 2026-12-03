# MP WINDOWS ERP Web — Prototype v1

Responsive Next.js interface for MP WINDOWS internal operations.

## Run locally
```bash
cd web
npm install
npm run dev
```

Open http://localhost:3000.

## Current state
- Responsive dashboard shell with navigation for all core modules.
- KPI cards, sales pipeline, contract chart, project list, factory queue, receivables.
- Search filter for sample projects.
- New-record modal with shortcuts into modules.
- All figures are clearly marked as illustrative demo data in the UI.

## Not connected yet
Authentication, role permissions, live Supabase records, file storage, quote calculations, production transactions and financial posting are not enabled in this UI prototype. These will be wired only after the existing Supabase schema and data have been inspected and a safe additive migration plan is approved.
