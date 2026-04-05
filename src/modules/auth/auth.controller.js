const authService = require('./auth.service');
const { success } = require('../../utils/response');

const login = async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  return success(res, result, 'Login successful');
};

const logout = async (req, res) => {
  await authService.logout();
  return success(res, null, 'Logged out successfully');
};

module.exports = { login, logout };