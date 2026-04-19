import axios from 'axios';

/**
 * API client for Helix backend.
 * In development, Vite proxy forwards /analyze to localhost:8000.
 * In production, update baseURL or use environment variable.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  timeout: 30000, // 30s timeout for AI processing
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Analyze a legal document.
 * @param {string} text - Full text of the legal document
 * @param {string} [docType] - Optional document type hint
 * @returns {Promise<Object>} Analysis results
 */
export async function analyzeDocument(text, docType = null) {
  try {
    const { data } = await api.post('/analyze', {
      text,
      doc_type: docType,
    });
    return data;
  } catch (error) {
    if (error.response) {
      const detail = error.response.data?.detail || 'Analysis failed';
      throw new Error(detail);
    } else if (error.request) {
      throw new Error(
        'Cannot connect to the analysis server. Make sure the backend is running on port 8000.'
      );
    } else {
      throw new Error(error.message);
    }
  }
}

/**
 * Fetch clause-level risk analysis for the Risk Surface Map.
 * @param {string} text - Full text of the legal document
 * @param {string} [docType] - Optional document type hint
 * @returns {Promise<{clauses: Array}>} Structured clause analysis
 */
export async function analyzeDocumentClauses(text, docType = null) {
  try {
    const { data } = await api.post('/analyze-clauses', {
      text,
      doc_type: docType,
    });
    return data;
  } catch (error) {
    if (error.response) {
      const detail = error.response.data?.detail || 'Clause analysis failed';
      throw new Error(detail);
    } else if (error.request) {
      throw new Error(
        'Cannot connect to the analysis server. Make sure the backend is running on port 8000.'
      );
    } else {
      throw new Error(error.message);
    }
  }
}

/**
 * Health check for backend.
 */
export async function checkHealth() {
  try {
    const { data } = await api.get('/');
    return data;
  } catch {
    return null;
  }
}
