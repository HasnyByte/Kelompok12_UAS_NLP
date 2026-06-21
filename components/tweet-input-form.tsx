"use client";

import * as React from "react";
import { Shuffle, Sparkles, Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getRandomExample } from "@/lib/example-sentences";
import { cn } from "@/lib/utils";

const MAX_CHARS = 280;

interface TweetInputFormProps {
  value: string;
  onValueChange: (value: string) => void;
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

export const TweetInputForm = React.forwardRef<HTMLDivElement, TweetInputFormProps>(
  function TweetInputForm({ value, onValueChange, onSubmit, isLoading }, ref) {
    const charCount = value.length;
    const isOverLimit = charCount > MAX_CHARS;
    const isEmpty = value.trim().length === 0;

    function handleRandomExample() {
      const example = getRandomExample(value);
      onValueChange(example.text);
    }

    function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      if (isEmpty || isOverLimit || isLoading) return;
      onSubmit(value.trim());
    }

    return (
      <div ref={ref}>
        <Card>
          <CardHeader>
            <CardTitle>Analisis Kalimat</CardTitle>
            <CardDescription>
              Tulis kalimat yang ingin diperiksa nada sindirannya.
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent>
              <div className="relative">
                <textarea
                  value={value}
                  onChange={(e) => onValueChange(e.target.value)}
                  placeholder="Tulis atau tempel kalimat di sini, misalnya: Wah, hebat sekali, hujan deras pas baru cuci motor."
                  rows={5}
                  className={cn(
                    "w-full resize-none rounded-xl border border-border bg-background/60 p-4 text-sm leading-relaxed text-foreground placeholder:text-foreground/40 transition-colors duration-200",
                    "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
                    isOverLimit && "border-label-sarkasme focus:border-label-sarkasme focus:ring-label-sarkasme/20"
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-3 right-3 text-xs font-medium tabular-nums",
                    isOverLimit ? "text-label-sarkasme" : "text-foreground/40"
                  )}
                >
                  {charCount}/{MAX_CHARS}
                </span>
              </div>
              {isOverLimit && (
                <p className="mt-2 text-xs text-label-sarkasme">
                  Kalimat melebihi batas karakter. Persingkat sedikit agar bisa dianalisis.
                </p>
              )}
            </CardContent>

            <CardFooter className="flex-col gap-3 sm:flex-row sm:justify-between">
              <Button
                type="button"
                variant="secondary"
                onClick={handleRandomExample}
                disabled={isLoading}
                className="w-full sm:w-auto"
              >
                <Shuffle size={18} />
                Coba Contoh Acak
              </Button>

              <Button
                type="submit"
                variant="primary"
                disabled={isEmpty || isOverLimit || isLoading}
                className="w-full sm:w-auto"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Menganalisis...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    Analisis Sekarang
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    );
  }
);
