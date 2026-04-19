"""
Mock analysis provider — returns realistic, concise analysis data.
Designed for demos: short summaries, scannable risks, actionable suggestions.
"""

import asyncio
import random
from typing import Optional

from .base import AnalysisProvider


# ─── Rental Clause-Level Analysis (for Risk Surface Map) ───────────────────────

RENTAL_CLAUSES = {
    "clauses": [
        {
            "id": "c1",
            "title": "Non-Refundable Security Deposit",
            "original_text": "Security deposit of ₹75,000 (three months rent) shall be non-refundable and will be adjusted against any damages as determined solely by the Landlord.",
            "plain_english": "Your ₹75,000 deposit is gone the moment you pay it — the landlord decides unilaterally how much of it to keep.",
            "risk_level": "high",
            "risk_score": 9,
            "category": "financial",
            "unusual_flag": True,
            "unusual_reason": "Standard leases require fully refundable deposits with itemised deductions within 30 days of vacating.",
            "user_impact": "You may lose ₹75,000 with zero recourse — no court, no appeal.",
            "negotiation_tip": "Insist the deposit is fully refundable. Add a clause: 'Deductions must be itemised in writing within 30 days with supporting invoices.'"
        },
        {
            "id": "c2",
            "title": "Excessive Late Payment Penalty",
            "original_text": "Tenant shall pay a penalty of 18% per annum compounded monthly on any late payments beyond the 5th of each month.",
            "plain_english": "Missing rent by even one day triggers an 18% annual compounding interest charge — far above any legal limit.",
            "risk_level": "high",
            "risk_score": 8,
            "category": "financial",
            "unusual_flag": True,
            "unusual_reason": "Consumer protection norms cap late fees at 1–2% per month simple interest. 18% compounded is predatory.",
            "user_impact": "A two-month delay could add ₹4,500 or more in interest alone on top of rent owed.",
            "negotiation_tip": "Negotiate to a flat ₹500 late fee or 1% simple interest per month, capped at two months."
        },
        {
            "id": "c3",
            "title": "Unrestricted Landlord Entry",
            "original_text": "The Landlord or their authorized representatives may enter the premises at any time without prior notice for inspection, maintenance, or any other purpose deemed necessary by the Landlord.",
            "plain_english": "The landlord can walk into your home at any hour, any day, without warning — for any reason they choose.",
            "risk_level": "high",
            "risk_score": 8,
            "category": "privacy",
            "unusual_flag": True,
            "unusual_reason": "Most jurisdictions legally require 24–48 hours written notice before entry except in genuine emergencies.",
            "user_impact": "Your privacy and security are completely unprotected. This can also be used as harassment.",
            "negotiation_tip": "Add: 'Landlord must give at least 24 hours written notice before entry, except in life-threatening emergencies.'"
        },
        {
            "id": "c4",
            "title": "Landlord-Appointed Arbitration",
            "original_text": "Any disputes arising from this Agreement shall be resolved exclusively through arbitration appointed by the Landlord, and the Tenant waives all rights to civil court proceedings. The cost of arbitration shall be borne entirely by the Tenant.",
            "plain_english": "If you have a dispute, the landlord picks the judge AND you pay all legal costs. You cannot go to court.",
            "risk_level": "high",
            "risk_score": 9,
            "category": "legal",
            "unusual_flag": True,
            "unusual_reason": "Arbitrator must be mutually agreed and costs shared. Waiving civil court rights is unconscionable under Indian contract law.",
            "user_impact": "You effectively have no path to fair legal redress. Landlord wins every dispute by default.",
            "negotiation_tip": "Replace with: 'Disputes resolved via mutually agreed mediator first; either party may approach civil courts if unresolved.'"
        },
        {
            "id": "c5",
            "title": "Asymmetric Termination Notice",
            "original_text": "The Landlord reserves the right to terminate this lease with 15 days notice for any reason. The Tenant must provide 90 days notice for early termination and forfeit one month's rent as penalty.",
            "plain_english": "Landlord needs just 2 weeks to kick you out; you need 3 months notice plus a ₹25,000 penalty to leave.",
            "risk_level": "medium",
            "risk_score": 7,
            "category": "legal",
            "unusual_flag": True,
            "unusual_reason": "Most agreements require equal notice periods (typically 30–60 days) for both parties with no penalty for tenant.",
            "user_impact": "You have 6× less protection than the landlord and face a cash penalty for exercising your own right to leave.",
            "negotiation_tip": "Equalise to 30 days for both parties. Remove the forfeiture clause entirely or cap it at ₹5,000."
        },
        {
            "id": "c6",
            "title": "Automatic Rent Escalation Without Notice",
            "original_text": "Rent shall be automatically increased by 10% at the start of each renewal term without prior notice.",
            "plain_english": "Your rent goes up 10% every year automatically — you don't get a warning and can't opt out.",
            "risk_level": "medium",
            "risk_score": 6,
            "category": "financial",
            "unusual_flag": False,
            "unusual_reason": "",
            "user_impact": "Over a 3-year stay, rent rises from ₹25,000 → ₹27,500 → ₹30,250 — an extra ₹87,000 paid with no renegotiation.",
            "negotiation_tip": "Cap escalation at 5% or CPI (whichever is lower), and require 60-day notice before renewal at the new rate."
        },
        {
            "id": "c7",
            "title": "Broad Personal Data Sharing",
            "original_text": "Tenant agrees that Landlord may share personal information including Aadhaar number, PAN, and employment details with third parties for verification purposes.",
            "plain_english": "The landlord can hand your most sensitive ID documents to anyone, for any 'verification' reason.",
            "risk_level": "medium",
            "risk_score": 6,
            "category": "privacy",
            "unusual_flag": True,
            "unusual_reason": "Under DPDP Act 2023, sharing Aadhaar/PAN with unnamed third parties without explicit purpose limitation is a breach.",
            "user_impact": "Your national ID and financial details could be sold or misused. Identity theft risk is real.",
            "negotiation_tip": "Limit to: 'Shared only with government bodies or banks for this lease verification, with your prior written consent.'"
        },
        {
            "id": "c8",
            "title": "Blanket Liability Waiver",
            "original_text": "The Landlord shall not be liable for any loss, damage, or injury occurring on the property, regardless of cause.",
            "plain_english": "If the building's wiring catches fire and destroys your belongings, the landlord owes you nothing.",
            "risk_level": "low",
            "risk_score": 4,
            "category": "legal",
            "unusual_flag": False,
            "unusual_reason": "",
            "user_impact": "Common in leases but worth noting — get renter's insurance and document existing property damage on day one.",
            "negotiation_tip": "Add an exception: 'Landlord remains liable for losses caused by structural defects, wilful neglect, or failure to maintain essential services.'"
        }
    ]
}


