import type { User } from "@supabase/supabase-js";
import {
  DASHBOARD_METRIC_IDS,
  DATA_METRIC_IDS,
  ECG_METRIC_ID,
  isSleepHoursMetric,
  SLEEP_METRIC_IDS,
  VITAL_METRIC_IDS,
} from "@vitaflow/shared";

/** Key in `user.user_metadata` for which metrics to show on the dashboard. */
export const DASHBOARD_VISIBLE_METRICS_KEY = "dashboard_visible_metrics";

export { ECG_METRIC_ID, isSleepHoursMetric };

/** Vital signs only (no sleep, no ECG). */
export const VITAL_METRIC_OPTIONS: { id: string }[] = VITAL_METRIC_IDS.map((id) => ({ id }));

/** Sleep metrics only — for the Sleep page. */
export const SLEEP_METRIC_OPTIONS: { id: string }[] = SLEEP_METRIC_IDS.map((id) => ({ id }));

/** Data home: vitals + sleep, no ECG (ECG classification lives under ECG). */
export const DATA_METRIC_OPTIONS: { id: string }[] = DATA_METRIC_IDS.map((id) => ({ id }));

/** All toggles in settings (including ECG — for compatibility with saved profiles). */
export const DASHBOARD_METRIC_OPTIONS: { id: string }[] = DASHBOARD_METRIC_IDS.map((id) => ({ id }));

/** Comparison: same as Data (no ECG). */
export const COMPARISON_METRIC_OPTIONS: { id: string }[] = DATA_METRIC_IDS.map((id) => ({ id }));

const ALLOWED = new Set(DASHBOARD_METRIC_OPTIONS.map((o) => o.id));

/**
 * `null` — user has not saved a choice yet; show every metric that has data.
 * Array (may be empty) — explicit selection.
 */
export function getDashboardVisibleMetrics(user: User): string[] | null {
  const v = user.user_metadata?.[DASHBOARD_VISIBLE_METRICS_KEY];
  if (v === undefined || v === null) return null;
  if (!Array.isArray(v)) return null;
  return v.filter((x): x is string => typeof x === "string" && ALLOWED.has(x));
}

/** Default form selection: all enabled when there was no saved restriction. */
export function getDefaultMetricSelection(user: User): string[] {
  const pref = getDashboardVisibleMetrics(user);
  if (pref === null) return DASHBOARD_METRIC_OPTIONS.map((o) => o.id);
  return pref;
}
