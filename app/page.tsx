"use client";

import * as React from "react";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { TweetInputForm } from "@/components/tweet-input-form";
import { PredictionResult } from "@/components/prediction-result";
import { HistoryExamplesTabs } from "@/components/history-examples-tabs";
import { ModelMetricsGrid } from "@/components/model-metrics-grid";
import { ModelComparisonChart } from "@/components/model-comparison-chart";
import { predictSarcasm, getModelMetrics } from "@/lib/api";
import type {
  HistoryItem,
  ModelMetricsResponse,
  PredictResponse,
} from "@/types/model";

const MAX_HISTORY = 8;

// Memetakan nama tampilan ("IndoBERT") ke slug key di metadata.json ("indobert").
function resolveBestModelSlug(
  metrics: ModelMetricsResponse,
): "indobert" | "xlmr" {
  const bestLabel = metrics.best_model.toLowerCase();
  if (bestLabel.includes("xlm")) return "xlmr";
  return "indobert";
}

export default function AnalisisPage() {
  const [inputText, setInputText] = React.useState("");
  const [isPredicting, setIsPredicting] = React.useState(false);
  const [result, setResult] = React.useState<PredictResponse | null>(null);
  const [resultIsMock, setResultIsMock] = React.useState(false);
  const [history, setHistory] = React.useState<HistoryItem[]>([]);

  const [metrics, setMetrics] = React.useState<ModelMetricsResponse | null>(
    null,
  );
  const [isMetricsLoading, setIsMetricsLoading] = React.useState(true);

  const formSectionRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let isMounted = true;

    async function loadMetrics() {
      setIsMetricsLoading(true);
      const { data, isMock } = await getModelMetrics();
      if (!isMounted) return;
      setMetrics(data);
      setIsMetricsLoading(false);
      if (isMock) {
        toast.info("Memuat metrik dalam Mode Demo karena API tidak terhubung.");
      }
    }

    loadMetrics().catch(() => {
      if (isMounted) {
        setIsMetricsLoading(false);
        toast.error("Gagal memuat metrik model. Coba muat ulang halaman.");
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleAnalyze(text: string) {
    setIsPredicting(true);
    try {
      const { data, isMock } = await predictSarcasm(text);
      setResult(data);
      setResultIsMock(isMock);

      const newItem: HistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        text,
        label: data.label,
        confidence: data.confidence,
        model_used: data.model_used,
        timestamp: Date.now(),
      };
      setHistory((prev) => [newItem, ...prev].slice(0, MAX_HISTORY));

      if (isMock) {
        toast.info("Hasil ini dari Mode Demo, bukan model sungguhan.");
      }
    } catch {
      toast.error("Analisis gagal diproses. Silakan coba lagi.");
    } finally {
      setIsPredicting(false);
    }
  }

  function handleClearHistory() {
    setHistory([]);
  }

  function handleExampleClick(text: string) {
    setInputText(text);
    formSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  const bestSlug = metrics ? resolveBestModelSlug(metrics) : null;
  const bestModelMetrics =
    bestSlug && metrics ? metrics.models[bestSlug].metrics : null;
  const indobertMetrics = metrics ? metrics.models.indobert.metrics : null;
  const xlmrMetrics = metrics ? metrics.models.xlmr.metrics : null;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />

        <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 pb-16 pt-8 sm:px-6 sm:pt-10">
          <TweetInputForm
            ref={formSectionRef}
            value={inputText}
            onValueChange={setInputText}
            onSubmit={handleAnalyze}
            isLoading={isPredicting}
          />

          <PredictionResult result={result} isMock={resultIsMock} />

          <HistoryExamplesTabs
            history={history}
            onClearHistory={handleClearHistory}
            onExampleClick={handleExampleClick}
          />
        </div>

        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 pb-20 sm:px-6">
          <ModelMetricsGrid
            bestModelMetrics={bestModelMetrics}
            bestModelLabel={metrics?.best_model ?? null}
            isLoading={isMetricsLoading}
          />

          <ModelComparisonChart
            indobertMetrics={indobertMetrics}
            xlmrMetrics={xlmrMetrics}
            bestModelLabel={metrics?.best_model ?? null}
            isLoading={isMetricsLoading}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
