import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CommentsPage from "./pages/CommentsPage";
import AddProblem from "./pages/AddProblem";
import Register from "./pages/Register";
import Login from "./pages/Login";
<<<<<<< HEAD
import MapView from "./components/MapView"; // 🗺️ استيراد الخريطة
import "./App.css";
=======

>>>>>>> 4b1cec62ddb9590bf8980a0cdfada7ec92448a20

function App() {
  // تحميل البيانات من localStorage
  const loadData = () => {
    const saved = localStorage.getItem('codProblems');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      { 
        phone: "0666666666", 
        description: "طلب 1000 درهم واختفى بعد الدفع", 
        name: "Ali",
        status: "open",
        rating: 4.2,
        ratingCount: 5,
        date: "2024-01-15",
        city: "الدار البيضاء" // 🗺️ إضافة المدينة
      },
      { 
        phone: "0666666666", 
        description: "وعد بتوصيل بضاعة ولم يحضر", 
        name: "Ali",
        status: "open",
        rating: 3.5,
        ratingCount: 3,
        date: "2024-01-10",
        city: "الدار البيضاء"
      },
      { 
        phone: "0777777777", 
        description: "منتج مغشوش وغير مطابق للوصف", 
        name: "Sara",
        status: "solved",
        rating: 2.0,
        ratingCount: 1,
        date: "2024-01-05",
        city: "الرباط"
      },
      { 
        phone: "0688888888", 
        description: "تحويل مالي ولم يرسل المنتج", 
        name: "Karim",
        status: "open",
        rating: 1.5,
        ratingCount: 7,
        date: "2024-01-20",
        city: "مراكش"
      },
      { 
        phone: "0699999999", 
        description: "احتيال متطور عبر واتساب", 
        name: "Fatima",
        status: "open",
        rating: 1.0,
        ratingCount: 4,
        date: "2024-01-18",
        city: "فاس"
      },
    ];
  };

  const [data, setData] = useState(loadData);
  const [users, setUsers] = useState([
    { name: "Ali", email: "ali@example.com", password: "1234" },
    { name: "Admin", email: "admin@cod.com", password: "admin123" }
  ]);
  const [currentUser, setCurrentUser] = useState(null);

  // حفظ البيانات في localStorage
  useEffect(() => {
    localStorage.setItem('codProblems', JSON.stringify(data));
  }, [data]);

  // دالة لتحديث التقييم
  const updateRating = (phone, newRating) => {
    setData(prevData => {
      const updatedData = prevData.map(item => {
        if (item.phone === phone) {
          const oldRating = item.rating || 0;
          const oldCount = item.ratingCount || 0;
          const newAvg = ((oldRating * oldCount) + newRating) / (oldCount + 1);
          
          return {
            ...item,
            rating: newAvg,
            ratingCount: oldCount + 1
          };
        }
        return item;
      });
      return updatedData;
    });
    
    // إشعار
    alert(`تم تقييم الرقم ${phone} بـ ${newRating} نجمة`);
  };

  return (
    <BrowserRouter>
<<<<<<< HEAD
=======

>>>>>>> 4b1cec62ddb9590bf8980a0cdfada7ec92448a20
      <Routes>
        <Route
          path="/"
          element={
            <Home
              data={data}
              currentUser={currentUser}
              setCurrentUser={setCurrentUser}
              updateRating={updateRating}
            />
          }
        />
        <Route
          path="/map" // 🗺️ صفحة جديدة للخريطة
          element={
            <div>
              {currentUser ? (
                <MapView problems={data} />
              ) : (
                <div style={{ textAlign: 'center', padding: '50px' }}>
                  <h2>يجب تسجيل الدخول لعرض الخريطة</h2>
                  <button onClick={() => window.location.href = '/login'}>
                    تسجيل الدخول
                  </button>
                </div>
              )}
            </div>
          }
        />
        <Route
          path="/add"
          element={
            currentUser ? (
              <AddProblem
                data={data}
                setData={setData}
                currentUser={currentUser}
                setCurrentUser={setCurrentUser}
              />
            ) : (
              <Register users={users} setUsers={setUsers} />
            )
          }
        />
        <Route
          path="/register"
          element={<Register users={users} setUsers={setUsers} />}
        />
        <Route
          path="/login"
          element={<Login users={users} setCurrentUser={setCurrentUser} />}
        />
        <Route
          path="/comments/:phone"
          element={
            <CommentsPage
              data={data}
              currentUser={currentUser}
              setData={setData}
              setCurrentUser={setCurrentUser}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;