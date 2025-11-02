import React, { useState } from "react";

function Services() {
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

  const tabStyle = (service) => ({
    padding: "1em 2em",
    cursor: "pointer",
    borderBottom:
      activeTab === service ? "3px solid #4CAF50" : "1px solid #ccc",
    backgroundColor: activeTab === service ? "#4CAF50" : "#fff",
    color: activeTab === service ? "#fff" : "#000",
    marginRight: "0.5em",
    borderRadius: "5px 5px 0 0",
  });

  return (
    <div style={{ padding: "2em" }}>
      <h2>Our Services</h2>
      <div style={{ display: "flex", marginBottom: "1em" }}>
        {Object.keys(services).map((service) => (
          <div
            key={service}
            onClick={() => setActiveTab(service)}
            style={tabStyle(service)}
          >
            {service}
          </div>
        ))}
      </div>
      <div
        style={{
          padding: "1em",
          border: "1px solid #ccc",
          borderRadius: "0 5px 5px 5px",
          backgroundColor: "#fff",
        }}
      >
        <p>{services[activeTab]}</p>
      </div>
    </div>
  );
}

export default Services;
