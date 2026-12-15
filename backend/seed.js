require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Permission = require("./models/Permission");
const Role = require("./models/Role");
const User = require("./models/User");

const PERMISSIONS = [
  ["users:read", "Xem danh sách và chi tiết người dùng"],
  ["users:create", "Tạo người dùng"],
  ["users:update", "Sửa thông tin, khóa/mở khóa người dùng"],
  ["users:delete", "Xóa người dùng"],
  ["roles:read", "Xem role và quyền của role"],
  ["roles:create", "Tạo role"],
  ["roles:update", "Sửa role, thay bộ quyền của role"],
  ["roles:delete", "Xóa role"],
  ["roles:assign", "Gán / gỡ role cho người dùng"],
  ["permissions:read", "Xem danh mục quyền"],
].map(([code, description]) => ({
  code,
  resource: code.split(":")[0],
  action: code.split(":")[1],
  description,
}));

const ROLES = [
  {
    code: "super-admin",
    name: "Quản trị viên tối cao",
    description: "Toàn quyền quản trị hệ thống, người dùng và phân quyền",
    isSystem: true,
    permissions: PERMISSIONS.map((p) => p.code),
  },
  {
    code: "user-manager",
    name: "Quản lý người dùng",
    description: "Quản lý danh sách, thông tin và gán vai trò cho người dùng",
    isSystem: true,
    permissions: [
      "users:read",
      "users:create",
      "users:update",
      "roles:read",
      "roles:assign",
      "permissions:read",
    ],
  },
  {
    code: "auditor",
    name: "Kiểm toán viên",
    description: "Chỉ xem danh sách người dùng, vai trò và danh mục quyền",
    isSystem: true,
    permissions: ["users:read", "roles:read", "permissions:read"],
  },
  {
    code: "member",
    name: "Thành viên",
    description: "Người dùng thông thường, chỉ xem hồ sơ cá nhân",
    isSystem: true,
    permissions: [],
  },
  {
    code: "tro-giang",
    name: "Trợ giảng",
    description: "Vai trò tự tạo: hỗ trợ xem danh sách người dùng và vai trò",
    isSystem: false,
    permissions: ["users:read", "roles:read"],
  },
];

// Dữ liệu seed thực tế (bản thân ở vị trí đầu tiên)
const USERS = [
  {
    email: "anh.nt235264@sis.hust.edu.vn",
    fullName: "Nguyễn Tuấn Anh",
    phone: "+84912352640",
    password: "Admin@2026",
    roles: ["super-admin"],
  },
  {
    email: "thang.nv235100@sis.hust.edu.vn",
    fullName: "Nguyễn Văn Thắng",
    phone: "+84912000101",
    password: "Manager@2026",
    roles: ["user-manager"],
  },
  {
    email: "tuan.lm235101@sis.hust.edu.vn",
    fullName: "Lê Minh Tuấn",
    phone: "+84912000102",
    password: "Auditor@2026",
    roles: ["auditor"],
  },
  {
    email: "minh.hq235102@sis.hust.edu.vn",
    fullName: "Hoàng Quang Minh",
    phone: "+84912000103",
    password: "User@2026",
    roles: ["tro-giang"],
  },
  {
    email: "an.nguyen235104@sis.hust.edu.vn",
    fullName: "Nguyễn Văn An",
    phone: "+84912000104",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "binh.tt235105@sis.hust.edu.vn",
    fullName: "Trần Thị Bình",
    phone: "+84912000105",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "cuong.pd235106@sis.hust.edu.vn",
    fullName: "Phạm Đức Cường",
    phone: "+84912000106",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "dung.vt235107@sis.hust.edu.vn",
    fullName: "Vũ Thị Dung",
    phone: "+84912000107",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "giang.dh235108@sis.hust.edu.vn",
    fullName: "Đỗ Hoàng Giang",
    phone: "+84912000108",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "ha.bt235109@sis.hust.edu.vn",
    fullName: "Bùi Thu Hà",
    phone: "+84912000109",
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "khanh.nq235110@sis.hust.edu.vn",
    fullName: "Ngô Quốc Khánh",
    phone: "+84912000110",
    password: "User@2026",
    status: "locked",
    roles: ["member"],
  },
  {
    email: "lan.dt235111@sis.hust.edu.vn",
    fullName: "Đinh Thị Lan",
    phone: null,
    password: "User@2026",
    roles: ["member"],
  },
  {
    email: "gv.admin@sis.hust.edu.vn",
    fullName: "Giảng viên Admin",
    phone: null,
    password: "GvAdmin@2026",
    roles: ["super-admin"],
  },
  {
    email: "gv.manager@sis.hust.edu.vn",
    fullName: "Giảng viên Manager",
    phone: null,
    password: "GvManager@2026",
    roles: ["user-manager"],
  },
  {
    email: "gv.auditor@sis.hust.edu.vn",
    fullName: "Giảng viên Auditor",
    phone: null,
    password: "GvAuditor@2026",
    roles: ["auditor"],
  },
  {
    email: "gv.member@sis.hust.edu.vn",
    fullName: "Giảng viên Member",
    phone: null,
    password: "GvMember@2026",
    roles: ["member"],
  },
];

async function runSeed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Promise.all([
      Permission.deleteMany({}),
      Role.deleteMany({}),
      User.deleteMany({}),
    ]);
    await Promise.all([Permission.init(), Role.init(), User.init()]);

    await Permission.insertMany(PERMISSIONS);
    const roles = await Role.insertMany(ROLES);
    const roleId = Object.fromEntries(roles.map((r) => [r.code, r._id]));

    // Tạo timestamp giảm dần từ user đầu tiên để khi GET /users?sort=-createdAt bản thân đứng đầu
    const baseTime = Date.now();
    for (let i = 0; i < USERS.length; i++) {
      const u = USERS[i];
      const ts = new Date(baseTime - i * 1000);
      await User.create({
        email: u.email,
        fullName: u.fullName,
        phone: u.phone ?? null,
        passwordHash: await bcrypt.hash(u.password, 10),
        status: u.status || "active",
        roles: u.roles.map((code) => roleId[code]),
        createdAt: ts,
        updatedAt: ts,
      });
    }

    console.log(
      `Đã tạo ${PERMISSIONS.length} quyền, ${roles.length} role, ${USERS.length} người dùng.`
    );
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();
