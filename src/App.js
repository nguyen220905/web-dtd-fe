import "./App.css";
import React, { useState } from "react";
import { Grid, Paper } from "@mui/material";
// Bỏ BrowserRouter (Router) ở đây vì đã bọc ở file index.js
import { Route, Routes, Navigate, useNavigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister"; // Import màn hình Đăng nhập

const App = (props) => {
  const [advancedFeature, setAdvancedFeature] = useState(false);
  const [topBarContext, setTopBarContext] = useState("Home");

  // Khởi tạo state quản lý người dùng từ localStorage (để F5 không bị văng ra ngoài)
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const navigate = useNavigate();

  // Hàm xử lý khi Đăng nhập thành công
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    localStorage.setItem("token", user.token);
    localStorage.setItem("user", JSON.stringify(user));
    // Đá view về trang chi tiết của user vừa đăng nhập
    navigate(`/users/${user._id}`);
  };

  // Hàm xử lý khi Đăng xuất
  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="app-container">
      <Grid container spacing={2}>
        {/* TopBar */}
        <Grid item xs={12}>
          <TopBar
            context={topBarContext}
            advancedFeature={advancedFeature}
            setAdvancedFeature={setAdvancedFeature}
            currentUser={currentUser} // Truyền user xuống TopBar
            onLogout={handleLogout} // Truyền hàm đăng xuất xuống TopBar
          />
        </Grid>

        <Grid item xs={12}>
          <div className="main-topbar-buffer" />
        </Grid>

        {/* Sidebar: YÊU CẦU ĐỀ BÀI CHỈ HIỆN KHI ĐÃ ĐĂNG NHẬP */}
        {currentUser && (
          <Grid item sm={3} xs={12}>
            <Paper className="main-grid-item">
              <UserList />
            </Paper>
          </Grid>
        )}

        {/* Main Content: Mở rộng full màn hình nếu chưa đăng nhập */}
        <Grid item sm={currentUser ? 9 : 12} xs={12}>
          <Paper className="main-grid-item">
            <Routes>
              {/* === LUỒNG 1: NẾU CHƯA ĐĂNG NHẬP === */}
              {!currentUser ? (
                <>
                  <Route
                    path="/login"
                    element={
                      <LoginRegister onLoginSuccess={handleLoginSuccess} />
                    }
                  />
                  {/* Gõ bất kỳ link nào cũng tự động bị đẩy về trang Login */}
                  <Route path="*" element={<Navigate to="/login" replace />} />
                </>
              ) : (
                /* === LUỒNG 2: NẾU ĐÃ ĐĂNG NHẬP (MỞ KHÓA TÍNH NĂNG) === */
                <>
                  <Route
                    path="/users/:userId"
                    element={<UserDetail setTopBarContext={setTopBarContext} />}
                  />
                  <Route
                    path="/photos/:userId"
                    element={
                      <UserPhotos
                        advancedFeature={advancedFeature}
                        setTopBarContext={setTopBarContext}
                      />
                    }
                  />
                  <Route
                    path="/photos/:userId/:photoId"
                    element={
                      <UserPhotos
                        advancedFeature={advancedFeature}
                        setTopBarContext={setTopBarContext}
                      />
                    }
                  />
                  <Route path="/users" element={<UserList />} />

                  {/* Đã đăng nhập mà cố tình vào /login thì đẩy về trang chủ */}
                  <Route
                    path="/login"
                    element={
                      <Navigate to={`/users/${currentUser._id}`} replace />
                    }
                  />
                  <Route path="/" element={<Navigate to="/users" replace />} />
                  <Route
                    path="*"
                    element={<div>404 - Không tìm thấy trang</div>}
                  />
                </>
              )}
            </Routes>
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
};

export default App;
