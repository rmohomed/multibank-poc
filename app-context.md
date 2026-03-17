This is a **very solid POC idea**, around Expo for enterprise/banking-type apps.

Want to validate:

- Multi-tenant architecture
- White-label support
- SSL pinning per customer
- Works with Expo Managed + CNG (Continuous Native Generation)

Let’s structure this properly like a real technical POC.

# POC Goal

Build a **single Expo Managed (CNG) app** that:

1. Supports multiple tenants (Customer A, B, C)
2. Allows white-label branding per tenant
3. Uses SSL pinning with different certificates per tenant
4. Can generate separate branded builds

---

## App Concept: **MultiBank Mobile**

A simple banking-style app with:

- Login Screen
- Dashboard
- Account List
- Transaction List
- Settings

Each tenant:

- Different logo
- Different primary color
- Different API base URL
- Different SSL certificate

---

# Architecture Design

## Multi-Tenant Strategy

**Build-time tenant injection with separate binaries**

Each customer gets:

- Separate binary (store listing / distribution channel)
- Separate bundle id
- Separate SSL certificate
- Separate branding

---

# What To Validate in POC

| Feature     | Expected Result             |
| ----------- | --------------------------- |
| Branding    | App name & logo changes     |
| Theme       | Primary color changes       |
| API URL     | Different API per tenant    |
| SSL Pinning | Rejects invalid cert        |
| Build       | Separate bundle ids         |
| OTA         | Validate behavior carefully |

---

# What This POC Will Prove

It will answer:

- Can Expo Managed handle enterprise white-label?
- Can we maintain CNG without ejecting?
- Is SSL pinning stable in this setup?
- What are the build automation costs?


- **tenantA** – Bank A Mobile (red theme, `api.tenanta.bank.local`)
- **tenantB** – Credit Union B (blue theme, `api.tenantb.bank.local`)

---

# SSL pinning behavior

- **Config**: Per-tenant `sslPins` in `app.config.ts`, passed to `extra.sslPins` at runtime.
- **Init**: `_layout.tsx` calls `initializeSslPinning(extra.sslPins)` on mount.
- **Tests**: Home screen has positive (pinned API) and negative (bad cert) buttons. Settings shows pinned hosts and last test result.
- **CNG**: Plugin is auto-linked; no manual native changes needed. Verify by running the negative test and confirming rejection.

---

# Tech suggestions

- keep a default `app.config.ts` file in the root and keep separate config files in each tenant folders. on the build proccess it should merge and override defualts.

- have a **base `.env` file** (e.g. `.env.base`) with shared defaults and one **tenant-specific env file per customer** (e.g. `.env.tenantA`, `.env.tenantB`). Build scripts should merge `env.base` + `env.<tenant>` and expose the result to Expo via `app.config.*.ts` / `extra`.

---

## Suggested Folder Structure

High-level structure for the Expo multi-tenant / white-label POC:

- **`app/`**: App screens, layouts, and navigation
  - **`app/(public)/`**: Public-facing routes (e.g. `login`, `onboarding`)
  - **`app/(private)/`**: Authenticated routes
    - `dashboard/`
    - `accounts/`
    - `transactions/`
    - `settings/`
  - **`app/_layout.tsx`**: Root layout, theme + tenant wiring, SSL pinning initialization

- **`tenants/`**: Per-tenant configuration + branding
  - **`tenants/tenantA/`**
    - `branding.ts` (colors, logo refs, display name)
    - `config.ts` (API base URL, feature flags)
    - `sslPins.json` or `sslPins.ts` (cert hashes / pin config)
  - **`tenants/tenantB/`**
    - same shape as `tenantA`
  - **`tenants/index.ts`**
    - Registry / loader: maps tenant key → strongly typed config/branding

- **`config/`**: Shared configuration & build-time wiring
  - `app.config.base.ts` (default Expo config; used by all tenants)
  - `app.config.tenantA.ts` (imports `app.config.base` and overrides: `name`, `slug`, `bundleIdentifier`, `extra.tenant`, `extra.sslPins`, etc.)
  - `app.config.tenantB.ts`
  - `tenant-env.ts` (helper that reads env/CLI and resolves current tenant key)

- **`src/theme/`**: Theming and design system
  - `index.ts` (exports helpers like `makeThemeForTenant(tenantConfig)`)
  - `tokens.ts` (spacing, typography, radius, etc.)
  - `components/` (themed primitives, e.g. `Button`, `Card`, `Typography`)

- **`src/features/`**: Domain-oriented feature modules
  - `auth/` (login, token handling, storage)
  - `accounts/`
  - `transactions/`
  - `settings/` (including SSL pinning test UI, tenant info display)

- **`src/api/`**: Networking layer
  - `client.ts` (base client that reads `tenantConfig.apiBaseUrl`)
  - `sslPinning.ts` (wrapper around the SSL pinning library, uses `extra.sslPins`)
  - `endpoints/` (e.g. `auth.ts`, `accounts.ts`, `transactions.ts`)

- **`src/lib/`**: Cross-cutting utilities
  - `logger.ts`
  - `storage.ts` (SecureStore / AsyncStorage helpers)
  - `env.ts` (typed env/`extra` access)

- **`assets/`**: Shared + tenant-specific assets
  - `fonts/`
  - `images/`
    - `logos/`
      - `tenantA.png`
      - `tenantB.png`

- **`scripts/`**: Build and automation scripts
  - `build-tenant.ts` (CLI: `yarn build --tenant=tenantA` → picks correct app config + env files)
  - `verify-ssl-pins.ts` (optional: sanity checks for pin config before build)

This layout keeps:

- **Tenant-specific concerns** isolated in `tenants/` + per-tenant `app.config.*.ts`
- **Shared logic** (features, API, theme, utilities) centralized under `src/`
- **Build-time wiring** explicit via `config/` and `scripts/`, making it easy to add new tenants.