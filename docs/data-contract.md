# Data contract

**Source of truth:** `packages/shared/metrics.json` and `packages/shared/ecg-classification.json`.

When adding or changing a metric, update the JSON first, then web (`entities/health-sample/`) and iOS (`Features/Sync/SyncMetric.swift`).

## Tables

### `health_samples`

| Column | Type | Notes |
|--------|------|-------|
| `user_id` | uuid | `auth.users.id` |
| `metric_type` | text | See metrics below |
| `value` | double | Scalar value |
| `unit` | text | Optional |
| `recorded_at` | timestamptz | Sample time |

Unique: `(user_id, metric_type, recorded_at)`.

### `ecg_waveforms`

Full Apple Watch ECG voltage arrays. Linked by `hk_sample_uuid`. Classification code matches `ecg_classification` in `health_samples`.

## Metric types (`health_samples.metric_type`)

| ID | Category | Unit | iOS sync | Web pages |
|----|----------|------|----------|-----------|
| `heart_rate` | vital | count/min | `SyncMetric.heartRate` | Data |
| `respiratory_rate` | vital | count/min | `SyncMetric.respiratoryRate` | Data |
| `body_temperature` | vital | degC | `SyncMetric.bodyTemperature` | Data |
| `oxygen_saturation` | vital | % | `SyncMetric.oxygenSaturation` | Data |
| `ecg_classification` | ecg | — | `SyncMetric.ecg` | ECG |
| `sleep_asleep_hours` | sleep | h | `SyncMetric.sleep` | Sleep |
| `sleep_phase_core_hours` | sleep | h | HealthKitManager | Sleep |
| `sleep_phase_deep_hours` | sleep | h | HealthKitManager | Sleep |
| `sleep_phase_rem_hours` | sleep | h | HealthKitManager | Sleep |
| `sleep_phase_awake_hours` | sleep | h | HealthKitManager | Sleep |
| `sleep_phase_unspecified_hours` | sleep | h | HealthKitManager | Sleep |

## ECG classification codes

| Code | HealthKit case | Meaning (uk) |
|------|----------------|--------------|
| 0 | sinusRhythm | Синусовий ритм |
| 1 | atrialFibrillation | Фібриляція передсердь |
| 2 | inconclusiveOther | Невизначено (інше) |
| 3 | inconclusivePoorReading | Невизначено (сигнал) |
| 4 | inconclusiveHighHeartRate | Невизначено (високий пульс) |
| 5 | inconclusiveLowHeartRate | Невизначено (низький пульс) |
| 98 | notSet | Без класифікації |
| 99 | unrecognized | Невідомо |

iOS: `HealthKitManager.ecgClassificationCode`. Web: `@vitaflow/shared` → `ECG_CLASS_LABELS`.

## User preferences (web only today)

| Key | Location | Purpose |
|-----|----------|---------|
| `dashboard_visible_metrics` | `auth.users.user_metadata` | Which metrics to show on charts |
| `theme`, `locale`, name fields | `user_metadata` | UI preferences |

iOS sync selection is stored in **UserDefaults** (`SyncPreferencesStorage`) — not yet unified with web.

## Sync rules (iOS)

- Upsert chunks of 120 rows into `health_samples`
- ECG waveforms upserted per row into `ecg_waveforms`
- Background refresh ~24h via `BGAppRefreshTask`

## Security

- Clients use **anon key + user JWT** only
- RLS: users read/write **own rows** only
- Do not commit `web/.env` or real `Secrets.swift` values
