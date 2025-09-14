export const checkSymptom = async (req, res) => {
  try {
    const { symptom } = req.body;

    // Predefined symptom advice
    const symptomAdvice = {
      fever: "Drink fluids and monitor your temperature. Seek doctor if high fever persists.",
      cough: "Stay hydrated and avoid irritants. See a doctor if it lasts more than a week.",
      headache: "Rest in a quiet room and stay hydrated. Painkillers may help if needed.",
      default: "No advice available. Please consult a doctor."
    };

    const result = symptomAdvice[symptom.toLowerCase()] || symptomAdvice.default;
    res.json({ symptom, result });
  } catch (error) {
    console.error("Error checking symptom:", error);
    res.status(500).json({ error: "Error checking symptom" });
  }
};
