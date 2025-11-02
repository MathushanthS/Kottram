import React, { useState } from "react";

function Tabs() {
  const [activeTab, setActiveTab] = useState("Plumbing");

  const services = {
    Plumbing:
      "We provide all plumbing services including leak repairs, pipe replacement, and installation.",
    Electrical:
      "Electrical maintenance, wiring, lighting installation, and fault diagnosis.",
    "Cleaning Yard & House":
      "Complete cleaning services for homes and outdoor spaces.",
    "Rental & Recovery": "Property rental management and recovery services.",
  };

  return (
    <div>
      <div style={{ display: "flex", cursor: "pointer", marginBottom: "1em" }}>
        {Object.keys(services).map((service) => (
          <div
            key={service}
            onClick={() => setActiveTab(service)}
            style={{
              padding: "1em",
              borderBottom:
                activeTab === service ? "3px solid #2c3e50" : "1px solid #ccc",
              marginRight: "1em",
            }}
          >
            {service}
          </div>
        ))}
      </div>
      <div>
        <p>{services[activeTab]}</p>
      </div>
    </div>
  );
}

export default Tabs;
