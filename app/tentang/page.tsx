import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MethodologyStepper } from "@/components/about/methodology-stepper";
import { ArchitectureDiagram } from "@/components/about/architecture-diagram";
import { TechStackBadges } from "@/components/about/tech-stack-badges";

// Placeholder distribusi dataset — ganti dengan angka asli hasil penelitian
// saat data train/val/test sudah tersedia.
const DATASET_SUMMARY = {
  totalSamples: "2.684",
  train: "1.878",
  val: "268",
  test: "538",
  sarkasmePercent: "25%",
  nonSarkasmePercent: "75%",
};

const LIMITATIONS = [
  "Performa model dapat menurun pada kalimat dengan ejaan tidak baku atau campuran bahasa daerah yang ekstrem.",
  "Sarkasme yang bergantung pada konteks percakapan panjang atau nada suara belum bisa ditangkap sepenuhnya.",
  "Dataset pelatihan saat ini berukuran terbatas sehingga generalisasi ke topik baru masih perlu diuji lebih lanjut.",
];

const NEXT_STEPS = [
  "Memperluas dataset dengan lebih banyak variasi topik, dialek, dan gaya penulisan.",
  "Menambahkan dukungan analisis multi-kalimat atau thread percakapan, bukan hanya satu kalimat.",
  "Mengeksplorasi model yang lebih ringan agar inferensi lebih cepat tanpa mengorbankan akurasi.",
];

export default function TentangPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1644088379091-d574269d422f?auto=format&fit=crop&w=2000&q=80"
              alt="Ilustrasi abstrak garis dan titik yang saling terhubung membentuk jaring data"
              fill
              priority
              className="object-cover opacity-[0.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
          </div>

          <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20">
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Tentang Proyek
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-balance leading-relaxed text-foreground/65">
              Mengenal lebih jauh latar belakang, metodologi, dan arsitektur di
              balik Sarkasmeter.
            </p>
          </div>
        </section>

        <div className="mx-auto flex max-w-4xl flex-col gap-12 px-4 py-14 sm:px-6">
          <section className="flex flex-col gap-4">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Latar Belakang
            </h2>
            <div className="flex flex-col gap-4 text-base leading-relaxed text-foreground/70 text-justify">
              <p>
                Sarkasme adalah salah satu bentuk ekspresi bahasa yang paling
                sulit dideteksi secara otomatis. Makna literalnya sering
                bertolak belakang dengan maksud sebenarnya, sehingga sistem
                analisis sentimen konvensional mudah salah membaca nada sebuah
                kalimat. Dalam bahasa Indonesia, tantangan ini makin kompleks
                karena percampuran gaya formal, slang, dan dialek daerah yang
                terjadi hampir di setiap percakapan daring.
              </p>
              <p>
                Sarkasmeter dibangun sebagai eksperimen untuk menjawab tantangan
                tersebut: menguji sejauh mana model bahasa berbasis transformer,
                seperti IndoBERT dan XLM-RoBERTa, dapat dilatih ulang untuk
                mengenali pola sarkasme khas bahasa Indonesia, dan menyajikannya
                lewat antarmuka yang sederhana untuk dicoba siapa saja.
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Metodologi
              </h2>
              <p className="mt-1 text-sm text-foreground/55">
                Lima tahap utama dari pengumpulan data hingga model siap
                dipakai.
              </p>
            </div>
            <Card>
              <CardContent className="py-8">
                <MethodologyStepper />
              </CardContent>
            </Card>
          </section>

          <section className="flex flex-col gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Dataset
              </h2>
              <p className="mt-1 text-sm text-foreground/55">
                Ringkasan pembagian data — nilai di bawah masih berupa
                placeholder.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Card>
                <CardContent className="py-6">
                  <p className="text-sm font-medium text-foreground/55">
                    Data Latih (Train)
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-foreground">
                    {DATASET_SUMMARY.train}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="py-6">
                  <p className="text-sm font-medium text-foreground/55">
                    Data Validasi (Val)
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-foreground">
                    {DATASET_SUMMARY.val}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="py-6">
                  <p className="text-sm font-medium text-foreground/55">
                    Data Uji (Test)
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-foreground">
                    {DATASET_SUMMARY.test}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardContent className="flex flex-col gap-3 py-6">
                <p className="text-sm font-medium text-foreground/55">
                  Distribusi Kelas (dari total {DATASET_SUMMARY.totalSamples}{" "}
                  sampel)
                </p>
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-foreground/8">
                  <div
                    className="h-full bg-label-sarkasme"
                    style={{ width: DATASET_SUMMARY.sarkasmePercent }}
                  />
                  <div
                    className="h-full bg-label-non"
                    style={{ width: DATASET_SUMMARY.nonSarkasmePercent }}
                  />
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-foreground/60">
                  <span className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-label-sarkasme" />
                    Sarkasme &mdash; {DATASET_SUMMARY.sarkasmePercent}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-label-non" />
                    Non-Sarkasme &mdash; {DATASET_SUMMARY.nonSarkasmePercent}
                  </span>
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="flex flex-col gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground">
                Arsitektur Sistem
              </h2>
              <p className="mt-1 text-sm text-foreground/55">
                Alur permintaan dari pengguna hingga hasil prediksi
                dikembalikan.
              </p>
            </div>
            <Card>
              <CardContent className="py-8">
                <ArchitectureDiagram />
              </CardContent>
            </Card>
          </section>

          <section className="flex flex-col gap-6">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Teknologi yang Digunakan
            </h2>
            <TechStackBadges />
          </section>

          <section className="flex flex-col gap-6 sm:flex-row sm:gap-8">
            <div className="flex-1">
              <h2 className="font-display text-xl font-bold text-foreground">
                Batasan Saat Ini
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {LIMITATIONS.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-foreground/65"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-label-sarkasme" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-1">
              <h2 className="font-display text-xl font-bold text-foreground">
                Pengembangan Selanjutnya
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {NEXT_STEPS.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-foreground/65"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-label-non" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section>
            <Card>
              <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <GraduationCap size={24} />
                </div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  Kelompok 12
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-foreground/60">
                  Informatika, Fakultas Matematika dan Ilmu Pengetahuan Alam
                  (FMIPA), Universitas Syiah Kuala.
                </p>
                <Badge variant="outline">Ujian Akhir Semester NLP</Badge>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
