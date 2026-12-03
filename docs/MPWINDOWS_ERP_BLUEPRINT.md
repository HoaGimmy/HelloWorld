# MP WINDOWS ERP — Product Blueprint v1

## Product goal
A Vietnamese-first, responsive web application for MP WINDOWS to manage the complete aluminum-glass workflow from lead intake through quotation, contract, production, installation, acceptance, warranty, receivables, inventory, and management reporting.

## Delivery constraints
- Multi-user with role-based access; no public self-registration.
- Desktop and iPhone browser support.
- Currency: VND, display as 200.000.000 VNĐ.
- Preserve the existing MPWindows-CRM data. All database changes must be additive and reviewed after inspecting the current schema.
- The existing Flutter CRM branch remains intact. This ERP work is isolated on branch mpwindows-erp-v1.
- Supabase Auth + Postgres + Storage; row-level security for every exposed table.
- No service-role key in browser code.

## Roles and access
- Owner / Super Admin: all modules, settings, financial reports, user and role management.
- Sales: leads, customers, surveys, quotations, own projects, follow-ups.
- Technical / Survey: site surveys, drawings, technical specifications, production details.
- Production Manager: work orders, material takeoff, work stages, quality checks.
- Warehouse: item catalog, goods receipt/issue, stock adjustments, reservations.
- Installation Team: assigned delivery/install jobs, progress, photos, acceptance records.
- Accountant: contracts, receipts, payment schedules, receivables, payables, profitability.
- Read-only Manager: dashboards and permitted reports.

## Core modules
1. Dashboard: KPIs, sales funnel, contract value, production queue, installation calendar, overdue receivables.
2. CRM: customer, contact, source, owner, pipeline, follow-up timeline, tasks, appointments.
3. Projects & contracts: unique project code, customer, site, product scope, brands, aluminum series, colors, glass, hardware, area (m²), set count, contract value, files, milestones.
4. Quotations: versioned quote, line items, pricing rules, aluminum/glass/hardware/accessories, labor, transport, discounts, VAT, PDF export. Never overwrite a previously sent version.
5. Production: work order generated from signed scope; each opening/item has floor/location, item code, width, height, type, opening direction, series, finish, glass, hardware, quantity, area, drawings, notes, work-stage status.
6. Material takeoff: profile/accessory/glass BOM linked to catalog and price/cost version; planned vs actual consumption; waste factor configurable.
7. Factory workflow: cutting, machining, assembly, glazing, hardware, QC, packing, dispatch; responsible person, timestamps, photos, nonconformance.
8. Installation: schedule, crew, delivery, installation checklist, completion quantities, site photos, snag list, acceptance and customer sign-off.
9. Inventory: item master, warehouses, receipts, issues, transfers, reservations, stock ledger, reorder threshold.
10. Finance: contract payment milestones, receipts, remaining balance, expenses, supplier payables, project cost and gross margin.
11. Warranty & after-sales: warranty term, start/end date, service tickets, assignment, resolution, history.
12. Reports & audit: sales by person/period, project status, m² and set counts, material consumption, receivables aging, project profitability, audit trail.

## Initial relational model (logical)
- organizations, profiles, organization_members, role_permissions
- customers, customer_contacts, leads, activities, tasks, appointments
- projects, project_items, project_files, contracts, contract_versions
- quotations, quotation_versions, quotation_lines
- product_brands, aluminum_series, finish_colors, glass_types, hardware_brands, hardware_items, product_catalog
- production_orders, production_order_items, production_steps, material_boms, material_bom_lines, quality_checks
- warehouses, inventory_items, stock_movements, stock_reservations
- installation_jobs, installation_teams, installation_checklists, acceptance_records
- payment_schedules, receipts, expenses, supplier_invoices, warranty_cases
- audit_logs

## Key business rules
- Project, quote, contract, production order, and warranty each have immutable unique codes.
- A signed contract is the source for a production order; changes after approval create a revision/change order, not silent edits.
- Project area and quantity are stored per item and rolled up to the project.
- Receivable = contract amount + approved variations - received payments - approved credits.
- Inventory is ledger-based; never edit stock quantity directly.
- Production stage transitions record actor, time, and optional evidence.
- All financial changes are auditable.
- Soft archive for business records; no hard delete for contracts, receipts, stock movements, or audit logs.

## Phase 1 acceptance criteria
- Login and role-based navigation.
- Dashboard with clearly labeled sample/demo values until live data is connected.
- Customer and project list/detail/create flows.
- Project detail includes itemized door/window schedule.
- Quote and contract records with version history.
- Production work order with item-level dimensions and staged progress.
- Responsive layouts usable at 390px mobile width and desktop.
- Database schema reviewed against existing CRM before applying changes.
- RLS tests for each role before production use.

## Open configuration items (do not block the first prototype)
- Final role names and which staff belong to each role.
- Quote pricing formulas and current price books.
- Production stage names and whether every stage is mandatory.
- Warehouse structure and stock costing method.
- Logo assets and final brand palette.
