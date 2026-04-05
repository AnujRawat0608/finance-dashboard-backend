const Joi = require('joi');
const { ROLES, USER_STATUS } = require('../../utils/constants');

const createUserSchema = Joi.object({
  email:     Joi.string().email().required(),
  password:  Joi.string().min(6).required(),
  full_name: Joi.string().min(2).max(100).required(),
  role:      Joi.string().valid(...Object.values(ROLES)).default('viewer'),
});

const updateUserSchema = Joi.object({
  full_name: Joi.string().min(2).max(100),
  role:      Joi.string().valid(...Object.values(ROLES)),
}).min(1);

const updateStatusSchema = Joi.object({
  status: Joi.string().valid(...Object.values(USER_STATUS)).required(),
});

module.exports = { createUserSchema, updateUserSchema, updateStatusSchema };