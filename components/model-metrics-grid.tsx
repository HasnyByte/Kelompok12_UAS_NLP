"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Target, Crosshair, Radar, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { ModelMetricValues } from "@/types/model";

interface ModelMetricsGridProps {
  bestModelMetrics: ModelMetricValues | null;
  bestModelLabel: string | null;
  isLoading: boolean;
}

const STAT_CONFIG = [
  { key: "accuracy" as const, label: "Accuracy", icon: Target },
  { key: "precision_macro" as const, label: "Precision", icon: Crosshair },
  { key: "recall_macro" as const, label: "Recall", icon: Radar },
  { key: "f1_macro" as const, label: "F1-Score", icon: Award },
];

function AnimatedStat({ value }: { value: number }) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1.2, bounce: 0 });
  const [display, setDisplay] = React.useState("0.0%");

  React.useEffect(() => {
    motionValue.set(value * 100);
  }, [value, motionValue]);

  React.useEffect(() => {
    const unsubscribe = spring.on("change", (v) => setDisplay(`${v.toFixed(1)}%`));
    return unsubscribe;
  }, [spring]);

  return <span>{display}</span>;
}

export function ModelMetricsGrid({
  bestModelMetrics,
  bestModelLabel,
  isLoading,
}: ModelMetricsGridProps) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Metrik Model Terbaik
        </h2>
        <p className="mt-1 text-sm text-foreground/55">
          Model terbaik saat ini:{" "}
          <span className="font-medium text-foreground/75">
            {isLoading ? "Memuat..." : bestModelLabel ?? "Tidak diketahui"}
          </span>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STAT_CONFIG.map(({ key, label, icon: Icon }) => (
          <Card key={key} className="transition-shadow duration-200 hover:shadow-md">
            <CardContent className="flex flex-col gap-3 py-6">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon size={22} />
              </div>
              {isLoading || !bestModelMetrics ? (
                <Skeleton className="h-8 w-20" />
              ) : (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-display text-2xl font-bold tabular-nums text-foreground"
                >
                  <AnimatedStat value={bestModelMetrics[key]} />
                </motion.span>
              )}
              <span className="text-sm font-medium text-foreground/55">{label}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
