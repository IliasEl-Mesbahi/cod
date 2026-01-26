import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

const CommentsPage = ({ data, currentUser, setData, setCurrentUser }) => {
  const { phone } = useParams();
  const [newComment, setNewComment] = useState("");
  const comments = data.filter((d) => d.phone === phone);

  const handleAdd = () => {
    if (!newComment) return;
    const userName = currentUser.name;
    setData([...data, { phone, description: newComment, name: userName }]);
    setNewComment("");
  };

  return (
    <>
      <Navbar
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        showSearch={false}
      />

      <div className="comments-page">
        <h2>المشاكل المرتبطة برقم {phone}</h2>
        {comments.map((c, i) => (
          <div key={i} className="comment-block">
            <strong>{c.name}</strong> ({c.phone})
            <p>{c.description}</p>
          </div>
        ))}

        {currentUser && (
          <div className="add-comment">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="كتب مشكل جديد..."
            />
            <button onClick={handleAdd}>زيد المشكل</button>
          </div>
        )}
      </div>
    </>
  );
};

export default CommentsPage;
