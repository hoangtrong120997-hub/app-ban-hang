# Demo Giới Thiệu

Ứng dụng giới thiệu và quản lý sản phẩm full-stack, gồm REST API Express/Mongoose và giao diện React + Vite + Bootstrap 5.

## Yêu cầu

- Node.js 20 trở lên và npm
- MongoDB đang chạy cục bộ hoặc URI MongoDB có thể truy cập

## Cài đặt

Từ thư mục gốc dự án:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

Hoặc dùng lệnh gộp `npm run install:all` sau khi cài dependencies gốc.

## Cấu hình môi trường

Tạo `server/.env` từ `server/.env.example`, sau đó cấu hình `MONGO_URI`, `JWT_SECRET` và các giá trị phù hợp môi trường. Tạo `client/.env` từ `client/.env.example` nếu API không chạy tại `http://localhost:5000/api`.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/product_showcase
JWT_SECRET=replace-this-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Không dùng giá trị JWT mẫu trong môi trường production.

## Nạp dữ liệu mẫu

Đảm bảo MongoDB đang chạy, sau đó chạy tại thư mục gốc:

```bash
npm run seed
```

Tài khoản demo: `admin@example.com` / `123456`. Lệnh seed tạo/cập nhật tài khoản demo và thay thế danh sách sản phẩm bằng 6 sản phẩm mẫu.

## Chạy ứng dụng

Chạy server và client đồng thời từ thư mục gốc:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- REST API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health

Khởi chạy riêng từng phần:

```bash
npm run dev --prefix server
npm run dev --prefix client
```

Tạo bản build frontend:

```bash
npm run build --prefix client
```

## REST API

| Method | Endpoint | Quyền | Mô tả |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Tạo tài khoản và trả về JWT |
| POST | `/api/auth/login` | Public | Đăng nhập và trả về JWT |
| POST | `/api/auth/logout` | Public | Xác nhận đăng xuất (JWT stateless được xóa ở client) |
| GET | `/api/auth/me` | Protected | Lấy người dùng hiện tại |
| GET | `/api/products?search=&category=` | Public | Liệt kê, tìm kiếm và lọc sản phẩm |
| GET | `/api/products/:id` | Public | Chi tiết sản phẩm |
| POST | `/api/products` | Protected | Tạo sản phẩm |
| PUT | `/api/products/:id` | Protected | Cập nhật sản phẩm |
| DELETE | `/api/products/:id` | Protected | Xóa sản phẩm |

Gửi token cho route được bảo vệ qua header `Authorization: Bearer <token>`.
