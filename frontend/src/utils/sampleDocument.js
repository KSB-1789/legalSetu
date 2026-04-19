/**
 * Sample rental agreement with deliberately risky clauses for demo purposes.
 * This document is designed to trigger high-severity findings from the analyzer.
 */

export const SAMPLE_RENTAL_AGREEMENT = `RESIDENTIAL LEASE AGREEMENT

This Lease Agreement ("Agreement") is entered into as of January 15, 2025, by and between:

LANDLORD: Sunrise Properties Pvt. Ltd., represented by Mr. Rajesh Kumar, hereinafter referred to as "Landlord"
TENANT: _____________________, hereinafter referred to as "Tenant"

PROPERTY: Unit 4B, Sunshine Apartments, 42 MG Road, Bangalore, Karnataka - 560001 (a 2BHK residential apartment, approximately 1,100 sq ft)

TERMS AND CONDITIONS:

1. LEASE TERM
This lease shall commence on February 1, 2025 and shall continue for a period of twelve (12) months, expiring on January 31, 2026. The lease shall automatically renew for successive 12-month periods unless terminated as provided herein.

2. MONTHLY RENT
Monthly rent shall be Twenty-Five Thousand Rupees (₹25,000) payable on or before the 5th day of each calendar month via bank transfer to the Landlord's designated account. Rent shall be automatically increased by 10% at the start of each renewal term without prior notice.

3. SECURITY DEPOSIT
Tenant shall pay a security deposit of Seventy-Five Thousand Rupees (₹75,000), equivalent to three (3) months rent, upon execution of this Agreement. Security deposit of ₹75,000 (three months rent) shall be non-refundable and will be adjusted against any damages as determined solely by the Landlord.

4. LATE PAYMENT
Tenant shall pay a penalty of 18% per annum compounded monthly on any late payments beyond the 5th of each month. Additionally, if rent remains unpaid for more than 15 days, the Landlord may initiate eviction proceedings without further notice.

5. MAINTENANCE AND REPAIRS
The Tenant shall be solely responsible for all repairs and maintenance of the property, including but not limited to plumbing, electrical systems, appliances, and structural repairs. The Tenant shall maintain the property in its original condition at all times.

6. PROPERTY ACCESS
The Landlord or their authorized representatives may enter the premises at any time without prior notice for inspection, maintenance, or any other purpose deemed necessary by the Landlord.

7. RESTRICTIONS
Tenant shall not keep any pets, host overnight guests for more than 2 consecutive nights, or make any modifications including hanging pictures without written consent. Smoking is prohibited. No commercial or business activities may be conducted from the premises. Subletting is strictly prohibited.

8. TERMINATION
The Landlord reserves the right to terminate this lease with 15 days notice for any reason. The Tenant must provide 90 days notice for early termination and forfeit one month's rent as penalty. Upon termination, Tenant must vacate within 48 hours of the notice period expiry.

9. DISPUTE RESOLUTION
Any disputes arising from this Agreement shall be resolved exclusively through arbitration appointed by the Landlord, and the Tenant waives all rights to civil court proceedings. The cost of arbitration shall be borne entirely by the Tenant.

10. DATA AND PRIVACY
Tenant agrees that Landlord may share personal information including Aadhaar number, PAN, and employment details with third parties for verification purposes. The Landlord may also install CCTV cameras in common areas and near the apartment entrance.

11. LIABILITY
The Landlord shall not be liable for any loss, damage, or injury occurring on the property, regardless of cause. The Tenant hereby indemnifies and holds harmless the Landlord from any and all claims arising from the Tenant's use of the property.

12. GOVERNING LAW
This Agreement shall be governed by the laws of the State of Karnataka. The Tenant acknowledges having read and understood all clauses herein and agrees to be bound by the same.

SIGNATURES:
Landlord: _____________________     Date: ___________
Tenant:  _____________________     Date: ___________
Witness: _____________________     Date: ___________`;

export const DOC_TYPES = [
  { value: 'rental', label: 'Rental / Lease Agreement' },
  { value: 'employment', label: 'Employment Contract' },
  { value: 'loan', label: 'Loan Agreement' },
  { value: 'tos', label: 'Terms of Service' },
  { value: 'other', label: 'Other Document' },
];

/**
 * Sample clause data matching the /analyze-clauses response schema.
 * Used to pre-populate the Risk Surface Map for the sample rental agreement.
 * Mirrors the RENTAL_CLAUSES constant in backend/providers/mock.py
 */
