import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const AddProblem = ({ data, setData, currentUser, setCurrentUser }) => {
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSave = () => {
    if (!phone || !description) return;
    setData([{ phone, description }, ...data]);
    navigate("/");
  };

  return (
    <>
      <Navbar
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        showSearch={false}
      />

      <div className="add-page-container">
        <div className="add-card">
          <h2>إضافة مشكل جديد</h2>
          <label>رقم الهاتف</label>
          <input
            type="text"
            placeholder="06xxxxxxxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="input"
          />
          <label>وصف المشكل</label>
          <textarea
            placeholder="اشرح المشكل هنا..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="textarea"
          />
          <button className="btn-save" onClick={handleSave}>
            حفظ المشكل
          </button>
        </div>
      </div>
    </>
  );
};

export default AddProblem;
