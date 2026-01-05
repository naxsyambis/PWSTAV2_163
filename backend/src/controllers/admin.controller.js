const adminService = require('../services/admin.service');

exports.getUsers = async (req, res) => {
  const users = await adminService.getAllUsers();
  res.json(users);
};

exports.deleteUser = async (req, res) => {
  try {
    await adminService.deleteUser(
      req.params.id,
      req.user.id
    );
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
