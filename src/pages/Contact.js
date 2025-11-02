import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    contactNumber: "",
    email: "",
    location: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic front-end validation
    if (
      !formData.name ||
      !formData.contactNumber ||
      !formData.location ||
      !formData.message
    ) {
      setStatus("Please fill in all required fields.");
      return;
    }

    try {
      const response = await fetch("https://formspree.io/f/mnnowokr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Form submitted successfully!");
        setFormData({
          name: "",
          contactNumber: "",
          email: "",
          location: "",
          message: "",
        });
      } else {
        setStatus("Oops! Something went wrong.");
      }
    } catch (error) {
      setStatus("Error submitting form. Try again later.");
    }
  };

  return (
    <div style={{ padding: "2em", maxWidth: "600px", margin: "auto" }}>
      <h2 style={{ color: "#a92926" }}>Enquiry Form</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "1em" }}
      >
        <input
          type="text"
          name="name"
          placeholder="Name *"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            padding: "0.8em",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="text"
          name="contactNumber"
          placeholder="Contact Number *"
          value={formData.contactNumber}
          onChange={handleChange}
          required
          style={{
            padding: "0.8em",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          style={{
            padding: "0.8em",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <input
          type="text"
          name="location"
          placeholder="Location *"
          value={formData.location}
          onChange={handleChange}
          required
          style={{
            padding: "0.8em",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <textarea
          name="message"
          placeholder="Enquiry Message *"
          value={formData.message}
          onChange={handleChange}
          required
          rows="5"
          style={{
            padding: "0.8em",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "1em",
            backgroundColor: "#4CAF50",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Submit
        </button>
      </form>
      {status && <p style={{ marginTop: "1em", color: "#a92926" }}>{status}</p>}
    </div>
  );
}

export default Contact;
