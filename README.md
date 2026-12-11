# decaf

Hệ thống tra cứu pháp luật Việt Nam, gồm 3 ứng dụng độc lập chạy cùng nhau:

| Thư mục | Vai trò | Cổng mặc định |
| --- | --- | --- |
| [`decaf/`](./decaf) | Trang web công khai (tra cứu văn bản pháp luật) | `5174` (Vite dev) |
| [`CMS-decaf/`](./CMS-decaf) | Trang quản trị nội dung (CMS) — nhập/sửa/xóa văn bản, mục nhanh, nhận diện website | `5175` (Vite dev) |
| [`BE-decaf/my-node-app/`](./BE-decaf/my-node-app) | Backend API dùng chung (Express) — lưu dữ liệu, phục vụ cả site công khai lẫn CMS | `4790` |

Site công khai **không** còn CMS nhúng bên trong; CMS là một ứng dụng web riêng biệt, và cả hai đều đọc/ghi dữ liệu thông qua backend chung (`BE-decaf`). Nếu không kết nối được backend, site công khai sẽ tự dùng dữ liệu mẫu đi kèm (`decaf/src/data/law.js`) để vẫn hoạt động được.

## Chạy cục bộ

Mở 3 terminal, mỗi terminal chạy một lệnh:

```powershell
# 1) Backend API (bắt buộc chạy trước)
cd BE-decaf/my-node-app
npm install
npm start          # http://localhost:4790

# 2) Trang web công khai
cd decaf
npm install
npm run dev         # http://localhost:5174

# 3) Trang quản trị CMS
cd CMS-decaf
npm install
npm run dev         # http://localhost:5175
```

Cấu hình địa chỉ API/CMS qua biến môi trường (xem `.env.development` trong `decaf/` và `CMS-decaf/`):

- `VITE_API_URL` — địa chỉ backend (mặc định `http://localhost:4790`)
- `VITE_CMS_URL` — địa chỉ trang CMS, dùng để hiển thị liên kết "Quản trị CMS" trên site công khai (mặc định `http://localhost:5175`)
