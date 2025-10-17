# 🏥 Hệ thống Quản Lý Phòng Khám

Hệ thống gồm **backend (NodeJS + Express + Sequelize)** và **frontend (ReactJS)**.

> **CSDL sử dụng:** **MySQL** (qua **Sequelize**).  
> Cấu hình tại `NodeJS/src/config/config.json` và mô-đun kết nối ở `NodeJS/src/config/connectDB.js`.

---

## 📦 Cấu trúc thư mục

```
├── NodeJS/                    # Backend (API)
│   ├── src/
│   │   ├── config/
│   │   │   ├── config.json    # Cấu hình Sequelize (MySQL)
│   │   │   └── connectDB.js   # Kết nối Sequelize
│   │   ├── controllers/       # Logic nghiệp vụ
│   │   ├── migrations/        # Sequelize migrations
│   │   ├── models/            # Sequelize models
│   │   ├── route/web.js       # Khai báo routes/API
│   │   ├── seeders/           # Dữ liệu mẫu (seeders)
│   │   └── server.js          # Khởi động server
│   ├── .sequelizerc           # Trỏ đường dẫn cấu hình Sequelize
│   └── package.json
│
└── ReactJS/                   # Frontend (UI)
    ├── src/
    ├── public/
    ├── .env.example           # Mẫu ENV cho FE
    └── package.json
```

---

## 🚀 Tính năng chính (tiêu biểu)
- 👤 **User/Auth**: đăng nhập, quản trị người dùng (`/api/login`, `/api/get-all-users`, ...)
- 👨‍⚕️ **Bác sĩ**: hồ sơ, lịch làm việc, thông tin bổ sung (`/api/get-all-doctors`, `/api/bulk-create-schedule`, ...)
- 🧑‍🦽 **Bệnh nhân / Lịch hẹn**: đặt lịch, xác nhận, xử lý hàng đợi khám (`/api/appointments`, `/api/waitlist`, ...)
- 🏥 **Phòng khám / Chuyên khoa**: danh mục, chi tiết (`/api/get-clinic`, `/api/get-detail-clinic-by-id`, ...)
- 🧪 **Triage**: phân loại ban đầu (`/api/triage`)

> Xem đầy đủ endpoint trong `NodeJS/src/route/web.js`.

---

## 🧰 Công nghệ
**Backend:** NodeJS, Express, Sequelize, MySQL, dotenv, JWT (trong services), bcryptjs, nodemailer, EJS (view demo).  
**Frontend:** React 17, React Router (qua cấu trúc pages), Axios, Bootstrap 4, SCSS, Moment, Lodash.  

---

## ⚙️ Thiết lập nhanh (local)

### 1) Yêu cầu
- NodeJS >= 14, NPM >= 6
- **MySQL** >= 5.7 / 8.0
- (Tuỳ chọn) `sequelize-cli` cài global: `npm i -g sequelize-cli`

### 2) Clone & cài đặt
```bash
git clone https://github.com/quyetthangk4/bookingClinic
cd bookingClinic

# Backend
cd NodeJS
npm install

# Frontend
cd ../ReactJS
npm install
```

### 3) Cấu hình **Backend** (`NodeJS`)
1. Tạo file `.env` trong `NodeJS/` (tham khảo `.env.example` nếu có). Ví dụ:
   ```env
   PORT=8060
   NODE_ENV=development
   URL_REACT=http://localhost:3000
   MAX_NUMBER_SCHEDULE=10
   EMAIL_APP=your_email@gmail.com
   EMAIL_APP_PASSWORD=your_app_password
   ```

2. Cập nhật `src/config/config.json` (mặc định DB `dbtest`, user `root`, không mật khẩu):
   ```json
   {
     "development": {
       "username": "root",
       "password": null,
       "database": "dbtest",
       "host": "127.0.0.1",
       "dialect": "mysql",
       "logging": false,
       "query": { "raw": true },
       "timezone": "+07:00"
     }
   }
   ```
   - Bạn có thể đổi `database`, `username`, `password` theo máy của bạn.

3. Tạo database (nếu khác `dbtest`):
   ```sql
   CREATE DATABASE clinicdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
   rồi đổi `database` trong `config.json` thành `clinicdb`.

4. Chạy **migrations** và **seed**:
   ```bash
   cd NodeJS
   npx sequelize-cli db:migrate
   npx sequelize-cli db:seed:all
   ```

5. Chạy server:
   ```bash
   npm start
   # Mặc định chạy tại: http://localhost:8060
   ```

### 4) Cấu hình **Frontend** (`ReactJS`)
1. Tạo file `.env` trong `ReactJS/` (xem `.env.example`):
   ```env
   PORT=3000
   NODE_ENV=development
   REACT_APP_BACKEND_URL=http://localhost:8060
   REACT_APP_ROUTER_BASE_NAME=
   ```

2. Chạy FE:
   ```bash
   cd ReactJS
   npm start
   # FE chạy tại: http://localhost:3000
   ```

> CORS đã whitelist mặc định cho `http://localhost:3000`, `http://localhost:8060`, `http://localhost:5173`, `http://localhost:4173`. Có thể điều chỉnh thêm qua biến `URL_REACT` trong `.env` (backend).

---

## 🔐 Bảo mật & Mẹo triển khai
- **Không commit** các thông tin nhạy cảm (.env, `EMAIL_APP_PASSWORD`, …).  
- Tạo App Password riêng nếu dùng Gmail + 2FA cho `nodemailer`.
- Khi deploy, cập nhật **ENV** tương ứng và cấu hình **CORS** chuẩn domain sản xuất.
- Dùng `pm2` hoặc dịch vụ tương đương để chạy backend trong môi trường production.

---

## 🧪 Một số API tiêu biểu
```http
POST   /api/login
GET    /api/get-all-users
POST   /api/create-new-user
PUT    /api/edit-user
DELETE /api/delete-user
GET    /api/allcode

GET    /api/get-all-doctors
POST   /api/bulk-create-schedule
GET    /api/get-schedule-doctor-by-date
GET    /api/get-extra-infor-doctor-by-id
GET    /api/get-profile-doctor-by-id

GET    /api/get-clinic
GET    /api/get-detail-clinic-by-id

GET    /api/waitlist
POST   /api/waitlist/serve

POST   /api/triage
```
> Tham khảo thêm trong `NodeJS/src/route/web.js` để nắm tham số query/body cụ thể.

---

## 🧭 Scripts hữu ích
**Backend (NodeJS)**
```json
"start": "nodemon --exec babel-node src/server.js"
```
**Frontend (ReactJS/server phụ trợ tĩnh)**
 **Nếu deploy FE tĩnh có thư mục server/:**
```json
"start": "node index.js"
```

---

## 📄 Giấy phép
Phát hành theo **MIT License**.

---

## 👤 Tác giả
- **QThang** — full-stack (NodeJS/React)

