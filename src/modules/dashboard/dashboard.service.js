const { supabaseAdmin } = require('../../config/supabase');
const { ROLES } = require('../../utils/constants');

const baseQuery = (user) => {
  let q = supabaseAdmin
    .from('financial_records')
    .select('amount, type, category, record_date')
    .eq('is_deleted', false);

  if (user.role === ROLES.VIEWER) {
    q = q.eq('user_id', user.id);
  }
  return q;
};

const getSummary = async (user) => {
  const { data, error } = await baseQuery(user);
  if (error) throw error;

  let totalIncome = 0;
  let totalExpenses = 0;

  data.forEach(({ amount, type }) => {
    const val = parseFloat(amount);
    if (type === 'income')  totalIncome   += val;
    if (type === 'expense') totalExpenses += val;
  });

  return {
    total_income:   parseFloat(totalIncome.toFixed(2)),
    total_expenses: parseFloat(totalExpenses.toFixed(2)),
    net_balance:    parseFloat((totalIncome - totalExpenses).toFixed(2)),
    record_count:   data.length,
  };
};

const getByCategory = async (user) => {
  const { data, error } = await baseQuery(user);
  if (error) throw error;

  const map = {};
  data.forEach(({ amount, type, category }) => {
    if (!map[category]) map[category] = { category, income: 0, expense: 0, net: 0 };
    const val = parseFloat(amount);
    if (type === 'income')  map[category].income  += val;
    if (type === 'expense') map[category].expense += val;
    map[category].net = map[category].income - map[category].expense;
  });

  return Object.values(map)
    .map(c => ({
      ...c,
      income:  parseFloat(c.income.toFixed(2)),
      expense: parseFloat(c.expense.toFixed(2)),
      net:     parseFloat(c.net.toFixed(2)),
    }))
    .sort((a, b) => Math.abs(b.net) - Math.abs(a.net));
};

const getTrends = async (user, period = 'monthly') => {
  const { data, error } = await baseQuery(user);
  if (error) throw error;

  const map = {};
  data.forEach(({ amount, type, record_date }) => {
    const d = new Date(record_date);
    let key;
    if (period === 'weekly') {
      const startOfYear = new Date(d.getFullYear(), 0, 1);
      const week = Math.ceil(((d - startOfYear) / 86400000 + startOfYear.getDay() + 1) / 7);
      key = `${d.getFullYear()}-W${String(week).padStart(2, '0')}`;
    } else {
      key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    }

    if (!map[key]) map[key] = { period: key, income: 0, expense: 0, net: 0 };
    const val = parseFloat(amount);
    if (type === 'income')  map[key].income  += val;
    if (type === 'expense') map[key].expense += val;
    map[key].net = map[key].income - map[key].expense;
  });

  return Object.values(map)
    .map(p => ({
      ...p,
      income:  parseFloat(p.income.toFixed(2)),
      expense: parseFloat(p.expense.toFixed(2)),
      net:     parseFloat(p.net.toFixed(2)),
    }))
    .sort((a, b) => a.period.localeCompare(b.period));
};

const getRecentActivity = async (user, limit = 10) => {
  let q = supabaseAdmin
    .from('financial_records')
    .select('id, amount, type, category, record_date, notes, created_at')
    .eq('is_deleted', false)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (user.role === ROLES.VIEWER) {
    q = q.eq('user_id', user.id);
  }

  const { data, error } = await q;
  if (error) throw error;
  return data;
};

module.exports = { getSummary, getByCategory, getTrends, getRecentActivity };