import React from "react";
import "./adminpanel.css";

const Pagination = ({ page, totalPages, onPageChange }) => {
  return (
    <div className="pagination">
      <button disabled={page === 0} onClick={() => onPageChange(page - 1)}>
        ⬅ Previous
      </button>

      <span>
        Page {page + 1} / {totalPages}
      </span>

      <button
        disabled={page === totalPages - 1}
        onClick={() => onPageChange(page + 1)}
      >
        Next ➡
      </button>
    </div>
  );
};

export default Pagination;
