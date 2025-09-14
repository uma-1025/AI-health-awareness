export const getEmergencyContacts = (req, res) => {
  res.json([
    { name: "🚑 Ambulance", number: "102" },
    { name: "👮 Police", number: "100" },
    { name: "🔥 Fire Brigade", number: "101" },
    { name: "🏥 Health Helpline", number: "1075" }
  ]);
};
