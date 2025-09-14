import React, { useState } from "react";

function Quiz() {
  const questions = [
    { q: "Do you wash your hands regularly?", a: ["Yes", "No"] },
    { q: "Do you exercise daily?", a: ["Yes", "No"] },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (ans) => {
    if (ans === "Yes") setScore(score + 1);
    if (current + 1 < questions.length) setCurrent(current + 1);
    else alert(`Quiz finished! Score: ${score + 1}/${questions.length}`);
  };

  return (
    <div className="quiz">
      <h3>{questions[current].q}</h3>
      {questions[current].a.map((ans, i) => (
        <button key={i} onClick={() => handleAnswer(ans)}>
          {ans}
        </button>
      ))}
    </div>
  );
}

export default Quiz;
