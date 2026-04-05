const express = require('express');
const router = express.Router();
const Joi = require('joi');
const validate = require('../../middleware/validate');
const authenticate = require('../../middleware/authenticate');
const { login, logout } = require('./auth.controller');

const loginSchema = Joi.object({
  email:    Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

router.post('/login',  validate(loginSchema), login);
router.post('/logout', authenticate, logout);

module.exports = router;