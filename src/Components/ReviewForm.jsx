import axios from "axios";
import React, { useState } from "react";
import "./Css/ReviewForm.css";

const ReviewForm = () => {
  const [details, setDetails] = useState({});
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
       setLoading(true);
         await axios.post("http://localhost:7199/api/reviews/add", {
           ...details,
           rating: rating,
         });
      setSubmitted(true);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="thankyou-container">
        <h2>🎉 Thank You!</h2>
        <p>Your review has been submitted successfully.</p>
      </div>
    );
  }

  return (
    <div className="review-wrapper">
      <form className="review-card" onSubmit={handleSubmit}>
        <h2 className="title">Write a Review</h2>

        <div className="input-group">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" placeholder="Enter your name" onChange={handleChange} required />
        </div>

        <div className="input-group">
          <label htmlFor="comment">Comment</label>
          <textarea id="comment" name="comment" placeholder="Write your review..." onChange={handleChange} required />
        </div>

        <div className="rating-group">
          <label>Rating</label>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((s) => (
              <span
                key={s}
                className={rating >= s ? "star filled" : "star"}
                onClick={() => setRating(s)}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        <button className="submit-btn" type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Review"}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
