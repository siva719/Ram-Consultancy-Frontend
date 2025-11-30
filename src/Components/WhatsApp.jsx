import React from "react";
import "./Css/WhatsApp.css"; // make sure to create this file

const WhatsApp = () => {
  return (
    <a
      href="https://wa.me/918341687849?text=Can%20I%20get%20some%20more%20information%20about%20ram%20consultancy"
      className="whatsapp_float"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
        className="whatsapp_icon"
      />
    </a>
  );
};

export default WhatsApp;
