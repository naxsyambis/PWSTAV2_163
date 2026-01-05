const authService = require('../services/auth.service');

exports.register = async (req, res) => {
  try {
    await authService.register(req.body);
    res.json({ message: 'Register success' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const token = await authService.login(
      req.body.email,
      req.body.password
    );
    res.json({ token });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