# ─── Rental Agreement Analysis ─────────────────────────────────────────────────

RENTAL_ANALYSIS = {
    "summary": (
        "12-month residential lease at ₹25,000/month with a ₹75,000 security deposit. "
        "Deposit is non-refundable — assessed solely by the landlord with no independent review. "
        "Late payment penalty of 18% compounded annually far exceeds the legal standard. "
        "Landlord can enter without notice and terminate with just 15 days — tenant requires 90. "
        "Dispute resolution is landlord-appointed; civil court rights are waived."
    ),
    "risk_score": 7.2,
    "risks": [
        {
            "category": "Financial Risk",
            "issues": [
                {
                    "clause": "Tenant shall pay a penalty of 18% per annum compounded monthly on any late payments beyond the 5th of each month.",
                    "issue": "Excessive late payment penalty at 18% compounded",
                    "severity": "high",
                    "impact": "Could result in 50–80% additional costs annually. Standard rate is 1–2% per month."
                },
                {
                    "clause": "Security deposit of ₹75,000 shall be non-refundable and adjusted against damages determined solely by the Landlord.",
                    "issue": "Non-refundable deposit with one-sided damage assessment",
                    "severity": "high",
                    "impact": "You could lose ₹75,000 with no recourse. Most laws require refundable deposits."
                }
            ]
        },
        {
            "category": "Legal Risk",
            "issues": [
                {
                    "clause": "Disputes shall be resolved through arbitration appointed by the Landlord. Tenant waives all rights to civil court.",
                    "issue": "Mandatory landlord-appointed arbitration",
                    "severity": "high",
                    "impact": "Eliminates your right to fair legal recourse through courts."
                },
                {
                    "clause": "Landlord may terminate with 15 days notice. Tenant must provide 90 days notice and forfeit one month's rent.",
                    "issue": "Asymmetric termination terms",
                    "severity": "medium",
                    "impact": "Landlord has 6x shorter notice period and no penalty for early termination."
                }
            ]
        },
        {
            "category": "User Rights Risk",
            "issues": [
                {
                    "clause": "Landlord or authorized representatives may enter the premises at any time without prior notice.",
                    "issue": "Unrestricted property access without notice",
                    "severity": "high",
                    "impact": "Violates right to privacy. Most laws require 24–48 hours advance notice."
                },
                {
                    "clause": "Tenant agrees Landlord may share personal information including Aadhaar and PAN with third parties.",
                    "issue": "Broad personal data sharing without limitation",
                    "severity": "medium",
                    "impact": "Sensitive ID documents could be shared without your consent or knowledge."
                }
            ]
        }
    ],
    "suggestions": [
        "Negotiate late payment penalty to 1–2% monthly simple interest instead of 18% compounded.",
        "Make the security deposit fully refundable with documented deductions and a 30-day return timeline.",
        "Require 24-hour written notice before any landlord entry, except genuine emergencies.",
        "Replace landlord-appointed arbitration with mutually agreed dispute resolution or local civil courts."
    ],
    "clauses": [
        {
            "id": "c1",
            "paragraph_index": 6,
            "title": "Non-Refundable Security Deposit",
            "plain_english": "Your ₹75,000 deposit is gone the moment you pay it — the landlord alone decides what to deduct.",
            "risk_level": "high",
            "unusual": True,
            "unusual_reason": "Standard leases require fully refundable deposits with itemised deductions within 30 days."
        },
        {
            "id": "c2",
            "paragraph_index": 7,
            "title": "Excessive Late Payment Penalty",
            "plain_english": "Missing rent by one day triggers 18% annual compounding interest — far above any legal cap.",
            "risk_level": "high",
            "unusual": True,
            "unusual_reason": "Consumer protection norms cap late fees at 1–2% per month simple interest."
        },
        {
            "id": "c3",
            "paragraph_index": 9,
            "title": "Unrestricted Landlord Entry",
            "plain_english": "The landlord can walk into your home at any time, without notice, for any reason.",
            "risk_level": "high",
            "unusual": True,
            "unusual_reason": "Most jurisdictions require 24–48 hours written notice before entry except emergencies."
        },
        {
            "id": "c4",
            "paragraph_index": 12,
            "title": "Landlord-Appointed Arbitration",
            "plain_english": "The landlord picks the arbitrator and you pay all costs. You cannot go to civil court.",
            "risk_level": "high",
            "unusual": True,
            "unusual_reason": "Waiving civil court rights is unconscionable under Indian contract law."
        },
        {
            "id": "c5",
            "paragraph_index": 11,
            "title": "Asymmetric Termination Notice",
            "plain_english": "Landlord exits with 15 days notice; you need 90 days plus a ₹25,000 penalty.",
            "risk_level": "medium",
            "unusual": True,
            "unusual_reason": "Most agreements require equal notice periods for both parties."
        },
        {
            "id": "c6",
            "paragraph_index": 5,
            "title": "Automatic Rent Escalation",
            "plain_english": "Rent increases by 10% each year automatically — no warning, no option to refuse.",
            "risk_level": "medium",
            "unusual": False,
            "unusual_reason": ""
        },
        {
            "id": "c7",
            "paragraph_index": 13,
            "title": "Broad Personal Data Sharing",
            "plain_english": "The landlord can share your Aadhaar and PAN with unnamed third parties for any 'verification'.",
            "risk_level": "medium",
            "unusual": True,
            "unusual_reason": "Under DPDP Act 2023 this requires explicit purpose limitation and prior consent."
        },
        {
            "id": "c8",
            "paragraph_index": 14,
            "title": "Blanket Liability Waiver",
            "plain_english": "If landlord negligence damages your property, you cannot claim compensation.",
            "risk_level": "low",
            "unusual": False,
            "unusual_reason": ""
        }
    ]
}


