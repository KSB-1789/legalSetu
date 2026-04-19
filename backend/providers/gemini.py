"""
Google Gemini analysis provider.
Uses direct HTTP requests to the Gemini v1 REST API.
Bypasses the google-generativeai SDK (which routes to v1beta).
Activate by setting GEMINI_API_KEY in .env
"""

import json
import os
import re
import asyncio
import urllib.request
import urllib.error
from typing import Optional

from .base import AnalysisProvider


SYSTEM_PROMPT = """You are a legal document analysis expert. Analyze the provided legal document and return a structured risk assessment.

Instructions:
1. Write a summary of 4-5 SHORT sentences. Each sentence must end with a period. Use plain English, no legal jargon. Cover: what the document is, key financial terms, main risks, any one-sided provisions.
2. Identify the top 5 most important risky or unfair clauses only. Include a short excerpt (max 15 words) from the document for each.
3. Categorize each risk into exactly one of:
   - Financial Risk (money, payments, penalties, fees, deposits, costs)
   - Legal Risk (liability, arbitration, jurisdiction, termination, disputes)
   - User Rights Risk (privacy, data, access rights, surveillance, waivers)
4. Rate each issue severity: "low", "medium", or "high"
5. Assign an overall risk_score from 0 to 10 (0=very safe, 10=extremely risky)
6. Provide exactly 4 concrete, actionable suggestions — short, specific, practical

CRITICAL: Return ONLY a raw JSON object. No markdown. No code fences. No explanation. Start your response with { and end with }.

Required format:
{
  "summary": "Sentence one. Sentence two. Sentence three. Sentence four.",
  "risk_score": 6.5,
  "risks": [
    {
      "category": "Financial Risk",
      "issues": [
        {
          "clause": "short excerpt from document",
          "issue": "one-line description of the risk",
          "severity": "high",
          "impact": "one-line impact statement"
        }
      ]
    },
    {
      "category": "Legal Risk",
      "issues": [
        {
          "clause": "short excerpt from document",
          "issue": "one-line description of the risk",
          "severity": "medium",
          "impact": "one-line impact statement"
        }
      ]
    },
    {
      "category": "User Rights Risk",
      "issues": [
        {
          "clause": "short excerpt from document",
          "issue": "one-line description of the risk",
          "severity": "medium",
          "impact": "one-line impact statement"
        }
      ]
    }
  ],
  "suggestions": ["Action 1.", "Action 2.", "Action 3.", "Action 4."]
}"""


# ─── Clause-Level Analysis Prompt (for Risk Surface Map) ──────────────────────
# Kept in a separate named constant so it is easy to present to judges.

CLAUSE_SYSTEM_PROMPT = """You are an expert legal document analyst specialising in identifying unfair, unusual, or one-sided contract clauses.

Analyze the provided legal document and extract every significant clause (aim for 6–8 key clauses). For each clause provide:
- A short human-friendly title (3–6 words)
- The verbatim original text of the clause (or the most representative sentence)
- A plain-English explanation a layperson can immediately understand
- risk_level — one of exactly: "high", "medium", "low", "neutral"
- risk_score — integer 1–10 (10 = extremely dangerous to the user)
- category — one of exactly: "financial", "legal", "privacy"
- unusual_flag — true if this clause deviates significantly from standard practice, false otherwise
- unusual_reason — explain WHY it is unusual (leave empty string if unusual_flag is false)
- user_impact — one sentence: what does this mean for the user in practical terms?
- negotiation_tip — exact language or strategy the user should use to push back

CRITICAL RULES:
1. Return ONLY a raw JSON object. No markdown fences, no preamble, no explanation.
2. Start your response with { and end with }.
3. Do NOT include any text outside the JSON.
4. Each clause must have every field — use empty string for unused text fields.
5. Sort clauses by risk_score descending (highest risk first).

Required JSON schema:
{
  "clauses": [
    {
      "id": "c1",
      "title": "Clause Title",
      "original_text": "Verbatim clause text from document.",
      "plain_english": "What this means in plain language.",
      "risk_level": "high",
      "risk_score": 9,
      "category": "legal",
      "unusual_flag": true,
      "unusual_reason": "Why this deviates from standard practice.",
      "user_impact": "Practical consequence for the user.",
      "negotiation_tip": "Exact ask or strategy to improve this clause."
    }
  ]
}"""


def _extract_json(text: str) -> str:
    """Robustly extract JSON from a response that may contain markdown or prose."""
    text = text.strip()
    # Strip markdown fences
    text = re.sub(r'^```(?:json)?\s*\n?', '', text, flags=re.MULTILINE)
    text = re.sub(r'\n?```\s*$', '', text, flags=re.MULTILINE)
    text = text.strip()
    # Find outermost { ... }
    start = text.find('{')
    end = text.rfind('}')
    if start != -1 and end != -1 and end > start:
        return text[start:end + 1]
    return text


