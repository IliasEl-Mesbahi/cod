import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../assets/css/style.css";

const PER_PAGE = 20;

const Home = ({ data, currentUser }) => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  // unique phones
  const uniquePhones = [
    ...new Map(data.map((item) => [item.phone, item])).values(),
  ];

  // filter by search
  const filtered = uniquePhones.filter(
    (u) =>
      u.phone.includes(search) ||
      data
        .filter((d) => d.phone === u.phone)
        .some((d) => d.description.includes(search))
  );

  const start = (page - 1) * PER_PAGE;
  const current = filtered.slice(start, start + PER_PAGE);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  return (
    <>
      {/* Navbar w passing search state */}
      <Navbar
        currentUser={currentUser}
        search={search}
        setSearch={(value) => {
          setSearch(value);
          setPage(1); // reset page when search changes
        }}
      />

      {/* محتوى الصفحة */}
      <div className="content">
        <div className="problems-grid">
          {current.map((item, i) => {
            const count = data.filter((d) => d.phone === item.phone).length;

            return (
              <div
                key={i}
                className="card danger"
                onClick={() => navigate(`/comments/${item.phone}`)}
              >
                <div className="status-badge status-open">Open</div>

                <div className="card-header">
                  <div>
                    <div className="card-title">{item.phone}</div>
                    <div className="card-category">مشاكل COD</div>
                  </div>
                </div>

                <div className="card-description">
                  هاد الرقم عندو {count} مشاكل مسجلة من طرف المستخدمين.
                </div>

                <div className="card-footer">
                  <div className="card-date">آخر تحديث: اليوم</div>
                  <div className="card-stats">
                    <div className="stat-item stat-comments">{count}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              className={page === n ? "active" : ""}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}
        </div>
      )}

      {/* Floating + */}
      <div
        className="fab"
        onClick={() =>
          currentUser ? navigate("/add") : navigate("/register")
        }
      >
        +
      </div>
    </>
  );
};

export default Home;
