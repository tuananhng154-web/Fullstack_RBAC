# BÁO CÁO CÁ NHÂN
**BÀI TẬP FULLSTACK – QUẢN LÝ NGƯỜI DÙNG VÀ PHÂN QUYỀN RBAC**
**Học phần:** Công nghệ Web và Dịch vụ trực tuyến (IT4409)

| Thông tin | Nội dung |
|---|---|
| Họ và tên | Nguyễn Tuấn Anh |
| MSSV | 20235264 |
| Lớp / Mã lớp học | `[Điền lớp / mã lớp]` |
| Email sinh viên | `anh.nt235264@sis.hust.edu.vn` |
| Nhóm BTL (nếu có) | `[Điền tên nhóm & thành viên]` |
| Giảng viên | `[Điền tên giảng viên]` |
| Ngày nộp | `[dd/mm/yyyy]` |

---

## 1. Thông tin nộp bài

### 1.1. Đường dẫn
| Hạng mục | Đường dẫn | Ghi chú |
|---|---|---|
| Repo GitHub | `[Điền link repo GitHub sau khi push]` | Không chứa `node_modules`, `.env` |
| Commit được chấm | `[Điền full hash sau commit cuối]` | |
| Frontend URL (online) | `https://taniot.page.gd` | Host tĩnh |
| Backend Base URL (online) | `[Điền URL Render/Railway + /api/v1]` | Node.js + Express |
| Postman Collection | `postman/RBAC-Collection.json` | Chứa đủ `T01`–`T24` |

### 1.2. Tài khoản để giảng viên kiểm tra trên bản online
*(Giữ nguyên đến khi chấm xong)*

| Vai trò | Email | Mật khẩu |
|---|---|---|
| `super-admin` | `gv.admin@sis.hust.edu.vn` | `GvAdmin@2026` |
| `user-manager` | `gv.manager@sis.hust.edu.vn` | `GvManager@2026` |
| `auditor` | `gv.auditor@sis.hust.edu.vn` | `GvAuditor@2026` |
| `member` | `gv.member@sis.hust.edu.vn` | `GvMember@2026` |

### 1.3. Môi trường
| Thành phần | Phiên bản / Dịch vụ |
|---|---|
| Node.js | `v24.22.0` |
| Express / Mongoose | Express `^5.1.0`, Mongoose `^8.12.1` |
| CSDL | MongoDB Atlas (database `it4409_rbac`) |
| Backend host | `[Render / Railway / ...]` |
| Frontend host | `taniot.page.gd` |

---

## 2. Tổng quan kết quả

### 2.1. Bảng hoàn thành chức năng
| # | Chức năng | Trạng thái | Ghi chú |
|---|---|---|---|
| 1 | `POST /auth/tokens`, `GET /me` | Hoàn thành | Trả JWT chỉ chứa `sub`; chặn `locked` với `403 ACCOUNT_LOCKED` |
| 2 | Middleware `authenticate`, `requirePermission` ở mọi endpoint | Hoàn thành | Tra quyền lại từ DB ở mỗi request (BR-07) |
| 3 | `GET /users` (tìm kiếm, lọc trạng thái/vai trò, sort, phân trang) | Hoàn thành | Dùng `escapeRegex` + `Promise.all` |
| 4 | `POST /users` (allow-list, mật khẩu mạnh, role mặc định, chống leo thang) | Hoàn thành | Validate `roleIds`, mặc định `member` |
| 5 | `PATCH /users/:userId` (sửa một phần, khóa/mở khóa, BR-03, BR-04) | Hoàn thành | Chỉ cập nhật trường có trong body |
| 6 | `DELETE /users/:userId` (xóa mềm) | Hoàn thành | Đặt `status = "deleted"` |
| 7 | Gán / gỡ vai trò (idempotent, chống leo thang) | Hoàn thành | `$addToSet` / `$pull` |
| 8 | CRUD vai trò, thay bộ quyền, BR-05, BR-06 | Hoàn thành | Chặn xóa/đổi quyền role hệ thống, chặn xóa role đang dùng |
| 9 | `GET /permissions`, `GET /roles/:roleId/permissions` | Hoàn thành | Sắp xếp theo `resource`, `code` |
| 10 | Định dạng lỗi & mã trạng thái thống nhất | Hoàn thành | Không lộ stack trace |
| 11 | Frontend đăng nhập, Axios interceptor, xử lý 401 tập trung | Hoàn thành | Token lưu trong `sessionStorage` |
| 12 | Frontend hiển thị theo quyền (tab, nút) | Hoàn thành | Dựa trên `me.permissions` |
| 13 | Frontend trang Người dùng + Modal Thêm/Sửa + Modal Gán vai trò | Hoàn thành | `Promise.allSettled` khi gán/gỡ nhiều role |
| 14 | Frontend trang Vai trò + Modal Vai trò | Hoàn thành | Nhóm checkbox theo `resource`, gọi `reloadMe()` sau khi sửa |
| 15 | Responsive (`< 768px`) | Hoàn thành | Bảng cuộn ngang, modal 95%, nút ≥ 44×44px |
| 16 | Triển khai online (FE + BE + DB) | `[Cập nhật sau khi deploy]` | |
| 17 | Phần mở rộng: kiểm tra tình trạng dịch vụ `/health` | Hoàn thành | `GET /health` trả `200 { status: "ok" }` phục vụ healthcheck trên Render |

