# VitalFlow architecture

## Overview

VitalFlow is a **monorepo** with three clients and one backend:

```
packages/shared     ← cross-platform contracts (metric IDs, ECG codes)
        ↓
ios/                ← writes HealthKit data to Supabase
web/                ← reads data, auth UI, charts
supabase/           ← Postgres schema, RLS, Auth
```

There is **no custom API server**. Supabase provides Postgres, Auth, and PostgREST.

## Data flow

```mermaid
flowchart LR
  subgraph iphone [iOS]
    HK[HealthKit]
    App[VitalFlow SwiftUI]
    HK --> App
  end
  subgraph cloud [Supabase]
    Auth[Auth JWT]
    PG[(Postgres)]
    App -->|"upsert"| PG
    Auth --> PG
  end
  subgraph browser [Web SPA]
    Site[React dashboard]
    Site -->|"select"| PG
    Site --> Auth
  end
```

| Layer | Responsibility |
|-------|----------------|
| **iOS** | HealthKit read, batch upsert to `health_samples` and `ecg_waveforms` |
| **Supabase** | Storage, RLS (`user_id = auth.uid()`), email auth |
| **Web** | Sign-in, charts, settings (`user_metadata`) |
| **GitHub Pages** | Static hosting for the web build only |

## Repository layout

```
VitaFlow/
├── packages/shared/          # metrics.json, ecg-classification.json
├── supabase/
│   ├── config.toml           # Supabase CLI
│   ├── migrations/
│   └── seed.sql
├── ios/VitalFlow/VitalFlow/
│   ├── App/                  # SwiftUI shell
│   ├── Features/
│   │   ├── HealthKit/
│   │   └── Sync/
│   └── Core/
│       ├── Supabase/
│       └── Models/
├── web/src/
│   ├── app/                  # App shell, routing
│   ├── features/             # auth, dashboard, ecg, settings
│   ├── entities/             # health-sample domain
│   └── shared/               # api, i18n, theme, ui
└── docs/
```

## Auth

Both clients use **Supabase email/password** with the same project URL and anon key. After sign-in, JWT scopes all queries via RLS.

## Deployment

| Component | How |
|-----------|-----|
| Web | GitHub Actions → GitHub Pages (`.github/workflows/deploy-web.yml`) |
| Supabase | Hosted project; migrations via SQL Editor or `supabase db push` |
| iOS | Xcode → physical iPhone (local install) |

See [data-contract.md](./data-contract.md) for metric IDs and sync rules.
