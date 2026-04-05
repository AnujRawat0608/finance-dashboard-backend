const express = require('express');
const router = express.Router();  // router is defined here
const authenticate = require('../../middleware/authenticate');
const authorize    = require('../../middleware/authorize');
const validate     = require('../../middleware/validate');
const { createUserSchema, updateUserSchema, updateStatusSchema } = require('./users.validation');
const ctrl = require('./users.controller');

console.log('users router loaded');

router.use((req, res, next) => {
  console.log('users route hit:', req.method, req.path);
  next();
});

router.use(authenticate);
router.use(authorize('users:manage'));

router.get('/',             ctrl.getAllUsers);
router.get('/:id',          ctrl.getUserById);
router.post('/',            validate(createUserSchema),  ctrl.createUser);
router.patch('/:id',        validate(updateUserSchema),  ctrl.updateUser);
router.patch('/:id/status', validate(updateStatusSchema),ctrl.updateUserStatus);

module.exports = router;