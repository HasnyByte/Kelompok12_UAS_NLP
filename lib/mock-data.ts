import type {
  ModelMetricsResponse,
  PredictResponse,
  LabelSarkasme,
} from "@/types/model";

// Mock data ini menjembatani UI selama backend FastAPI belum berjalan.
// Bentuknya mengikuti metadata.json persis: best_model berisi nama tampilan,
// sedangkan key di "models" berupa slug (indobert / xlmr).

export const mockMetrics: ModelMetricsResponse = {
  best_model: "IndoBERT",
  models: {
    indobert: {
      base_model: "indobenchmark/indobert-base-p1",
      threshold: 0.42,
      metrics: {
        model: "IndoBERT",
        accuracy: 0.8731,
        f1_macro: 0.8274,
        precision_macro: 0.8346,
        recall_macro: 0.8209,
      },
      label_map: { "0": "Non-Sarkasme", "1": "Sarkasme" },
    },
    xlmr: {
      base_model: "xlm-roberta-base",
      threshold: 0.47,
      metrics: {
        model: "XLM-RoBERTa",
        accuracy: 0.864,
        f1_macro: 0.849,
        precision_macro: 0.858,
        recall_macro: 0.841,
      },
      label_map: { "0": "Non-Sarkasme", "1": "Sarkasme" },
    },
  },
};

// Heuristik kasar di sisi klien hanya untuk mensimulasikan variasi hasil
// saat mode demo, bukan model sungguhan.
const SARCASM_HINTS = [
  "wah",
  "hebat",
  "pintar",
  "keren banget",
  "luar biasa",
  "mantap",
  "top",
  "wow",
];

function fakeConfidenceFromText(text: string): {
  label: LabelSarkasme;
  confidence: number;
} {
  const lower = text.toLowerCase();
  const hasHint = SARCASM_HINTS.some((hint) => lower.includes(hint));
  const hasQuestionOrExclaim = /[!?]{1,}$/.test(text.trim());

  let score = 0.5;
  if (hasHint) score += 0.22;
  if (hasQuestionOrExclaim) score += 0.08;
  if (text.length > 60) score += 0.05;

  // Sedikit variasi semu berdasarkan panjang teks agar tidak selalu identik.
  const variance = (text.length % 7) * 0.012;
  score = Math.min(0.97, Math.max(0.52, score + variance));

  const label: LabelSarkasme = score >= 0.6 ? "Sarkasme" : "Non-Sarkasme";
  const confidence =
    label === "Sarkasme" ? score : Math.min(0.95, 1.05 - score);

  return { label, confidence: Math.round(confidence * 1000) / 1000 };
}

export function mockPredict(text: string): PredictResponse {
  const { label, confidence } = fakeConfidenceFromText(text);
  return {
    label,
    confidence,
    model_used: mockMetrics.best_model,
    threshold: mockMetrics.models.indobert.threshold,
  };
}
