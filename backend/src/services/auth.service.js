const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRepo = require('../repositories/user.repository');

exports.register = async (data) => {
  const existing = await userRepo.findByEmail(data.email);
  if (existing) throw new Error('Email already used');

  const hashedPassword = await bcrypt.hash(data.password, 10);

  await userRepo.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    role: data.role
  });
};

exports.login = async (email, password) => {
  const user = await userRepo.findByEmail(email);
  if (!user) throw new Error('User not found');

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error('Wrong password');

  return jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};
