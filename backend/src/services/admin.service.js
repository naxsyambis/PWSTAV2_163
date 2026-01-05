const userRepo = require('../repositories/user.repository');

exports.getAllUsers = async () => {
  return userRepo.findAll();
};

exports.deleteUser = async (id, currentAdminId) => {
  if (parseInt(id) === currentAdminId) {
    throw new Error('Admin cannot delete itself');
  }
  await userRepo.deleteById(id);
};
