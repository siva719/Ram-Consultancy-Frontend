import React from "react";
import "./Css/AboutUs.css";

const services = [
  {
    title: "Textbook Publication",
    description:
      "ISBN, cover design, Amazon & Flipkart distribution, certificates.",
  },
  {
    title: "Patents",
    description:
      "Indian, Indian Design, and UK patents — fast filing, certification, multiple authors.",
  },
  {
    title: "Journals ",
    description:
      "SCI, Scopus, ABDC, and conference publications.",
  },

  {
    title: "Copyrights",
    description:
      "Full copyright registration handled for you — legal ownership, protection, and certified documentation.",
  },
];

const AboutUs = () => {
  return (
    <section className="about-container">
      <div className="about-header">
        <h1>About Us – Ram Consultancy</h1>
        <p className="caption">Turning Ideas into Achievements!</p>
      </div>

      <div className="about-intro">
        <p>
          At <strong>Ram Consultancy</strong>, we turn ideas into achievements. From textbook
          publications and patents to research guidance and copyrights, we provide end-to-end
          support to ensure your work is published, protected, and recognized.
        </p>
      </div>

      <h2 className="services-title">Our Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>

      <div className="about-footer">
        <h2>Why Choose Us?</h2>
        <p>
          We combine expertise, speed, and reliability to elevate your work. At Ram Consultancy,
          your ideas are not just managed — they are published, protected, and celebrated.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
