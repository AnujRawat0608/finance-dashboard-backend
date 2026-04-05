const express = require('express');
const router = express.Router();
const authenticate = require('../../middleware/authenticate');
const authorize    = require('../../middleware/authorize');
const ctrl = require('./dashboard.controller');

router.use(authenticate);

router.get('/summary',      authorize('dashboard:summary'),  ctrl.getSummary);
router.get('/recent',       authorize('dashboard:summary'),  ctrl.getRecentActivity);

router.get('/by-category',  authorize('dashboard:advanced'), ctrl.getByCategory);
router.get('/trends',       authorize('dashboard:advanced'), ctrl.getTrends);

module.exports = router;