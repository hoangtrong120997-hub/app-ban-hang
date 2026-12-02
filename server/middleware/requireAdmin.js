function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({
      message: 'Chỉ quản trị viên mới có quyền chỉnh sửa sản phẩm.'
    });
  }
  return next();
}

module.exports = requireAdmin;
