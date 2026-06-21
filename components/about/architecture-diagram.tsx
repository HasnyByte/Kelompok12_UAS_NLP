import {
  User,
  AppWindow,
  Server,
  BrainCircuit,
  FileCheck2,
  ArrowRight,
} from "lucide-react";

const NODES = [
  { icon: User, label: "Pengguna" },
  { icon: AppWindow, label: "Next.js" },
  { icon: Server, label: "FastAPI" },
  { icon: BrainCircuit, label: "IndoBERT / XLM-RoBERTa" },
  { icon: FileCheck2, label: "Hasil" },
];

export function ArchitectureDiagram() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      {NODES.map((node, index) => {
        const Icon = node.icon;
        const isLast = index === NODES.length - 1;

        return (
          <div key={node.label} className="flex items-center gap-2">
            <div className="flex w-[120px] min-w-[120px] flex-col items-center justify-center gap-2 rounded-3xl border border-border bg-background px-3 py-3 text-center shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Icon size={14} />
              </div>
              <span className="text-sm font-medium text-foreground/80">
                {node.label}
              </span>
            </div>

            {!isLast && (
              <ArrowRight
                size={16}
                className="text-foreground/30"
                aria-hidden="true"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
