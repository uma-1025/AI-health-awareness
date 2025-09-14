export async function getHealthAwareness(prompt) {
  try {
    const res = await fetch("http://localhost:5000/health-awareness", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const data = await res.json();
    return data.generatedText;
  } catch (err) {
    console.error(err);
    return "Failed to generate health awareness text.";
  }
}
