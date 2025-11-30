import React, { useState } from "react";
import "./Css/ContactUs.css";
import axios from "axios";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // FIX FOR AUTOFILL
  const syncAutofill = () => {
    const form = document.querySelector(".contact-form");
    if (!form) return;

    setFormData({
      name: form.name.value,
      email: form.email.value,
      mobile: form.mobile.value,
      message: form.message.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Force React to read autofilled values
    syncAutofill();

    try {
      const res = await axios.post(
        "http://localhost:7199/api/reviews/addQuery",
        {
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          message: formData.message
        }
      );

      console.log("Success:", res.data);
      setSubmitted(true);
    } catch (error) {
      console.log("Axios Error:", error);
      if (error.response?.data) {
        console.log("Backend Validation Error:", error.response.data);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-container">
      <h2 className="contact-title">
        Contact <span>Us</span>
      </h2>

      {!submitted ? (
        <>
          <p className="contact-subtitle">
            Have questions? Need support? Drop your query — we’re always ready to assist.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Full Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              autoComplete="name"
            />

            <input
              type="email"
              placeholder="Email Address"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              autoComplete="email"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              name="mobile"
              value={formData.mobile}
              onChange={handleInputChange}
              required
              autoComplete="tel"
            />

            <textarea
              placeholder="Your Message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleInputChange}
              required
              autoComplete="off"
            />

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Submitting..." : "Send Message 🚀"}
            </button>
          </form>
        </>
      ) : (
        <div className="thankyou-box">
          <h3>🎉 Thank you for submitting your query!</h3>
          <p>Our team will contact you shortly.</p>
        </div>
      )}
    </section>
  );
};

export default ContactUs;
