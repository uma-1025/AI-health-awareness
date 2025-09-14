import React, { useState } from "react";

function SymptomChecker() {
  const [symptom, setSymptom] = useState("");
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!symptom.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/symptom", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptom }),
      });

      const data = await res.json();
      setAdvice(data.advice);
    } catch (err) {
      setAdvice("Error getting AI response.");
    }

    setLoading(false);
  };

  return (
    <div className="symptom-checker">
      <input
        type="text"
        value={symptom}
        onChange={e => setSymptom(e.target.value)}
        placeholder="Enter your symptom..."
        onKeyDown={e => e.key === "Enter" && handleCheck()}
      />
      <button onClick={handleCheck}>Check</button>

      {loading && <p>AI: Thinking...</p>}
      {advice && <p>{advice}</p>}
    </div>
  );
}

export default SymptomChecker;
