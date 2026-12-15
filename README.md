# Bài tập Fullstack – Quản lý Người dùng & Phân quyền RBAC (IT4409)

- **Sinh viên:** Nguyễn Tuấn Anh
- **MSSV:** `20235264`
- **Lớp / Mã lớp:** `IT4409 - 172920`
- **Email:** `anh.nt235264@sis.hust.edu.vn`
- **Frontend Online (GitHub Pages):** https://tuananhng154-web.github.io/Fullstack_RBAC/
- **Backend Base URL (Render):** https://fullstack-rbac-api-20235264.onrender.com/api/v1

---

## 1. Cấu trúc thư mục

```text
rbac-app/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   ├── seed.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Permission.js
│   │   ├── Role.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── permissions.js
│   │   ├── roles.js
│   │   └── users.js
│   └── utils/
│       ├── http.js
│       └── rbac.js
├── frontend/
│   └── index.html
└── postman/
    └── RBAC-Collection.json
```

---

## 2. Chạy ở Local

### Bước 1: Tạo `backend/.env`
Copy `backend/.env.example` thành `backend/.env` và điền `MONGODB_URI` + `JWT_SECRET` của bạn:

```env
PORT=3001
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/it4409_rbac
JWT_SECRET=<chuoi-ngau-nhien-dai>
ACCESS_TOKEN_TTL=3600
CORS_ORIGINS=http://127.0.0.1:5500,http://localhost:5500,https://tuananhng154-web.github.io
```

### Bước 2: Seed dữ liệu & chạy Backend
```bash
cd backend
npm install
npm run seed
npm start
```
Backend chạy tại `http://localhost:3001/api/v1`.

### Bước 3: Chạy Frontend
Mở `frontend/index.html` bằng **VS Code Live Server** (`http://127.0.0.1:5500/frontend/index.html`) — **không** mở trực tiếp qua `file://`.

---

## 3. Tài khoản seed sẵn

| Vai trò | Email | Mật khẩu | Ghi chú |
|---|---|---|---|
| `super-admin` | `anh.nt235264@sis.hust.edu.vn` | `Admin@2026` | Bản thân (dòng đầu tiên — Nhóm 4) |
| `user-manager` | `tuan.hm235100@sis.hust.edu.vn` | `Manager@2026` | Hoàng Minh Tuấn (Nhóm 4 BTL) |
| `auditor` | `khanh.ct235101@sis.hust.edu.vn` | `Auditor@2026` | Chu Tuấn Khanh (Nhóm 4 BTL) |
| `tro-giang` *(custom)* | `thang.vq235102@sis.hust.edu.vn` | `User@2026` | Vũ Quang Thắng (Nhóm 4 BTL — vai trò tự tạo) |
| `member` (locked) | `khanh.nq235110@sis.hust.edu.vn` | `User@2026` | Tài khoản bị khóa để test 403 |
| `super-admin` (GV) | `gv.admin@sis.hust.edu.vn` | `GvAdmin@2026` | Tài khoản kiểm tra cho GV |
| `user-manager` (GV) | `gv.manager@sis.hust.edu.vn` | `GvManager@2026` | Tài khoản kiểm tra cho GV |
| `auditor` (GV) | `gv.auditor@sis.hust.edu.vn` | `GvAuditor@2026` | Tài khoản kiểm tra cho GV |
| `member` (GV) | `gv.member@sis.hust.edu.vn` | `GvMember@2026` | Tài khoản kiểm tra cho GV |

---

## 4. Triển khai Online

- **Backend (Render – Web Service Free):** https://fullstack-rbac-api-20235264.onrender.com (API Base URL: `/api/v1`, Health check: `/health`). Triển khai qua [render.yaml](render.yaml) (`Root Directory: backend`, `npm install` → `npm start`).
- **Frontend (GitHub Pages):** https://tuananhng154-web.github.io/Fullstack_RBAC/ — tự động deploy thư mục `frontend/` qua GitHub Actions ([.github/workflows/pages.yml](.github/workflows/pages.yml)). `frontend/index.html` tự nhận diện `localhost`/`127.0.0.1` cho môi trường local và tự gọi URL Render khi chạy online.
- **Database (MongoDB Atlas – M0 Free, AWS Singapore `ap-southeast-1`):** Database `it4409_rbac` với 3 collection `permissions`, `roles`, `users`.

---

## 5. Kiểm thử Postman (`T01`–`T24`)

1. Import file `postman/RBAC-Collection.json` vào Postman.
2. Kiểm tra biến `baseUrl` của collection (`http://localhost:3001/api/v1` cho local, hoặc đổi thành URL online khi test bản deploy).
3. Bấm **Run collection** để chạy tuần tự từ `00a`–`00e` đến `T01`–`T24`.

---

## 6. Ghi chú điền Báo cáo (`Ex3-RBAC-MaSV-HoTenSV.docx`)

- **Mục 1.2**: Điền 4 tài khoản `gv.*@sis.hust.edu.vn` ở bảng trên.
- **Mục 4.3 (Bản đồ endpoint → mã nguồn)**:
  - `POST /auth/tokens`: `backend/routes/auth.js` (công khai)
  - `GET /me`: `backend/routes/auth.js` (đã đăng nhập - `authenticate`)
  - `GET /users`: `backend/routes/users.js` (`users:read`)
  - `POST /users`: `backend/routes/users.js` (`users:create`, kèm `roles:assign` nếu có `roleIds`)
  - `PATCH /users/:userId`: `backend/routes/users.js` (`users:update`)
  - `DELETE /users/:userId`: `backend/routes/users.js` (`users:delete`)
  - `PUT /users/:userId/roles/:roleId`: `backend/routes/users.js` (`roles:assign`)
  - `DELETE /users/:userId/roles/:roleId`: `backend/routes/users.js` (`roles:assign`)
  - `POST /roles`: `backend/routes/roles.js` (`roles:create`)
  - `PUT /roles/:roleId/permissions`: `backend/routes/roles.js` (`roles:update`)
  - `DELETE /roles/:roleId`: `backend/routes/roles.js` (`roles:delete`)
- **Mục 6 & 7**: Chụp đủ các ảnh `S00`–`S19` trực tiếp trên bản deploy online (nhớ che bớt token, không lộ `MONGODB_URI`/`JWT_SECRET`).
- **Mục 8**: Tự trả lời 10 câu phân tích dựa trên code thực tế, commit hash trên GitHub và ảnh chụp thực nghiệm của bạn.
- Xuất báo cáo PDF đặt tên `20235264_NguyenTuanAnh_Ex4_RBAC.pdf` (và xóa mục *Hướng dẫn sử dụng template* ở đầu file mẫu trước khi xuất).