### 2.2. Tóm tắt
`[Viết tóm tắt 5–8 câu về kết quả đã đạt được, quy trình test và deploy của bạn]`

---

## 3. Quá trình phát triển

### 3.1. Nhật ký thực hiện
`[Điền bảng nhật ký tối thiểu 6 dòng kèm 7 ký tự đầu commit hash thật từ git log]`

### 3.2. Lịch sử commit
Chạy lệnh sau sau khi hoàn tất commit trên repo và dán kết quả vào báo cáo:
```bash
git log --oneline --date=short --pretty=format:"%h %ad %s"
```

### 3.3. Cấu trúc thư mục thực tế
```text
rbac-app/
├── .github/workflows/pages.yml
├── .gitignore
├── README.md
├── REPORT_DRAFT.md
├── render.yaml
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   ├── server.js
│   ├── middleware/auth.js
│   ├── models/{Permission.js, Role.js, User.js}
│   ├── routes/{auth.js, permissions.js, roles.js, users.js}
│   └── utils/{http.js, rbac.js}
├── frontend/
│   └── index.html
└── postman/
    └── RBAC-Collection.json
```

---

## 4. Kiến trúc và thiết kế đã hiện thực

### 4.1. Sơ đồ triển khai
`[Chèn Hình S00: vẽ sơ đồ Trình duyệt <-> Frontend Host (taniot.page.gd) <-> Backend Host (Render/Railway) <-> MongoDB Atlas, ghi rõ giao thức HTTPS, preflight OPTIONS và CORS]`

### 4.2. Khác biệt so với đề bài
| # | Đặc tả trong đề | Bạn đã làm | Lý do |
|---|---|---|---|
| 1 | `server.js` khởi động dùng `mongoose.connect(...).then(...)` | Viết lại hàm `async function start()` dùng `await` | Tuân thủ chặt yêu cầu không dùng `.then()` ở trang 4 |
| 2 | `seed.js` chỉ có khung mẫu tối thiểu | Thêm `createdAt` giảm dần & 4 tài khoản `gv.*` | Đảm bảo bản thân ở dòng đầu khi sort `-createdAt` và giảng viên có tài khoản test riêng |

### 4.3. Bản đồ endpoint → mã nguồn
| Endpoint | Vị trí trong mã nguồn | Permission kiểm tra |
|---|---|---|
| `POST /auth/tokens` | `backend/routes/auth.js:11-45` | Công khai |
| `GET /me` | `backend/routes/auth.js:47-49` | Đã đăng nhập (`authenticate`) |
| `GET /users` | `backend/routes/users.js:46-87` | `users:read` |
| `POST /users` | `backend/routes/users.js:90-167` | `users:create` (kèm `roles:assign` nếu có `roleIds`) |
| `PATCH /users/:userId` | `backend/routes/users.js:175-221` | `users:update` |
| `DELETE /users/:userId` | `backend/routes/users.js:224-240` | `users:delete` |
| `PUT /users/:userId/roles/:roleId` | `backend/routes/users.js:249-268` | `roles:assign` |
| `DELETE /users/:userId/roles/:roleId` | `backend/routes/users.js:271-307` | `roles:assign` |
| `POST /roles` | `backend/routes/roles.js:89-126` | `roles:create` |
| `PUT /roles/:roleId/permissions` | `backend/routes/roles.js:175-211` | `roles:update` |
| `DELETE /roles/:roleId` | `backend/routes/roles.js:152-163` | `roles:delete` |

---

## 5. Triển khai online

### 5.1. Lựa chọn nền tảng
`[Ghi rõ lý do chọn Render/Railway cho Backend, taniot.page.gd cho Frontend tĩnh, MongoDB Atlas cho DB]`

