import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Css/Reviews.css";
import Pagination from "../Components/AdminComponents/Pagination";

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const pageSize = 9;

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:7199/api/reviews/approved?page=${page}&size=${pageSize}`
      );

      setReviews(res.data.content || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [page]);

  return (
    <section className="reviews-page">
      <h2 className="reviews-title">
        Client <span>Reviews</span>
      </h2>

      {/* Loading */}
      {loading && <p className="loading-text">Loading reviews...</p>}

      {/* No Reviews */}
      {!loading && reviews.length === 0 && (
        <p className="no-reviews">No reviews yet</p>
      )}

      {/* Reviews List */}
      <div className="reviews-container">
        {reviews.map((rev) => (
          <div className="review-card" key={rev.id}>
            <div className="review-header">
              <h3 className="reviewer-name">{rev.name}</h3>
              {/* ⭐ Dynamic Star Rating */}
              <div className="review-stars">
                {"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}
              </div>
            </div>

            <p className="review-comment">“{rev.comment}”</p>

            <p className="review-date">🗓 {rev.createdAt?.split("T")[0]}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {reviews.length > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </section>
  );
};

export default ReviewsPage;
