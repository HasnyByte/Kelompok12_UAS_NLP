"use client";

import * as React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { BarChart3, Radar as RadarIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { ModelMetricValues } from "@/types/model";

interface ModelComparisonChartProps {
  indobertMetrics: ModelMetricValues | null;
  xlmrMetrics: ModelMetricValues | null;
  bestModelLabel: string | null;
  isLoading: boolean;
}

type NumericMetricKey = "accuracy" | "precision_macro" | "recall_macro" | "f1_macro";

const METRIC_LABELS: { key: NumericMetricKey; label: string }[] = [
  { key: "accuracy", label: "Accuracy" },
  { key: "precision_macro", label: "Precision" },
  { key: "recall_macro", label: "Recall" },
  { key: "f1_macro", label: "F1-Score" },
];

const COLOR_INDOBERT = "#6366f1";
const COLOR_XLMR = "#f59e0b";

type ChartMode = "bar" | "radar";

export function ModelComparisonChart({
  indobertMetrics,
  xlmrMetrics,
  bestModelLabel,
  isLoading,
}: ModelComparisonChartProps) {
  const [mode, setMode] = React.useState<ChartMode>("bar");

  const chartData = React.useMemo(() => {
    if (!indobertMetrics || !xlmrMetrics) return [];
    return METRIC_LABELS.map(({ key, label }) => ({
      metric: label,
      IndoBERT: Math.round(indobertMetrics[key] * 1000) / 10,
      "XLM-RoBERTa": Math.round(xlmrMetrics[key] * 1000) / 10,
    }));
  }, [indobertMetrics, xlmrMetrics]);

  const indobertIsBest = bestModelLabel === "IndoBERT";

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-4 sm:items-center">
        <div>
          <CardTitle>Perbandingan &amp; Visualisasi Performa</CardTitle>
          <CardDescription>IndoBERT vs XLM-RoBERTa pada setiap metrik evaluasi.</CardDescription>
        </div>

        <div className="flex shrink-0 gap-1 rounded-xl bg-foreground/5 p-1">
          <button
            type="button"
            onClick={() => setMode("bar")}
            className={cn(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200",
              mode === "bar"
                ? "bg-white text-foreground shadow-sm"
                : "text-foreground/55 hover:text-foreground"
            )}
          >
            <BarChart3 size={16} />
            <span className="hidden sm:inline">Bar Chart</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("radar")}
            className={cn(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200",
              mode === "radar"
                ? "bg-white text-foreground shadow-sm"
                : "text-foreground/55 hover:text-foreground"
            )}
          >
            <RadarIcon size={16} />
            <span className="hidden sm:inline">Radar Chart</span>
          </button>
        </div>
      </CardHeader>

      <CardContent className="pb-6">
        {isLoading || chartData.length === 0 ? (
          <Skeleton className="h-[320px] w-full" />
        ) : (
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {mode === "bar" ? (
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" vertical={false} />
                  <XAxis
                    dataKey="metric"
                    tick={{ fontSize: 12, fill: "#1e1b2e99" }}
                    axisLine={{ stroke: "#e4e4e7" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#1e1b2e99" }}
                    axisLine={false}
                    tickLine={false}
                    unit="%"
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e4e4e7",
                      fontSize: 13,
                    }}
                    formatter={(value) => `${value}%`}
                  />
                  <Legend
                    formatter={(value) => (
                      <span className="inline-flex items-center gap-1 text-xs">
                        {value}
                        {(value === "IndoBERT" && indobertIsBest) ||
                        (value === "XLM-RoBERTa" && !indobertIsBest) ? (
                          <span className="ml-1 rounded-full bg-accent-warm/15 px-2 py-0.5 text-[10px] font-semibold text-accent-warm">
                            Terbaik
                          </span>
                        ) : null}
                      </span>
                    )}
                  />
                  <Bar dataKey="IndoBERT" fill={COLOR_INDOBERT} radius={[6, 6, 0, 0]} />
                  <Bar dataKey="XLM-RoBERTa" fill={COLOR_XLMR} radius={[6, 6, 0, 0]} />
                </BarChart>
              ) : (
                <RadarChart data={chartData}>
                  <PolarGrid stroke="#e4e4e7" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12, fill: "#1e1b2e99" }} />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fontSize: 10, fill: "#1e1b2e66" }}
                  />
                  <Radar
                    name="IndoBERT"
                    dataKey="IndoBERT"
                    stroke={COLOR_INDOBERT}
                    fill={COLOR_INDOBERT}
                    fillOpacity={0.22}
                  />
                  <Radar
                    name="XLM-RoBERTa"
                    dataKey="XLM-RoBERTa"
                    stroke={COLOR_XLMR}
                    fill={COLOR_XLMR}
                    fillOpacity={0.18}
                  />
                  <Legend
                    formatter={(value) => (
                      <span className="inline-flex items-center gap-1 text-xs">
                        {value}
                        {(value === "IndoBERT" && indobertIsBest) ||
                        (value === "XLM-RoBERTa" && !indobertIsBest) ? (
                          <span className="ml-1 rounded-full bg-accent-warm/15 px-2 py-0.5 text-[10px] font-semibold text-accent-warm">
                            Terbaik
                          </span>
                        ) : null}
                      </span>
                    )}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e4e4e7",
                      fontSize: 13,
                    }}
                    formatter={(value) => `${value}%`}
                  />
                </RadarChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