# ─── Generic Document Analysis ─────────────────────────────────────────────────

GENERIC_ANALYSIS = {
    "summary": (
        "This agreement contains standard provisions alongside several clauses that "
        "warrant attention. Key concerns include one-sided liability limitations, "
        "unilateral fee changes, and broad data usage rights that may limit your "
        "ability to seek recourse or control your information."
    ),
    "risk_score": 5.8,
    "risks": [
        {
            "category": "Financial Risk",
            "issues": [
                {
                    "clause": "All fees and charges are subject to change at the sole discretion of the Company without prior notice.",
                    "issue": "Unilateral fee changes without notice",
                    "severity": "high",
                    "impact": "Your financial obligations could increase unpredictably without consent."
                }
            ]
        },
        {
            "category": "Legal Risk",
            "issues": [
                {
                    "clause": "Any disputes shall be resolved through binding arbitration under rules selected by the Company.",
                    "issue": "Mandatory binding arbitration clause",
                    "severity": "medium",
                    "impact": "Waives your right to pursue resolution through traditional court proceedings."
                }
            ]
        },
        {
            "category": "User Rights Risk",
            "issues": [
                {
                    "clause": "You grant a perpetual, irrevocable license to use, modify, and distribute any content or data provided.",
                    "issue": "Perpetual data and content rights transfer",
                    "severity": "high",
                    "impact": "You permanently lose control over your content and personal data."
                },
                {
                    "clause": "The Company reserves the right to modify terms at any time. Continued use constitutes acceptance.",
                    "issue": "Unilateral contract modification",
                    "severity": "medium",
                    "impact": "Terms can change without explicit consent, affecting your rights retroactively."
                }
            ]
        }
    ],
    "suggestions": [
        "Request advance written notice before any fee changes, with right to terminate if unacceptable.",
        "Push for mediation before arbitration, with a mutually agreed arbitrator.",
        "Limit data licensing to the specific purpose of the agreement, not a blanket perpetual license.",
        "Require explicit written consent for any material changes to terms."
    ]
}


