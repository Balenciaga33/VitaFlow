# @vitaflow/shared

Single source of truth for cross-platform data contracts between iOS, web, and Supabase.

## Files

| File | Purpose |
|------|---------|
| `metrics.json` | `health_samples.metric_type` IDs, categories, units, HealthKit mapping |
| `ecg-classification.json` | ECG classification codes (`HKElectrocardiogram.Classification` → Int) |

## Consumers

- **Web:** `import { METRICS, ECG_CLASSIFICATION } from "@vitaflow/shared"`
- **iOS:** keep `SyncMetric.swift` and `HealthKitManager.ecgClassificationCode` aligned manually; see `ios/VitalFlow/VitalFlow/Core/Models/MetricCatalog.swift`
- **Docs:** `docs/data-contract.md`

When adding a metric, update `metrics.json` first, then web entities and iOS `SyncMetric`.
