import type { PredictResponse, ModelMetricsResponse } from "@/types/model";
import { mockPredict, mockMetrics } from "@/lib/mock-data";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export interface ApiResult<T> {
  data: T;
  isMock: boolean;
}

/**
 * Mengirim teks ke backend FastAPI untuk diprediksi.
 * Jika NEXT_PUBLIC_API_BASE_URL tidak diset atau request gagal,
 * otomatis pakai mock data agar UI tetap bisa dijalankan saat development.
 */
export async function predictSarcasm(text: string): Promise<ApiResult<PredictResponse>> {
  if (!API_BASE_URL) {
    return { data: mockPredict(text), isMock: true };
  }

  try {
    const res = await fetch(`${API_BASE_URL}/api/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (!res.ok) {
      throw new Error(`Permintaan prediksi gagal dengan status ${res.status}`);
    }

    const data = (await res.json()) as PredictResponse;
    return { data, isMock: false };
  } catch {
    return { data: mockPredict(text), isMock: true };
  }
}

/**
 * Mengambil metrik performa model terbaru dari backend FastAPI.
 * Fallback otomatis ke mock data jika base URL belum diset atau fetch gagal.
 */
export async function getModelMetrics(): Promise<ApiResult<ModelMetricsResponse>> {
  if (!API_BASE_URL) {
    return { data: mockMetrics, isMock: true };
  }

  try {
    const res = await fetch(`${API_BASE_URL}/api/metrics`);

    if (!res.ok) {
      throw new Error(`Permintaan metrik gagal dengan status ${res.status}`);
    }

    const data = (await res.json()) as ModelMetricsResponse;
    return { data, isMock: false };
  } catch {
    return { data: mockMetrics, isMock: true };
  }
}
