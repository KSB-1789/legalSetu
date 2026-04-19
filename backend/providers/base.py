"""
Base class for document analysis providers.
All providers (Mock, Gemini, local models, fine-tuned models) must implement this interface.
"""

from abc import ABC, abstractmethod
from typing import Optional


class AnalysisProvider(ABC):
    """
    Abstract base class for legal document analysis providers.
    
    To add a new provider:
    1. Create a new file in providers/
    2. Subclass AnalysisProvider
    3. Implement analyze() and name property
    4. Register it in analyzer.py
    """

    @abstractmethod
    async def analyze(self, text: str, doc_type: Optional[str] = None) -> dict:
        """
        Analyze a legal document and return structured results.
        
        Args:
            text: The full text of the legal document
            doc_type: Optional hint about document type (rental, employment, loan, tos)
        
        Returns:
            dict with keys: summary, risk_score, risks, suggestions
        """
        pass

    @property
    @abstractmethod
    def name(self) -> str:
        """Human-readable provider name for logging and display."""
        pass
