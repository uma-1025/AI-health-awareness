import React from "react";
import Chatbot from "../components/Chatbot.jsx";
import SymptomChecker from "../components/SymptomChecker.jsx";
import AwarenessArticles from "../components/AwarenessArticles.jsx";
import EmergencyInfo from "../components/EmergencyInfo.jsx";
import Quiz from "../components/Quiz.jsx";

function Home() {
  return (
    <div className="page">
      <h2>Welcome to HealthAI Chatbot</h2>
      <p>
        Get instant health information, symptom checks, and reliable resources powered by AI.
      </p>

      <section>
        <h3>Symptom Checker</h3>
        <SymptomChecker />
      </section>

      

      <section>
        <h3>Awareness Articles</h3>
        <AwarenessArticles />
      </section>

      <section>
        <h3>Emergency Contacts</h3>
        <EmergencyInfo />
      </section>

      <section>
        <h3>Health Quiz</h3>
        <Quiz />
      </section>
    </div>
  );
}

export default Home;
