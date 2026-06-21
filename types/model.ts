// Tipe data inti aplikasi Sarkasmeter.
// Mengikuti bentuk JSON yang dikembalikan oleh backend FastAPI (lihat metadata.json).

export type LabelSarkasme = "Sarkasme" | "Non-Sarkasme";

export type ModelSlug = "indobert" | "xlmr";

export interface PredictResponse {
  label: LabelSarkasme;
  confidence: number; // 0..1
  model_used: string; // nama tampilan, mis. "IndoBERT"
  threshold: number;
}

export interface ModelMetricValues {
  model: string; // nama tampilan
  accuracy: number;
  f1_macro: number;
  precision_macro: number;
  recall_macro: number;
}

export interface ModelLabelMap {
  "0": string;
  "1": string;
}

export interface ModelMetadataEntry {
  base_model: string;
  threshold: number;
  metrics: ModelMetricValues;
  label_map: ModelLabelMap;
}

export interface ModelMetricsResponse {
  best_model: string; // nama tampilan, mis. "IndoBERT"
  models: Record<ModelSlug, ModelMetadataEntry>;
}

export interface HistoryItem {
  id: string;
  text: string;
  label: LabelSarkasme;
  confidence: number;
  model_used: string;
  timestamp: number;
}