### 5.2. Biến môi trường trên host
| Tên biến | Mục đích | Giá trị ở local khác ở host thế nào? |
|---|---|---|
| `MONGODB_URI` | Chuỗi kết nối tới database `it4409_rbac` | Có thể dùng chung cluster Atlas hoặc tách database dev/prod |
| `JWT_SECRET` | Khóa bí mật ký và kiểm tra chữ ký JWT | Dùng chuỗi ngẫu nhiên riêng biệt trên host production |
| `CORS_ORIGINS` | Danh sách origin được phép gọi API | Local là `http://127.0.0.1:5500`; host thêm `https://taniot.page.gd` |

### 5.3. Các bước triển khai
- `[Chèn Hình S01: Dashboard host Backend đang chạy + commit hash]`
- `[Chèn Hình S02: MongoDB Atlas Network Access + collection users hiển thị passwordHash đã băm & mảng ObjectId roles]`

### 5.4 & 5.5. Sự cố triển khai & Số liệu đo trên bản online
`[Tự ghi lại sự cố thực tế (nếu có) và đo trên DevTools Network với Disable cache]`

---

## 6. Minh họa kết quả
Chụp trên bản online (thấy rõ thanh địa chỉ, che token/secret):
- `Hình S03`: Đăng nhập sai mật khẩu → lỗi đỏ + Network `POST /auth/tokens` trả `401`.
- `Hình S04`: Đăng nhập `super-admin` thành công (hiển thị tên + email + vai trò trên header).
- `Hình S05`: `user-manager` trên tab Người dùng (không có nút Xóa, có nút Vai trò, dòng bản thân disable Khóa).
- `Hình S06`: `member` đăng nhập (chỉ thấy tab Hồ sơ của tôi).
- `Hình S07`: Danh sách Người dùng với dữ liệu seed + lọc/tìm kiếm + phân trang.
- `Hình S08`: Modal Thêm người dùng hiển thị lỗi validation + lỗi `409` trùng email dưới ô Email.
- `Hình S09`: Modal Gán vai trò (role vượt quyền bị disabled + badge cập nhật sau khi lưu).
- `Hình S10`: Tab Vai trò (hiển thị role tự tạo, `userCount`) + Modal Sửa vai trò nhóm theo `resource`.
- `Hình S11`: Lỗi `409 ROLE_IN_USE` khi xóa vai trò đang dùng + DevTools response body.
- `Hình S12`: DevTools Network `PATCH`/`DELETE` cho thấy preflight `OPTIONS` + `Access-Control-Allow-*`.
- `Hình S13`: Header `Authorization: Bearer ...` (che phần lớn token).
- `Hình S14`: Giao diện responsive mobile (`< 768px`).

---

## 7. Kiểm thử

### 7.1. Kết quả Postman `T01`–`T24` trên bản online
- `[Chèn Hình S15: Postman Collection Runner chạy RBAC-Collection.json trên baseUrl online]`

| # | Kỳ vọng (theo đề) | Kết quả thực tế (mã + `error.code`) | Đạt? |
|---|---|---|---|
| T01–T24 | `[Điền kết quả sau khi chạy Runner trên bản online]` | | |

### 7.3. Kiểm thử bảo mật thủ công
- Chạy lệnh `fetch` trong Console khi đang đăng nhập bằng tài khoản `member` tới `POST <BACKEND_URL>/api/v1/users` → chụp `Hình S16` chứng minh Backend vẫn trả `403 FORBIDDEN`.

---

## 8. Phân tích và giải thích *(Sinh viên TỰ VIẾT)*
> **Lưu ý:** Theo quy định trong mẫu báo cáo, bạn **phải tự viết** toàn bộ 10 câu (Câu 1 → Câu 10) kèm `Hình S17`–`S19` và permalink commit thật để đảm bảo không vi phạm quy chế và trả lời được khi vấn đáp.

---

## 9. Khai báo sử dụng AI
| # | Công cụ | Mục đích | Nội dung hỏi (tóm tắt) | AI trả lời / gợi ý gì | Bạn đã kiểm chứng, chỉnh sửa gì | File / commit liên quan |
|---|---|---|---|---|---|---|
| 1 | Antigravity | Phân tích yêu cầu, hỗ trợ dựng khung Backend, Frontend & Postman test | Thống kê đầu mục bài tập, dựng API RBAC chuẩn spec, tạo bộ test Postman `T01`–`T24` | Sinh cấu trúc Express/Mongoose, React CDN, Axios interceptors, `RBAC-Collection.json` | Kiểm tra cú pháp bằng `node --check`, test local/online với MongoDB Atlas & Postman Runner | Toàn bộ `rbac-app/` |

---

## 10. Tự đánh giá và bài học
- `[Điền bảng tự chấm 10.1 và 3 bài học ở 10.2]`
- `[Ký cam kết cuối báo cáo]`
