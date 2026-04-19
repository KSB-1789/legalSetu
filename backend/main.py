"""
LegalSetu Backend — FastAPI server for contract risk analysis.
Run: python -m uvicorn main:app --reload --port 8000
"""

import logging
import os
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from analyzer import analyze_document, get_provider

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(name)s] %(levelname)s: %(message)s",
    datefmt="%H:%M:%S",
)
logger = logging.getLogger("legalsetu")

# ─── FastAPI App ───────────────────────────────────────────────────────────────

app = FastAPI(
    title="LegalSetu",
    description="Contract Risk Intelligence — Understand agreements, identify hidden risks, get recommendations",
    version="1.0.0",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── Request/Response Models ──────────────────────────────────────────────────

class AnalyzeRequest(BaseModel):
    text: str = Field(..., min_length=50, description="Legal document text to analyze")
    doc_type: Optional[str] = Field(
        None,
        description="Document type hint: rental, employment, loan, tos, other"
    )


class RiskIssue(BaseModel):
    clause: str
    issue: str
    severity: str
    impact: str


class RiskCategory(BaseModel):
    category: str
    issues: list[RiskIssue]


class AnalyzeResponse(BaseModel):
    summary: str
    risk_score: float
    risks: list[RiskCategory]
    suggestions: list[str]
    provider: str
    clauses: list[dict] = []  # inline paragraph-level clause annotations

    class Config:
        extra = "allow"  # pass-through any additional fields


class ClauseItem(BaseModel):
    id: str
    title: str
    original_text: str
    plain_english: str
    risk_level: str
    risk_score: int
    category: str
    unusual_flag: bool
    unusual_reason: str
    user_impact: str
    negotiation_tip: str


class ClauseAnalyzeResponse(BaseModel):
    clauses: list[ClauseItem]


# ─── Endpoints ─────────────────────────────────────────────────────────────────

@app.get("/")
async def root():
    provider = get_provider()
    return {
        "service": "LegalSetu",
        "version": "1.0.0",
        "status": "online",
        "provider": provider.name,
    }


@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze(request: AnalyzeRequest):
    try:
        logger.info(f"Analysis request: {len(request.text)} chars, type={request.doc_type}")

        provider = get_provider()
        try:
            result = await provider.analyze(request.text, request.doc_type)
            result["provider"] = provider.name
        except Exception as provider_err:
            # If Gemini fails at runtime, fall back to mock so demo still works
            logger.warning(f"Primary provider failed ({provider_err}), falling back to mock")
            from providers.mock import MockProvider
            mock = MockProvider()
            result = await mock.analyze(request.text, request.doc_type)
            result["provider"] = mock.name + " (fallback)"

        return result

    except ValueError as e:
        logger.error(f"Validation error: {e}")
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        logger.error(f"Analysis failed: {e}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@app.post("/analyze-clauses", response_model=ClauseAnalyzeResponse)
async def analyze_clauses(request: AnalyzeRequest):
    try:
        logger.info(f"Clause analysis request: {len(request.text)} chars, type={request.doc_type}")

        provider = get_provider()
        try:
            result = await provider.analyze_clauses(request.text, request.doc_type)
        except AttributeError:
            # Provider doesn't implement analyze_clauses — fall back to mock
            logger.warning(f"Provider {provider.name} lacks analyze_clauses, using mock")
            from providers.mock import MockProvider
            mock = MockProvider()
            result = await mock.analyze_clauses(request.text, request.doc_type)
        except Exception as provider_err:
            logger.warning(f"Clause provider failed ({provider_err}), falling back to mock")
            from providers.mock import MockProvider
            mock = MockProvider()
            result = await mock.analyze_clauses(request.text, request.doc_type)

        return result

    except ValueError as e:
        logger.error(f"Clause validation error: {e}")
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        logger.error(f"Clause analysis failed: {e}")
        raise HTTPException(status_code=500, detail=f"Clause analysis failed: {str(e)}")


# ─── Startup ───────────────────────────────────────────────────────────────────

@app.on_event("startup")
async def startup_event():
    provider = get_provider()
    logger.info("=" * 50)
    logger.info("  LegalSetu Backend Started")
    logger.info(f"  Engine: {provider.name}")
    logger.info("=" * 50)
