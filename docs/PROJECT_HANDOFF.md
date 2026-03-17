# MultiBank POC - Project Handoff

## 1) What this repository is

This project is an Expo (Managed + CNG) proof of concept for a multi-tenant, white-label mobile banking app from a single codebase.

It demonstrates:
- Tenant-specific branding (name/theme/logo)
- Tenant-specific runtime config (API base URL)
- Tenant-specific Expo build config (bundle/package identifiers)
- Tenant-driven build scripts for export/prebuild/clean Android run

Current tenants:
- `tenantA` -> Bank A Mobile
- `tenantB` -> Credit Union B

---

## 2) POC goals and validation points

This POC is built to answer:
- Can we maintain one codebase for multiple branded apps?
- Can Expo Managed workflow + CNG support tenant-specific binaries?
- Can tenant switching be automated via environment and config composition?
- What build/developer workflow is required for clean tenant runs?

Validation checklist:
- Branding and theme differ by tenant
- Runtime API URL changes by tenant
- Expo config outputs different package/bundle IDs per tenant
- Tenant-specific prebuild/export scripts run successfully

---

## 3) High-level architecture

### App and routing
- `app/(public)/` contains unauthenticated routes (login)
- `app/(private)/` contains authenticated routes (dashboard/accounts/transactions/settings)
- `app/_layout.tsx` wires tenant and app initialization at root

### Tenant model
- `tenants/` holds per-tenant files:
  - `branding.ts`
  - `config.ts`
  - `sslPins.ts`
- `tenants/index.ts` is the typed tenant registry and active-tenant resolver

### Expo config composition
- `app.config.ts` is the entry point used by Expo CLI
- `config/app.config.base.ts` provides shared Expo config
- `config/app.config.tenantA.ts` and `config/app.config.tenantB.ts` apply tenant overrides
- `config/tenant-env.ts` resolves tenant key and merges environment files

### Feature/API/theme layering
- `src/features/` domain-level logic (auth/accounts/transactions/settings)
- `src/api/` API client and endpoint wrappers
- `src/theme/` design tokens and themed UI primitives
- `src/lib/` shared utilities (env/logger/storage)

---

## 4) Environment and override flow

Environment files used in repo:
- `.env.base`
- `.env.tenantA`
- `.env.tenantB`

Merge order:
1. `.env.base`
2. `.env.<tenant>`

Tenant values override base values on conflicts.

Tenant selection:
- `EXPO_APP_ENV=tenantA` or `EXPO_APP_ENV=tenantB`
- Default fallback is `tenantA` if unknown/missing

Note:
- In this POC, `.env*` files are intentionally committed to demonstrate full override behavior in source control.

---

## 5) Build and run commands

## Developer run
- `npm run dev:tenantA`
- `npm run dev:tenantB`

## Export builds
- `npm run build:tenantA:ios`
- `npm run build:tenantA:android`
- `npm run build:tenantB:ios`
- `npm run build:tenantB:android`

## Prebuild
- `npm run prebuild:tenantA:ios`
- `npm run prebuild:tenantA:android`
- `npm run prebuild:tenantB:ios`
- `npm run prebuild:tenantB:android`

## Clean Android runs (recommended when switching tenants)
- `npm run build:clean:tenantA`
- `npm run build:clean:tenantB`

These clean scripts perform:
1. Tenant env injection (`EXPO_APP_ENV`)
2. `expo config --type public` validation
3. `expo prebuild --clean --platform android`
4. `expo run:android --no-build-cache`

---

## 6) Current implementation decisions

### SSL pinning status in this repository
- Per-tenant pin definitions are present in `tenants/*/sslPins.ts`
- App initialization and test hooks are present
- Current runtime behavior in `src/api/sslPinning.ts` is mock/test-oriented
- `expo-ssl-pinning` was removed due to Android compile incompatibility in current stack

Implication:
- This repo validates config/wiring/test flow for pinning, but not production-grade native pin enforcement at this time

### Why this matters
- Build stability and tenant workflow are currently prioritized
- Native pinning should be reintroduced with a library/version matrix compatible with Expo SDK 54 + RN 0.81

---

## 7) Known warnings and caveats

### Non-blocking warning seen during CLI runs
- `MODULE_TYPELESS_PACKAGE_JSON` warning for TS config files imported by Node
- Cause: Node detects ESM syntax in TS config context
- Impact: warning/perf overhead only; does not block build

### Android build requirements
- Android emulator running or device connected is required for `expo run:android`
- Clean scripts remove and regenerate native Android project each run

### Repo state
- This is an in-progress POC branch with broad changes across app/config/scripts
- No production hardening assumptions should be made yet

---

## 8) How to extend with a new tenant (tenantC)

1. Add files:
- `tenants/tenantC/branding.ts`
- `tenants/tenantC/config.ts`
- `tenants/tenantC/sslPins.ts`

2. Register in `tenants/index.ts`:
- Add `tenantC` to `TenantKey` and `TENANTS`

3. Add Expo config:
- `config/app.config.tenantC.ts`
- Update `app.config.ts` and tenant resolver logic to include `tenantC`

4. Add env file:
- `.env.tenantC`

5. Add scripts in `package.json`:
- dev/build/prebuild/build-clean entries for `tenantC`

6. Validate:
- `expo config --type public` with `EXPO_APP_ENV=tenantC`
- Android clean build script and tenant branding/runtime checks

---

## 9) Suggested next milestones

For production readiness, prioritize:
- Reintroduce real native SSL pinning compatible with current Expo/RN versions
- Add automated smoke tests per tenant (startup, login, dashboard, settings)
- Add CI jobs for tenant config validation and script execution
- Define release/versioning strategy per tenant binary
- Add secrets strategy if moving from committed `.env*` POC pattern

---

## 10) Quick leadership summary

The core multi-tenant white-label architecture is in place and operational for tenant-aware config, theming, routing, and build orchestration from one codebase. Tenant-specific clean Android workflows are automated and reproducible. The main remaining gap for enterprise readiness is native SSL pinning implementation compatibility and broader production hardening.
