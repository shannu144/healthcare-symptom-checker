// src/components/SymptomChecker.js
import React, { useState } from "react";
import axios from "axios";

function SymptomChecker() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post("http://localhost:5000/api/check-symptoms", { symptoms });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      setResult({ error: "Error connecting to backend" });
    }

    setLoading(false);
  };

  return (
    <div className="checker-container">
      <form onSubmit={handleSubmit}>
        <textarea
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="Enter symptoms (e.g., fever, sore throat, cough)"
          rows="4"
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Checking..." : "Check Symptoms"}
        </button>
      </form>

      {result && (
        <div className="result-box">
          {result.error && <p className="error">{result.error}</p>}

          {result.conditions && (
            <>
              <h3>🧠 Probable Conditions:</h3>
              <ul>
                {result.conditions.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </>
          )}

          {result.recommendations && (
            <>
              <h3>💡 Recommendations:</h3>
              <ul>
                {result.recommendations.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </>
          )}

          {result.disclaimer && <p className="disclaimer">{result.disclaimer}</p>}
        </div>
      )}
    </div>
  );
}

export default SymptomChecker;
