# MultiBank Mobile POC

Expo (Managed + CNG) proof-of-concept for a multi-tenant, white-label banking-style app.

This POC validates:
- Multi-tenant architecture with per-tenant runtime config
- White-label branding (app name/theme/logo)
- Per-tenant SSL pin configuration
- Separate tenant build wiring from one codebase

## Implemented Scope

- Tenants:
  - `tenantA` -> Bank A Mobile
  - `tenantB` -> Credit Union B
- App routes:
  - `app/(public)/login.tsx`
  - `app/(private)/dashboard/index.tsx`
  - `app/(private)/accounts/index.tsx`
  - `app/(private)/transactions/[accountId].tsx`
  - `app/(private)/settings/index.tsx`
- Shared layers:
  - `src/theme/` for tenant-aware theming
  - `src/features/` for auth/accounts/transactions/settings
  - `src/api/` for API client + endpoint wrappers + SSL pin test helpers
  - `tenants/` for tenant branding/config/pins registry
  - `config/` for composed Expo config and env resolution

## Project Structure

```text
app/
  (public)/
  (private)/
  _layout.tsx
assets/
config/
scripts/
src/
tenants/
app.config.ts
```

## Prerequisites

- Node 18+
- npm or yarn
- Expo CLI (via `npx expo ...`)

## Install

```bash
npm install
```

## Run Per Tenant

Start tenant A:

```bash
npm run dev:tenantA
```

Start tenant B:

```bash
npm run dev:tenantB
```

## Build / Export Per Tenant

iOS export:

```bash
npm run build:tenantA:ios
npm run build:tenantB:ios
```

Android export:

```bash
npm run build:tenantA:android
npm run build:tenantB:android
```

## Prebuild Per Tenant

iOS prebuild:

```bash
npm run prebuild:tenantA:ios
npm run prebuild:tenantB:ios
```

Android prebuild:

```bash
npm run prebuild:tenantA:android
npm run prebuild:tenantB:android
```

## Clean Android Build (Tenant A)

This command runs a full clean tenant flow:
- sets `EXPO_APP_ENV=tenantA`
- runs `expo prebuild --clean --platform android`
- runs `expo run:android --no-build-cache`

```bash
npm run build:clean:tenantA
```

## Environment Files

- `.env.base` shared defaults
- `.env.tenantA` tenant A overrides
- `.env.tenantB` tenant B overrides

> **Special note (POC only):** these `.env*` files are intentionally committed to the repository to demonstrate and test tenant override behavior end-to-end.
>
> Override order is:
> 1. `.env.base` (default values)
> 2. `.env.<tenant>` (tenant-specific overrides, e.g. `.env.tenantA`)
>
> Effective config is merged as `base -> tenant`, where tenant values win on key conflicts.

Current key used in this POC:
- `API_BASE_URL`

`app.config.ts` resolves tenant from `EXPO_APP_ENV` and injects tenant-specific `extra` values (tenant key, API URL, and SSL pins).

## SSL Pinning in This POC

- Pins are defined per tenant:
  - `tenants/tenantA/sslPins.ts`
  - `tenants/tenantB/sslPins.ts`
- Root layout initializes pinning on startup from active tenant config.
- Settings screen includes:
  - Positive test (`Test secure call`)
  - Negative test (`Test invalid certificate`)
- Pin schema sanity check:

```bash
npm run verify:ssl-pins
```

## Validation Checklist

- Branding/theme differ between tenants
- Active API URL reflects selected tenant
- SSL positive test succeeds
- SSL negative test reports expected rejection
- Tenant configs carry distinct bundle/package identifiers in Expo config outputs

## Notes

- This is a mock-data POC (no real banking backend integration).
- SSL pinning behavior is represented and wired through config/init/test flows suitable for POC validation.
