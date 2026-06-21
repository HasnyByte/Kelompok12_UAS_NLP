import {
  Database,
  SlidersHorizontal,
  BrainCircuit,
  LineChart,
  Rocket,
} from "lucide-react";

const STEPS = [
  {
    icon: Database,
    title: "Dataset",
    description:
      "Mengumpulkan kalimat berbahasa Indonesia berlabel sarkasme dan non-sarkasme.",
  },
  {
    icon: SlidersHorizontal,
    title: "Preprocessing & Normalisasi Slang",
    description:
      "Membersihkan teks dan menormalkan kata gaul atau singkatan tidak baku.",
  },
  {
    icon: BrainCircuit,
    title: "Fine-tuning IndoBERT & XLM-RoBERTa",
    description:
      "Melatih ulang kedua model bahasa pada dataset sarkasme yang sudah disiapkan.",
  },
  {
    icon: LineChart,
    title: "Evaluasi & Threshold Tuning",
    description:
      "Mengukur performa model dan menentukan ambang batas klasifikasi terbaik.",
  },
  {
    icon: Rocket,
    title: "Deployment",
    description:
      "Menyajikan model melalui API agar bisa diakses dari antarmuka web.",
  },
];

export function MethodologyStepper() {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:gap-4">
      {STEPS.map((step, index) => {
        const Icon = step.icon;
        const isLast = index === STEPS.length - 1;

        return (
          <div
            key={step.title}
            className="flex flex-1 items-start gap-3 sm:flex-col sm:items-stretch sm:gap-0"
          >
            <div className="flex flex-col items-center sm:flex-row sm:items-center sm:gap-2">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary">
                <Icon size={20} />
              </div>
              {!isLast && (
                <div
                  className="mt-2 w-px flex-1 bg-border sm:mt-0 sm:h-px sm:w-full"
                  aria-hidden="true"
                />
              )}
            </div>

            <div className="sm:mt-4">
              <h3 className="font-display text-sm font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-foreground/55">
                {step.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
