# Sarkasmeter

Aplikasi web untuk mendeteksi sarkasme pada teks berbahasa Indonesia. Sarkasmeter dibangun dengan:

- Next.js 16 (App Router, Turbopack)
- React 19
- TypeScript
- FastAPI + PyTorch backend

---

## Ringkasan Model

Aplikasi ini mendukung dua model klasifikasi sarkasme:

- `IndoBERT`
- `XLM-RoBERTa`

Model terbaik yang dipilih saat ini adalah `IndoBERT`.

### Metadata Model

File `metadata.json` menyimpan struktur konfigurasi dan metrik setiap model.

```json
{
  "best_model": "IndoBERT",
  "models": {
    "indobert": {
      "base_model": "indobenchmark/indobert-base-p1",
      "threshold": 0.42,
      "metrics": {
        "model": "IndoBERT",
        "accuracy": 0.8731,
        "f1_macro": 0.8274,
        "precision_macro": 0.8346,
        "recall_macro": 0.8209
      },
      "label_map": {
        "0": "Non-Sarkasme",
        "1": "Sarkasme"
      }
    },
    "xlmr": {
      "base_model": "xlm-roberta-base",
      "threshold": 0.6,
      "metrics": {
        "model": "XLM-RoBERTa",
        "accuracy": 0.8309,
        "f1_macro": 0.7767,
        "precision_macro": 0.7735,
        "recall_macro": 0.7801
      },
      "label_map": {
        "0": "Non-Sarkasme",
        "1": "Sarkasme"
      }
    }
  }
}
```

### Metrik Model

- **IndoBERT**
  - Akurasi: `0.8731`
  - F1-macro: `0.8274`
  - Precision-macro: `0.8346`
  - Recall-macro: `0.8209`

- **XLM-RoBERTa**
  - Akurasi: `0.8309`
  - F1-macro: `0.7767`
  - Precision-macro: `0.7735`
  - Recall-macro: `0.7801`

---

## Struktur Proyek

```
app/
  layout.tsx
  page.tsx
  tentang/page.tsx
backend/
  main.py
  requirements.txt
  venv/  # folder virtual environment lokal, diabaikan oleh .gitignore
components/
  about/
  ui/
  footer.tsx
  hero.tsx
  history-examples-tabs.tsx
  model-comparison-chart.tsx
  model-metrics-grid.tsx
  navbar.tsx
  prediction-result.tsx
  tweet-input-form.tsx
lib/
  api.ts
  example-sentences.ts
  mock-data.ts
  utils.ts
dataset/
  ...dataset pendukung dan sumber data proyek...
models/
  config.json
  model.safetensors
  special_tokens_map.json
  tokenizer_config.json
  tokenizer.json
  vocab.txt
public/
trainingmodels/
  ...notebook dan skrip pelatihan model...
metadata.json
package.json
README.md
```

---

## Menjalankan Proyek

### 1. Jalankan frontend Next.js

```bash
npm install
npm run dev
```

Buka aplikasi di: `http://localhost:3000`

### 2. Jalankan backend FastAPI

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend akan tersedia di: `http://localhost:8000`

### 3. Konfigurasi basis API untuk frontend

Jika menggunakan environment, buat file `.env.local` di root proyek dan tambahkan:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

Frontend akan otomatis menggunakan backend asli jika endpoint tersedia. Jika tidak, aplikasi tetap bekerja dengan data mock.

---

## API Backend

Frontend mengonsumsi dua endpoint utama:

- `POST /api/predict`
  - Request: `{ "text": string }`
  - Response: `{ "label": string, "confidence": number, "model_used": string, "threshold": number }`

- `GET /api/metrics`
  - Response: metadata model yang berisi `best_model`, `models.indobert`, dan `models.xlmr`

---

## Catatan Penting

- Metadata model (`metadata.json`) berisi nilai threshold dan label map untuk setiap model.
- Model `IndoBERT` dipilih sebagai `best_model` secara default.
- Struktur model disimpan di folder `models/` dan digunakan oleh backend FastAPI.

---

## Tentang

Aplikasi ini dibuat untuk kebutuhan `Ujian Akhir Semester NLP` di Universitas Syiah Kuala.
