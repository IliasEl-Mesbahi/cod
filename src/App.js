import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CommentsPage from "./pages/CommentsPage";
import AddProblem from "./pages/AddProblem";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";

function App() {
  const [data, setData] = useState([
    { phone: "0666666666", description: "مشكل في الدفع", name: "Ali" },
    { phone: "0666666666", description: "مشكل في التوصيل", name: "Ali" },
    { phone: "0777777777", description: "مشكل في المنتج", name: "Sara" },
  ]);

  const [users, setUsers] = useState([
    { name: "Ali", email: "ali@example.com", password: "1234" }
  ]);

  const [currentUser, setCurrentUser] = useState(null);

  return (
    <BrowserRouter>
      <Navbar currentUser={currentUser} />

      <Routes>
        <Route path="/" element={<Home data={data} currentUser={currentUser} />} />
        <Route path="/add" element={currentUser ? <AddProblem data={data} setData={setData} /> : <Register users={users} setUsers={setUsers} />} />
        <Route path="/register" element={<Register users={users} setUsers={setUsers} />} />
        <Route path="/login" element={<Login users={users} setCurrentUser={setCurrentUser} />} />
        <Route path="/comments/:phone" element={<CommentsPage data={data} currentUser={currentUser} setData={setData} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
