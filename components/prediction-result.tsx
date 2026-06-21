"use client";

import * as React from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MessageCircleWarning, MessageCircleCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { PredictResponse } from "@/types/model";
import { cn } from "@/lib/utils";

interface PredictionResultProps {
  result: PredictResponse | null;
  isMock: boolean;
}

function AnimatedPercent({ value }: { value: number }) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1.1, bounce: 0 });
  const rounded = useTransform(spring, (v) => `${Math.round(v)}%`);
  const [display, setDisplay] = React.useState("0%");

  React.useEffect(() => {
    motionValue.set(value * 100);
  }, [value, motionValue]);

  React.useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => setDisplay(v));
    return unsubscribe;
  }, [rounded]);

  return <span>{display}</span>;
}

export function PredictionResult({ result, isMock }: PredictionResultProps) {
  return (
    <AnimatePresence>
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <Card>
            <CardContent className="py-6">
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {result.label === "Sarkasme" ? (
                      <Badge variant="sarkasme" size="lg">
                        <MessageCircleWarning size={18} />
                        Sarkasme
                      </Badge>
                    ) : (
                      <Badge variant="non" size="lg">
                        <MessageCircleCheck size={18} />
                        Non-Sarkasme
                      </Badge>
                    )}
                  </div>
                  {isMock && <Badge variant="warm">Mode Demo</Badge>}
                </div>

                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <span className="text-sm font-medium text-foreground/60">
                      Tingkat keyakinan
                    </span>
                    <span className="font-display text-2xl font-bold tabular-nums text-foreground">
                      <AnimatedPercent value={result.confidence} />
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-foreground/8">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence * 100}%` }}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                      className={cn(
                        "h-full rounded-full",
                        result.label === "Sarkasme" ? "bg-label-sarkasme" : "bg-label-non"
                      )}
                    />
                  </div>
                </div>

                <p className="text-sm text-foreground/55">
                  Diprediksi menggunakan {result.model_used}.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
