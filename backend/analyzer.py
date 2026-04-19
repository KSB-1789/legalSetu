"""
Analyzer module — provider registry and selection logic.
Automatically selects the best available provider based on environment config.
"""

import os
import logging
from typing import Optional

from providers.base import AnalysisProvider
from providers.mock import MockProvider

logger = logging.getLogger("helix")


def get_provider() -> AnalysisProvider:
    """
    Select and return the best available analysis provider.
    
    Priority:
    1. Gemini (if GEMINI_API_KEY is set)
    2. Mock (always available, used for demos)
    
    To add a new provider:
    1. Create providers/your_provider.py implementing AnalysisProvider
    2. Add a condition here to check for its config
    """
    
    # Try Gemini first
    gemini_key = os.getenv("GEMINI_API_KEY")
    if gemini_key:
        try:
            from providers.gemini import GeminiProvider
            provider = GeminiProvider()
            logger.info(f"✓ Using provider: {provider.name}")
            return provider
        except Exception as e:
            logger.warning(f"Gemini provider failed to initialize: {e}")
            logger.info("Falling back to Mock provider...")

    # Fallback to mock
    provider = MockProvider()
    logger.info(f"✓ Using provider: {provider.name}")
    return provider


async def analyze_document(text: str, doc_type: Optional[str] = None) -> dict:
    """
    Analyze a legal document using the best available provider.
    
    Args:
        text: Full text of the legal document
        doc_type: Optional document type hint
    
    Returns:
        Structured analysis result dict
    """
    provider = get_provider()
    logger.info(f"Analyzing document ({len(text)} chars) with {provider.name}...")
    
    result = await provider.analyze(text, doc_type)
    
    logger.info(f"Analysis complete. Risk score: {result.get('risk_score', 'N/A')}")
    return result
