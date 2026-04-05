const dashboardService = require('./dashboard.service');
const { success } = require('../../utils/response');

const getSummary = async (req, res) => {
  const data = await dashboardService.getSummary(req.user);
  return success(res, data);
};

const getByCategory = async (req, res) => {
  const data = await dashboardService.getByCategory(req.user);
  return success(res, data);
};

const getTrends = async (req, res) => {
  const period = ['monthly', 'weekly'].includes(req.query.period)
    ? req.query.period
    : 'monthly';
  const data = await dashboardService.getTrends(req.user, period);
  return success(res, data);
};

const getRecentActivity = async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const data = await dashboardService.getRecentActivity(req.user, Math.min(limit, 50));
  return success(res, data);
};

module.exports = { getSummary, getByCategory, getTrends, getRecentActivity };