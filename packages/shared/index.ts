import ecgClassificationData from "./ecg-classification.json";
import metricsData from "./metrics.json";

export type MetricCategory = "vital" | "sleep" | "ecg";

export interface MetricDefinition {
  id: string;
  category: MetricCategory;
  unit: string | null;
  healthKit?: Record<string, string | boolean>;
  iosSyncKey?: string;
}

export interface EcgClassificationCode {
  code: number;
  hkCase: string;
  labelUk: string;
  labelShortUk: string;
}

export const METRICS = metricsData.metrics as unknown as MetricDefinition[];
export const ECG_CLASSIFICATION = ecgClassificationData.codes as EcgClassificationCode[];

export const ECG_METRIC_ID = "ecg_classification" as const;

export const METRIC_IDS = METRICS.map((m) => m.id);

export const VITAL_METRIC_IDS = METRICS.filter((m) => m.category === "vital").map((m) => m.id);
export const SLEEP_METRIC_IDS = METRICS.filter((m) => m.category === "sleep").map((m) => m.id);
export const DATA_METRIC_IDS = METRICS.filter((m) => m.category !== "ecg").map((m) => m.id);
export const DASHBOARD_METRIC_IDS = METRICS.map((m) => m.id);

export const ECG_CLASS_LABELS: Record<number, string> = Object.fromEntries(
  ECG_CLASSIFICATION.map((c) => [c.code, c.labelUk]),
);

export const ECG_AXIS_SHORT: Record<number, string> = Object.fromEntries(
  ECG_CLASSIFICATION.map((c) => [c.code, c.labelShortUk]),
);

export function isSleepHoursMetric(metric: string): boolean {
  return metric === "sleep_asleep_hours" || metric.startsWith("sleep_phase_");
}
