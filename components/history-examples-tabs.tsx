"use client";

import { History, Lightbulb, Trash2, MessageCircleWarning, MessageCircleCheck, Inbox } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { exampleSentences } from "@/lib/example-sentences";
import type { HistoryItem } from "@/types/model";

interface HistoryExamplesTabsProps {
  history: HistoryItem[];
  onClearHistory: () => void;
  onExampleClick: (text: string) => void;
}

function formatTime(timestamp: number) {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

export function HistoryExamplesTabs({
  history,
  onClearHistory,
  onExampleClick,
}: HistoryExamplesTabsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Riwayat &amp; Contoh Kalimat</CardTitle>
        <CardDescription>
          Lihat hasil analisis sebelumnya atau coba kalimat contoh yang sudah disiapkan.
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-6">
        <Tabs defaultValue="riwayat">
          <TabsList>
            <TabsTrigger value="riwayat">
              <History size={16} />
              Riwayat Prediksi
            </TabsTrigger>
            <TabsTrigger value="contoh">
              <Lightbulb size={16} />
              Contoh Kalimat
            </TabsTrigger>
          </TabsList>

          <TabsContent value="riwayat">
            {history.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-10 text-center">
                <Inbox size={28} className="text-foreground/30" />
                <p className="text-sm text-foreground/50">
                  Belum ada riwayat. Hasil analisis akan muncul di sini.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-2">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-border p-3 transition-colors duration-200 hover:bg-foreground/3"
                    >
                      <div className="flex min-w-0 flex-col gap-1">
                        <p className="truncate text-sm text-foreground/85">{item.text}</p>
                        <span className="text-xs text-foreground/45">
                          {item.model_used} &middot; {formatTime(item.timestamp)}
                        </span>
                      </div>
                      {item.label === "Sarkasme" ? (
                        <Badge variant="sarkasme" className="shrink-0">
                          <MessageCircleWarning size={14} />
                          Sarkasme
                        </Badge>
                      ) : (
                        <Badge variant="non" className="shrink-0">
                          <MessageCircleCheck size={14} />
                          Non-Sarkasme
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={onClearHistory}
                  className="self-start text-foreground/55 hover:text-label-sarkasme"
                >
                  <Trash2 size={16} />
                  Bersihkan Riwayat
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="contoh">
            <div className="flex flex-wrap gap-2">
              {exampleSentences.map((example) => (
                <button
                  key={example.id}
                  type="button"
                  onClick={() => onExampleClick(example.text)}
                  className="rounded-full border border-border bg-background px-4 py-2 text-left text-sm text-foreground/75 transition-all duration-200 hover:border-primary/40 hover:bg-primary/5 hover:text-foreground active:scale-[0.98]"
                >
                  {example.text}
                </button>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
