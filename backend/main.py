from __future__ import annotations

import os
import json
from pathlib import Path
from typing import Any

# Disable tokenizers parallelism and limit BLAS/OpenMP threads to avoid mutex lock blocking
os.environ.setdefault("TOKENIZERS_PARALLELISM", "false")
os.environ.setdefault("OMP_NUM_THREADS", "1")
os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")
os.environ.setdefault("MKL_NUM_THREADS", "1")
os.environ.setdefault("NUMEXPR_NUM_THREADS", "1")

import torch
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from torch.nn.functional import softmax
from transformers import AutoModelForSequenceClassification, AutoTokenizer

ROOT_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = ROOT_DIR / "models"
METADATA_PATH = ROOT_DIR / "metadata.json"
CONFIG_PATH = MODEL_DIR / "config.json"

app = FastAPI(title="Sarkasmeter Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictRequest(BaseModel):
    text: str = Field(..., min_length=1)


class PredictResponse(BaseModel):
    label: str
    confidence: float
    model_used: str
    threshold: float


def load_json(path: Path) -> dict[str, Any]:
    if not path.exists():
        raise FileNotFoundError(f"File tidak ditemukan: {path}")
    return json.loads(path.read_text(encoding="utf-8"))


def normalize_display_name(raw: str) -> str:
    normalized = raw.lower()
    if "indobert" in normalized or "indo" in normalized:
        return "IndoBERT"
    if "xlm" in normalized or "xlmr" in normalized:
        return "XLM-RoBERTa"
    if "roberta" in normalized:
        return "RoBERTa"
    if "bert" in normalized:
        return "BERT"
    return raw


def get_model_used_name(config_data: dict[str, Any], metadata: dict[str, Any]) -> str:
    raw_name = config_data.get("_name_or_path") or config_data.get("model_type") or "unknown"
    display_name = normalize_display_name(str(raw_name))

    if display_name == "BERT" and metadata.get("best_model"):
        return str(metadata["best_model"])

    return display_name


def resolve_model_slug(display_name: str) -> str:
    lower = display_name.lower()
    if "xlm" in lower or "xlmr" in lower:
        return "xlmr"
    return "indobert"


def get_threshold_from_metadata(metadata: dict[str, Any], display_name: str) -> float:
    slug = resolve_model_slug(display_name)
    return float(metadata.get("models", {}).get(slug, {}).get("threshold", 0.5))


def get_label_map_from_metadata(metadata: dict[str, Any], display_name: str) -> dict[str, str]:
    slug = resolve_model_slug(display_name)
    return metadata.get("models", {}).get(slug, {}).get("label_map", {"0": "Non-Sarkasme", "1": "Sarkasme"})


@app.on_event("startup")
async def startup_event() -> None:
    if not MODEL_DIR.exists():
        raise RuntimeError(f"Folder model tidak ditemukan: {MODEL_DIR}")

    global tokenizer, model, metadata, model_used_name, label_map, model_threshold

    metadata = load_json(METADATA_PATH)
    config_data = load_json(CONFIG_PATH)
    model_used_name = get_model_used_name(config_data, metadata)
    label_map = get_label_map_from_metadata(metadata, model_used_name)
    model_threshold = get_threshold_from_metadata(metadata, model_used_name)

    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    tokenizer = AutoTokenizer.from_pretrained(str(MODEL_DIR))
    model = AutoModelForSequenceClassification.from_pretrained(str(MODEL_DIR))
    model.to(device)
    model.eval()


@app.post("/api/predict", response_model=PredictResponse)
async def predict(request: PredictRequest) -> PredictResponse:
    try:
        inputs = tokenizer(
            request.text,
            return_tensors="pt",
            truncation=True,
            padding=True,
        )
        device = next(model.parameters()).device
        inputs = {k: v.to(device) for k, v in inputs.items()}
        with torch.no_grad():
            outputs = model(**inputs)

        logits = outputs.logits
        probabilities = softmax(logits, dim=-1)[0].cpu().tolist()
        predicted_index = int(torch.argmax(logits, dim=-1).item())

        label = label_map.get(str(predicted_index))
        if label is None:
            label = "Sarkasme" if predicted_index != 0 else "Non-Sarkasme"

        confidence = float(max(probabilities))
        return PredictResponse(
            label=label,
            confidence=round(confidence, 3),
            model_used=model_used_name,
            threshold=model_threshold,
        )
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@app.get("/api/metrics")
async def metrics() -> dict[str, Any]:
    return metadata
