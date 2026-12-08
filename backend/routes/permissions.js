const express = require("express");
const Permission = require("../models/Permission");
const { authenticate, requirePermission } = require("../middleware/auth");
const { fail, detail, permissionView } = require("../utils/http");

const router = express.Router();
router.use(authenticate);

// P1: GET /permissions - Danh mục quyền
router.get("/", requirePermission("permissions:read"), async (req, res) => {
  const filter = {};
  if (req.query.resource !== undefined) {
    if (typeof req.query.resource !== "string" || !req.query.resource.trim()) {
      return fail(res, 400, "INVALID_QUERY_PARAMETER", "Tham số truy vấn không hợp lệ.", [
        detail("resource", "INVALID_VALUE", "resource phải là chuỗi không rỗng."),
      ]);
    }
    filter.resource = req.query.resource.trim();
  }
  const items = await Permission.find(filter).sort({ resource: 1, code: 1 });
  res.json({ data: items.map(permissionView), meta: { totalItems: items.length } });
});

module.exports = router;