# ─── Employment Agreement Analysis ─────────────────────────────────────────────

EMPLOYMENT_ANALYSIS = {
    "summary": (
        "A full-time employment agreement with standard compensation and benefits. "
        "Key concerns include an overly broad 24-month non-compete without compensation, "
        "aggressive intellectual property claims extending beyond work hours, and "
        "surveillance provisions that cover personal devices."
    ),
    "risk_score": 6.5,
    "risks": [
        {
            "category": "Financial Risk",
            "issues": [
                {
                    "clause": "Employee agrees to a 24-month non-compete within 500km upon termination, without compensation.",
                    "issue": "24-month non-compete with no compensation",
                    "severity": "high",
                    "impact": "Could prevent you from working in your field for 2 years without financial support."
                }
            ]
        },
        {
            "category": "Legal Risk",
            "issues": [
                {
                    "clause": "All inventions and creative works conceived during employment, including outside work hours, belong to the Company.",
                    "issue": "IP assignment extends beyond work duties and hours",
                    "severity": "high",
                    "impact": "Personal side projects and inventions would belong to your employer."
                }
            ]
        },
        {
            "category": "User Rights Risk",
            "issues": [
                {
                    "clause": "Employee consents to monitoring of all company-provided and personal devices used for work.",
                    "issue": "Surveillance extends to personal devices",
                    "severity": "medium",
                    "impact": "Activity on personal devices could be monitored if ever used for any work task."
                }
            ]
        }
    ],
    "suggestions": [
        "Negotiate the non-compete down to 6 months with geographic limits matching your actual role.",
        "Limit IP assignment to work directly related to job duties during work hours only.",
        "Clarify that personal device monitoring requires separate, revocable consent.",
        "Request equal notice periods for termination by either party."
    ]
}


class MockProvider(AnalysisProvider):
    """
    Mock analysis provider for development and demos.
    Returns concise, realistic data with a simulated processing delay.
    """

    @property
    def name(self) -> str:
        return "LegalSetu Analysis Engine"

    async def analyze(self, text: str, doc_type: Optional[str] = None) -> dict:
        # Simulate processing (1.5–2.5 seconds)
        delay = random.uniform(1.5, 2.5)
        await asyncio.sleep(delay)

        text_lower = text.lower()

        if doc_type == "employment" or "employee" in text_lower:
            return EMPLOYMENT_ANALYSIS
        elif doc_type == "rental" or any(
            kw in text_lower for kw in ["lease", "tenant", "landlord", "rent ", "premises"]
        ):
            return RENTAL_ANALYSIS
        else:
            analysis = GENERIC_ANALYSIS.copy()
            analysis["risk_score"] = round(random.uniform(4.5, 7.5), 1)
            return analysis

    async def analyze_clauses(self, text: str, doc_type: Optional[str] = None) -> dict:
        """Return structured, clause-level risk analysis for the Risk Surface Map."""
        # Slight delay to simulate processing
        await asyncio.sleep(random.uniform(0.8, 1.4))

        text_lower = text.lower()
        # Currently we only have rich clause data for rental agreements:
        if doc_type == "rental" or any(
            kw in text_lower for kw in ["lease", "tenant", "landlord", "rent ", "premises"]
        ):
            return RENTAL_CLAUSES

        # For other document types, return a subset of the rental clauses adapted generically
        generic_clauses = {
            "clauses": RENTAL_CLAUSES["clauses"][:4]
        }
        return generic_clauses
