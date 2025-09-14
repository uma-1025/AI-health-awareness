import React, { useEffect, useState } from "react";

function EmergencyInfo() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/emergency")
      .then((res) => res.json())
      .then((data) => setContacts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="emergency-info">
      <ul>
        {contacts.map((c, idx) => (
          <li key={idx}>
            <a href={`tel:${c.number}`}>{c.name} – {c.number}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EmergencyInfo;
