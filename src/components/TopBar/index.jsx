import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import fetchModel from "../../lib/fetchModelData"; // Thêm dòng này để gọi API

function TopBar({ currentUser, onLogout, topBarContext }) {
  
  // Hàm xử lý khi người dùng chọn file ảnh
  const handlePhotoUpload = async (e) => {
    e.preventDefault();
    const file = e.target.files[0];
    if (!file) return;

    // Sử dụng FormData để đóng gói file ảnh
    const formData = new FormData();
    // 'uploadedphoto' phải khớp 100% với tên cấu hình multer ở Backend
    formData.append("uploadedphoto", file); 

    try {
      await fetchModel("/photos/new", {
        method: "POST",
        data: formData,
      });
      alert("Upload ảnh thành công! Hãy vào trang cá nhân của bạn để xem.");
      
      // Xóa file đã chọn để có thể tiếp tục upload file cùng tên (nếu cần)
      e.target.value = null; 
      
    } catch (err) {
      console.error("Lỗi upload:", err);
      alert("Lỗi khi tải ảnh lên. Vui lòng thử lại!");
    }
  };

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar style={{ display: "flex", justifyContent: "space-between" }}>
        {/* Cột trái: Lời chào hoặc Yêu cầu đăng nhập */}
        <Typography variant="h6" color="inherit">
          {currentUser ? `Hi ${currentUser.first_name}` : "Please Login"}
        </Typography>

        {/* Cột giữa: Hiển thị ngữ cảnh trang */}
        <Typography variant="h6" color="inherit">
          {topBarContext || "Photo Sharing App"}
        </Typography>

        {/* Cột phải: Các nút tính năng (Chỉ hiện khi đã có currentUser) */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          {currentUser && (
            <>
              {/* NÚT UPLOAD ẢNH (Bị ẩn thẻ input, hiển thị bằng thẻ label bọc Button) */}
              <input
                type="file"
                accept="image/*"
                id="photo-upload-input"
                style={{ display: "none" }}
                onChange={handlePhotoUpload}
              />
              <label htmlFor="photo-upload-input">
                <Button 
                  component="span" 
                  variant="contained" 
                  color="success" 
                  sx={{ mr: 2, fontWeight: "bold" }}
                >
                  Add Photo
                </Button>
              </label>

              {/* NÚT LOGOUT */}
              <Button
                color="inherit"
                onClick={onLogout}
                sx={{
                  fontWeight: "bold",
                  border: "1px solid white",
                  borderRadius: 1,
                }}
              >
                Logout
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;