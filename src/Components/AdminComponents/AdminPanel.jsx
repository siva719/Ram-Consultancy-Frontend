import React, { useState, useEffect } from "react";
import axios from "axios";
import Pagination from "./Pagination";
import "./adminpanel.css";
import { Navigate } from "react-router-dom";

const AdminPanel = ({ setIsAdmin }) => {
  const [activeTab, setActiveTab] = useState("pending");
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const pageSize = 10;

  const fetchData = async () => {
    try {
      setLoading(true);
      let url = "";

      if (activeTab === "approved") {
        url = `http://localhost:7199/api/admin/reviews/approved?page=${page}&size=${pageSize}`;
      } else if (activeTab === "pending") {
        url = `http://localhost:7199/api/admin/reviews/pending?page=${page}&size=${pageSize}`;
      } else if (activeTab === "queries") {
        url = `http://localhost:7199/api/admin/reviews/contact-queries?page=${page}&size=${pageSize}`;
      }

      const res = await axios.get(url, { withCredentials: true });

      setData(res.data.content || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (error) {
      console.error("Fetch Error:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab, page]);



  const handleLogout = async () =>{
     try {
      await axios.post("http://localhost:7199/api/admin/logout", {}, { withCredentials: true });
      setIsAdmin(false);
      Navigate("/admin-login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  const handleApprove = async (id) => {
    try {
      await axios.put(`(http://localhost:7199/api/admin/reviews/approve/${id}`, {}, { withCredentials: true });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`(http://localhost:7199/api/admin/reviews/delete/${id}`, { withCredentials: true });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-panel">
      <h2>Admin Panel</h2>
       <button className="logout-btn" onClick={handleLogout}>
  Logout
</button>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "approved" ? "active" : ""}
          onClick={() => { setActiveTab("approved"); setPage(0); }}
        >
          Approved Reviews
        </button>
        <button
          className={activeTab === "pending" ? "active" : ""}
          onClick={() => { setActiveTab("pending"); setPage(0); }}
        >
          Pending Reviews
        </button>
        <button
          className={activeTab === "queries" ? "active" : ""}
          onClick={() => { setActiveTab("queries"); setPage(0); }}
        >
          Contact Queries
        </button>
      </div>

      {/* Data List */}
      {loading ? (
        <p>Loading...</p>
      ) : data.length === 0 ? (
        <p>No records found.</p>
      ) : (
        data.map((item) => (
          <div className="card" key={item.id}>
            {activeTab === "queries" ? (
              <div className="query-card">
                <h3>{item.name}</h3>
                <p><strong>Email:</strong> {item.email}</p>
                <p><strong>Mobile:</strong> {item.mobile}</p>
                <p><strong>Date:</strong> {item.createdAt}</p>
                <p className="message">{item.message}</p>
              </div>
            ) : (
              <div className="review-details">
                <h3>{item.name}</h3>
                <p><strong>Review ID:</strong> {item.id}</p>
                <p><strong>Rating:</strong> ⭐ {item.rating}</p>
                <p><strong>Date:</strong> {item.createdAt}</p>
                <p><strong>Comment:</strong> {item.comment}</p>

                {activeTab === "pending" && (
                  <button className="approve-btn" onClick={() => handleApprove(item.id)}>
                    Approve
                  </button>
                )}
                <button className="delete-btn" onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}


     

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  );
};

export default AdminPanel;
