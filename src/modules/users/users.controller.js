const usersService = require('./users.service');
const { success } = require('../../utils/response');

const getAllUsers = async (req, res) => {
  const users = await usersService.getAllUsers();
  return success(res, users);
};

const getUserById = async (req, res) => {
  const user = await usersService.getUserById(req.params.id);
  return success(res, user);
};

const createUser = async (req, res) => {
  const user = await usersService.createUser(req.body);
  return success(res, user, 'User created successfully', 201);
};

const updateUser = async (req, res) => {
  const user = await usersService.updateUser(req.params.id, req.body);
  return success(res, user, 'User updated successfully');
};

const updateUserStatus = async (req, res) => {
  const user = await usersService.updateUserStatus(req.params.id, req.body.status);
  return success(res, user, 'User status updated');
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, updateUserStatus };