export const SAMPLE_CLAUSES = [
  {
    id: 'c1',
    title: 'Non-Refundable Security Deposit',
    original_text:
      'Security deposit of ₹75,000 (three months rent) shall be non-refundable and will be adjusted against any damages as determined solely by the Landlord.',
    plain_english:
      'Your ₹75,000 deposit is gone the moment you pay it — the landlord decides unilaterally how much of it to keep.',
    risk_level: 'high',
    risk_score: 9,
    category: 'financial',
    unusual_flag: true,
    unusual_reason:
      'Standard leases require fully refundable deposits with itemised deductions within 30 days of vacating.',
    user_impact: 'You may lose ₹75,000 with zero recourse — no court, no appeal.',
    negotiation_tip:
      "Insist the deposit is fully refundable. Add a clause: 'Deductions must be itemised in writing within 30 days with supporting invoices.'",
  },
  {
    id: 'c2',
    title: 'Excessive Late Payment Penalty',
    original_text:
      'Tenant shall pay a penalty of 18% per annum compounded monthly on any late payments beyond the 5th of each month.',
    plain_english:
      'Missing rent by even one day triggers an 18% annual compounding interest charge — far above any legal limit.',
    risk_level: 'high',
    risk_score: 8,
    category: 'financial',
    unusual_flag: true,
    unusual_reason:
      'Consumer protection norms cap late fees at 1–2% per month simple interest. 18% compounded is predatory.',
    user_impact: 'A two-month delay could add ₹4,500 or more in interest alone on top of rent owed.',
    negotiation_tip:
      'Negotiate to a flat ₹500 late fee or 1% simple interest per month, capped at two months.',
  },
  {
    id: 'c3',
    title: 'Unrestricted Landlord Entry',
    original_text:
      'The Landlord or their authorized representatives may enter the premises at any time without prior notice for inspection, maintenance, or any other purpose deemed necessary by the Landlord.',
    plain_english:
      'The landlord can walk into your home at any hour, any day, without warning — for any reason they choose.',
    risk_level: 'high',
    risk_score: 8,
    category: 'privacy',
    unusual_flag: true,
    unusual_reason:
      'Most jurisdictions legally require 24–48 hours written notice before entry except in genuine emergencies.',
    user_impact:
      'Your privacy and security are completely unprotected. This can also be used as harassment.',
    negotiation_tip:
      "Add: 'Landlord must give at least 24 hours written notice before entry, except in life-threatening emergencies.'",
  },
  {
    id: 'c4',
    title: 'Landlord-Appointed Arbitration',
    original_text:
      'Any disputes arising from this Agreement shall be resolved exclusively through arbitration appointed by the Landlord, and the Tenant waives all rights to civil court proceedings. The cost of arbitration shall be borne entirely by the Tenant.',
    plain_english:
      "If you have a dispute, the landlord picks the judge AND you pay all legal costs. You cannot go to court.",
    risk_level: 'high',
    risk_score: 9,
    category: 'legal',
    unusual_flag: true,
    unusual_reason:
      'Arbitrator must be mutually agreed and costs shared. Waiving civil court rights is unconscionable under Indian contract law.',
    user_impact: 'You effectively have no path to fair legal redress. Landlord wins every dispute by default.',
    negotiation_tip:
      "Replace with: 'Disputes resolved via mutually agreed mediator first; either party may approach civil courts if unresolved.'",
  },
  {
    id: 'c5',
    title: 'Asymmetric Termination Notice',
    original_text:
      "The Landlord reserves the right to terminate this lease with 15 days notice for any reason. The Tenant must provide 90 days notice for early termination and forfeit one month's rent as penalty.",
    plain_english:
      'Landlord needs just 2 weeks to kick you out; you need 3 months notice plus a ₹25,000 penalty to leave.',
    risk_level: 'medium',
    risk_score: 7,
    category: 'legal',
    unusual_flag: true,
    unusual_reason:
      'Most agreements require equal notice periods (typically 30–60 days) for both parties with no penalty for tenant.',
    user_impact:
      'You have 6× less protection than the landlord and face a cash penalty for exercising your own right to leave.',
    negotiation_tip:
      'Equalise to 30 days for both parties. Remove the forfeiture clause entirely or cap it at ₹5,000.',
  },
  {
    id: 'c6',
    title: 'Automatic Rent Escalation',
    original_text:
      'Rent shall be automatically increased by 10% at the start of each renewal term without prior notice.',
    plain_english:
      "Your rent goes up 10% every year automatically — you don't get a warning and can't opt out.",
    risk_level: 'medium',
    risk_score: 6,
    category: 'financial',
    unusual_flag: false,
    unusual_reason: '',
    user_impact:
      'Over a 3-year stay, rent rises from ₹25,000 → ₹27,500 → ₹30,250 — an extra ₹87,000 paid with no renegotiation.',
    negotiation_tip:
      'Cap escalation at 5% or CPI (whichever is lower), and require 60-day notice before renewal at the new rate.',
  },
  {
    id: 'c7',
    title: 'Broad Personal Data Sharing',
    original_text:
      'Tenant agrees that Landlord may share personal information including Aadhaar number, PAN, and employment details with third parties for verification purposes.',
    plain_english:
      "The landlord can hand your most sensitive ID documents to anyone, for any 'verification' reason.",
    risk_level: 'medium',
    risk_score: 6,
    category: 'privacy',
    unusual_flag: true,
    unusual_reason:
      'Under DPDP Act 2023, sharing Aadhaar/PAN with unnamed third parties without explicit purpose limitation is a breach.',
    user_impact: 'Your national ID and financial details could be sold or misused. Identity theft risk is real.',
    negotiation_tip:
      "Limit to: 'Shared only with government bodies or banks for this lease verification, with your prior written consent.'",
  },
  {
    id: 'c8',
    title: 'Blanket Liability Waiver',
    original_text:
      'The Landlord shall not be liable for any loss, damage, or injury occurring on the property, regardless of cause.',
    plain_english:
      "If the building's wiring catches fire and destroys your belongings, the landlord owes you nothing.",
    risk_level: 'low',
    risk_score: 4,
    category: 'legal',
    unusual_flag: false,
    unusual_reason: '',
    user_impact:
      "Common in leases but worth noting — get renter's insurance and document existing property damage on day one.",
    negotiation_tip:
      "Add an exception: 'Landlord remains liable for losses caused by structural defects, wilful neglect, or failure to maintain essential services.'",
  },
];
