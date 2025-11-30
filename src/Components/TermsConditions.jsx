import React from 'react'
import './Css/TermsConditions.css'
const TermsConditions = () => {
 return (
    <div className="terms-container">
      <h1 className="terms-title">Terms & Conditions</h1>

      <section className="terms-section">
        <p className="terms-intro">
          Welcome to <strong>Ram Consultancy</strong>! By using our services,
          you agree to comply with these Terms and Conditions. We provide
          services including research paper writing, publishing, plagiarism
          checking, patent & copyright services, and PhD/Post-Doc admission
          support.
        </p>
      </section>

      <section className="terms-section">
        <h2>1. Acceptance of Terms</h2>
        <ul>
          <li>You must be at least 18 years old or have legal authority to agree.</li>
          <li>Using our services constitutes acceptance of updates to these Terms.</li>
        </ul>
      </section>

      <section className="terms-section">
        <h2>2. Services and Delivery</h2>
        <ul>
          <li>Services are provided as per written agreements with timelines and fees.</li>
          <li>Clients must provide accurate information. Reasonable revisions included.</li>
        </ul>
      </section>

      <section className="terms-section">
        <h2>3. Intellectual Property</h2>
        <ul>
          <li>Ownership: You own the deliverables upon full payment, unless stated otherwise.</li>
          <li>Client confirms all content provided is original and does not infringe rights.</li>
        </ul>
      </section>

      <section className="terms-section">
        <h2>4. Data Protection</h2>
        <p>
          We comply with Indian IT Act 2000, Digital Personal Data Protection Act 2023,
          and GDPR for EU clients. By using our services, you consent to our privacy practices.
        </p>
      </section>

      <section className="terms-section">
        <h2>5. Payment and Fees</h2>
        <ul>
          <li>Fees are agreed before work begins. Taxes may apply.</li>
          <li>Partial refunds may be considered; completed work is non-refundable.</li>
        </ul>
      </section>

      <section className="terms-section">
        <h2>6. Limitation of Liability</h2>
        <ul>
          <li>We are not liable for delays due to third-party actions or missing info.</li>
          <li>Total liability limited to the amount paid for the specific service.</li>
        </ul>
      </section>

      <section className="terms-section">
        <h2>7. Dispute Resolution & Governing Law</h2>
        <p>
          Disputes will be resolved via arbitration in Gudivada, Andhra Pradesh,
          India. Governed by Indian law.
        </p>
      </section>

      <section className="terms-section">
        <h2>8. Miscellaneous</h2>
        <ul>
          <li>If any provision is unenforceable, the rest remain in effect.</li>
          <li>These Terms constitute the full agreement between you and Ram Consultancy.</li>
        </ul>
      </section>

      <footer className="terms-footer">
        © {new Date().getFullYear()} Ram Consultancy — All Rights Reserved.
      </footer>
    </div>
  );
}

export default TermsConditions
