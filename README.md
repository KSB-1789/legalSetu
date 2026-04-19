# 🟦 LegalSetu  
### Contract Risk Intelligence for Everyday Users  

> *Most people sign contracts they don’t understand. LegalSetu shows you the risks before you sign.*

---

## 🚨 Problem

Legal documents are:
- complex  
- filled with jargon  
- often one-sided  

Most people:
- don’t read them  
- can’t understand them  
- unknowingly agree to risky terms  

---

## 💡 Solution

**LegalSetu transforms any contract into a clear, structured risk dashboard in seconds.**

Paste a document → instantly understand:
- what it means  
- what’s risky  
- what you should do  

---

## ⚡ Core Features

- 🧾 **Plain-English Summary**  
  Converts legal text into simple, understandable language  

- ⚠️ **Risk Score (0–10)**  
  Instantly shows how risky the document is  

- 🔍 **Risk Surface Mapping Engine**  
  Identifies hidden, unfair, or one-sided clauses  

- 🧩 **Categorized Risks**  
  Financial, Legal, and User Rights risks  

- 🛠️ **Actionable Suggestions**  
  Clear steps on what to negotiate or watch out for  

---

## 🎯 Demo Flow

1. Click **"Load Sample Rental Agreement"**  
2. Click **Analyze Document**  
3. Instantly view:
   - Summary  
   - Risk Score  
   - Key Risks  
   - Suggested Actions  

---

## 🧠 Why It Matters

LegalSetu helps:
- tenants avoid bad rental agreements  
- employees understand contracts  
- users avoid unfair terms  

---

## ⚙️ Tech Stack

- **Frontend:** React + Vite + Tailwind CSS + Framer Motion  
- **Backend:** FastAPI (Python)  
- **AI Layer:** Modular (Gemini API / Mock mode / extensible)  

---

## 🔌 AI Integration (Optional)

By default, LegalSetu runs in **demo mode** with realistic mock outputs (and gracefully falls back to mock if the API fails).

To enable real analysis:
1. Get a free API key from https://aistudio.google.com  
2. Create `backend/.env` and add:
   ```env
   GEMINI_API_KEY=your_key_here
   ```

The AI layer is modular — swap in any provider (Gemini, GPT, local models) by implementing the `AnalysisProvider` interface.

---

## 🚀 Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` to view the app in your browser!

---

## 📁 Project Structure

```
helix/
├── frontend/           # React + Vite app
│   └── src/
│       ├── components/ # Reusable UI components
│       └── utils/      # API client, sample data
├── backend/            # FastAPI server
│   ├── main.py         # App entrypoint
│   └── providers/      # Modular AI providers
└── README.md
```
