import React, { useState } from "react";

// Import the API helper
import { getHealthAwareness } from "../api/health";

function AwarenessArticles() {
  const [tips, setTips] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const generated = await getHealthAwareness(
      "Provide concise health awareness tips for the general public:"
    );
    setTips(generated);
    setLoading(false);
  };

  return (
    <div className="awareness-articles">
      <ul>
        <li>
          <a href="https://www.who.int/news-room" target="_blank" rel="noopener noreferrer">
            WHO News & Updates
          </a>
        </li>
        <li>
          <a href="https://www.cdc.gov/healthyschools/index.htm" target="_blank" rel="noopener noreferrer">
            CDC Health Education
          </a>
        </li>
        <li>
          <a href="https://www.mohfw.gov.in/" target="_blank" rel="noopener noreferrer">
            Ministry of Health (India)
          </a>
        </li>
      </ul>

      <button 
        onClick={handleGenerate} 
        disabled={loading}
        style={{ 
          marginTop: "15px", 
          padding: "10px 15px", 
          borderRadius: "8px", 
          border: "none", 
          background: "linear-gradient(135deg, #0077b6, #00bfa5)", 
          color: "white", 
          cursor: "pointer" 
        }}
      >
        {loading ? "Generating..." : "Generate Health Tips"}
      </button>

      {tips && (
        <div 
          style={{ 
            marginTop: "20px", 
            padding: "10px", 
            background: "#e0f7fa", 
            borderRadius: "10px", 
            whiteSpace: "pre-line" 
          }}
        >
          {tips}
        </div>
      )}
    </div>
  );
}

export default AwarenessArticles;