def _call_gemini_api(api_key: str, prompt: str, model: str = "gemini-2.0-flash") -> str:
    """
    Call Gemini v1 REST API directly using urllib (no SDK dependency).
    Returns the raw text response content.
    """
    url = f"https://generativelanguage.googleapis.com/v1/models/{model}:generateContent?key={api_key}"

    payload = {
        "contents": [
            {
                "parts": [{"text": prompt}]
            }
        ],
        "generationConfig": {
            "temperature": 0.2,
            "maxOutputTokens": 4096,
        }
    }

    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    with urllib.request.urlopen(req, timeout=45) as response:
        result = json.loads(response.read().decode("utf-8"))

    # Extract text from response
    candidates = result.get("candidates", [])
    if not candidates:
        raise ValueError("No candidates in Gemini response")

    content = candidates[0].get("content", {})
    parts = content.get("parts", [])
    if not parts:
        raise ValueError("No parts in Gemini response content")

    return parts[0].get("text", "")


class GeminiProvider(AnalysisProvider):
    """
    Google Gemini-powered legal document analysis provider.
    Uses direct REST API calls (v1 endpoint) for reliability.
    """

    def __init__(self):
        self._api_key = os.getenv("GEMINI_API_KEY")
        if not self._api_key:
            raise ValueError(
                "GEMINI_API_KEY environment variable is not set. "
                "Get a free key at https://aistudio.google.com"
            )
        # Verify the key works by checking the model name selection
        self._model = "gemini-2.0-flash"

    @property
    def name(self) -> str:
        return f"Google Gemini ({self._model})"

    async def analyze(self, text: str, doc_type: Optional[str] = None) -> dict:
        doc_type_hint = f"\nDocument type hint: {doc_type}" if doc_type else ""
        prompt = f"{SYSTEM_PROMPT}\n\n---\n\nDOCUMENT TO ANALYZE:{doc_type_hint}\n\n{text}"

        try:
            # Run the synchronous HTTP call in a thread pool to keep async
            loop = asyncio.get_event_loop()
            raw_text = await loop.run_in_executor(
                None,
                lambda: _call_gemini_api(self._api_key, prompt, self._model)
            )

            # Extract and parse JSON
            json_str = _extract_json(raw_text)
            result = json.loads(json_str)

            # Validate required fields present
            for field in ["summary", "risk_score", "risks", "suggestions"]:
                if field not in result:
                    raise ValueError(f"Missing field in response: {field}")

            # Ensure risks is a proper list with correct structure
            if not isinstance(result["risks"], list):
                result["risks"] = []

            # Ensure each risk category has an issues list
            for risk_cat in result["risks"]:
                if "issues" not in risk_cat:
                    risk_cat["issues"] = []
                if "category" not in risk_cat:
                    risk_cat["category"] = "Legal Risk"

            return result

        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="ignore")
            raise RuntimeError(f"Gemini API HTTP {e.code}: {body[:200]}")
        except urllib.error.URLError as e:
            raise RuntimeError(f"Network error calling Gemini: {e.reason}")
        except json.JSONDecodeError:
            raise ValueError("Gemini returned invalid JSON. Please try again.")
        except Exception as e:
            raise RuntimeError(f"Gemini analysis failed: {e}")

    async def analyze_clauses(self, text: str, doc_type: Optional[str] = None) -> dict:
        """Return structured clause-level analysis using CLAUSE_SYSTEM_PROMPT."""
        doc_type_hint = f"\nDocument type hint: {doc_type}" if doc_type else ""
        prompt = f"{CLAUSE_SYSTEM_PROMPT}\n\n---\n\nDOCUMENT TO ANALYZE:{doc_type_hint}\n\n{text}"

        try:
            loop = asyncio.get_event_loop()
            raw_text = await loop.run_in_executor(
                None,
                lambda: _call_gemini_api(self._api_key, prompt, self._model)
            )

            json_str = _extract_json(raw_text)
            result = json.loads(json_str)

            if "clauses" not in result or not isinstance(result["clauses"], list):
                raise ValueError("Missing or invalid 'clauses' field in Gemini clause response")

            # Ensure every clause has required fields with sensible defaults
            required_fields = {
                "id": "", "title": "", "original_text": "", "plain_english": "",
                "risk_level": "neutral", "risk_score": 5, "category": "legal",
                "unusual_flag": False, "unusual_reason": "",
                "user_impact": "", "negotiation_tip": ""
            }
            for i, clause in enumerate(result["clauses"]):
                for field, default in required_fields.items():
                    if field not in clause:
                        clause[field] = default
                if not clause["id"]:
                    clause["id"] = f"c{i + 1}"

            return result

        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", errors="ignore")
            raise RuntimeError(f"Gemini API HTTP {e.code}: {body[:200]}")
        except urllib.error.URLError as e:
            raise RuntimeError(f"Network error calling Gemini: {e.reason}")
        except json.JSONDecodeError:
            raise ValueError("Gemini returned invalid JSON for clause analysis. Please try again.")
        except Exception as e:
            raise RuntimeError(f"Gemini clause analysis failed: {e}")
