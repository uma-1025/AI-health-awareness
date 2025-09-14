export const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    // Predefined responses
    const responses = {
      hello: "Hi! How can I help you today?",
      fever: "If you have a fever, rest and drink plenty of fluids.",
      headache: "Try to rest in a dark room and stay hydrated.",
      default: "Sorry, I don't understand that. Can you rephrase?"
    };

    const reply = responses[message.toLowerCase()] || responses.default;
    res.json({ reply });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ reply: "Error" });
  }
};
