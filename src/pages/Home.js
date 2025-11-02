import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "2em" }}>
      <h2 style={{ color: "#a92926" }}>Welcome</h2>
      <p>We provide professional services for property management.</p>
      <p>
        Explore our{" "}
        <Link to="/services" style={{ color: "#4CAF50", fontWeight: "bold" }}>
          services
        </Link>{" "}
        or submit an{" "}
        <Link to="/contact" style={{ color: "#4CAF50", fontWeight: "bold" }}>
          enquiry
        </Link>
        .
      </p>
    </div>
  );
}

export default Home;
