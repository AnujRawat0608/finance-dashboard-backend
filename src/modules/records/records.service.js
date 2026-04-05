const { supabaseAdmin } = require('../../config/supabase');
const { ROLES } = require('../../utils/constants');

const buildQuery = (query, filters) => {
  const { type, category, from, to } = filters;
  if (type)     query = query.eq('type', type);
  if (category) query = query.ilike('category', `%${category}%`);
  if (from)     query = query.gte('record_date', from);
  if (to)       query = query.lte('record_date', to);
  return query;
};

const getRecords = async (user, filters = {}) => {
  let query = supabaseAdmin
    .from('financial_records')
    .select('*')
    .eq('is_deleted', false)
    .order('record_date', { ascending: false });

  if (user.role === ROLES.VIEWER) {
    query = query.eq('user_id', user.id);
  }

  query = buildQuery(query, filters);

  const { data, error } = await query;
  if (error) throw error;
  return data;
};

const getRecordById = async (id, user) => {
  const { data, error } = await supabaseAdmin
    .from('financial_records')
    .select('*')
    .eq('id', id)
    .eq('is_deleted', false)
    .single();

  if (error || !data) {
    const err = new Error('Record not found');
    err.status = 404;
    throw err;
  }

  if (user.role === ROLES.VIEWER && data.user_id !== user.id) {
    const err = new Error('You do not have permission to view this record');
    err.status = 403;
    throw err;
  }

  return data;
};

const createRecord = async (body, userId) => {
  const { data, error } = await supabaseAdmin
    .from('financial_records')
    .insert({ ...body, user_id: userId })
    .select()
    .single();

  if (error) throw error;
  return data;
};

const updateRecord = async (id, updates) => {
  const { data: existing, error: findError } = await supabaseAdmin
    .from('financial_records')
    .select('id')
    .eq('id', id)
    .eq('is_deleted', false)
    .single();

  if (findError || !existing) {
    const err = new Error('Record not found');
    err.status = 404;
    throw err;
  }

  const { data, error } = await supabaseAdmin
    .from('financial_records')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

const deleteRecord = async (id) => {
  const { data, error } = await supabaseAdmin
    .from('financial_records')
    .update({ is_deleted: true })
    .eq('id', id)
    .eq('is_deleted', false)
    .select('id')
    .single();

  if (error || !data) {
    const err = new Error('Record not found');
    err.status = 404;
    throw err;
  }
};

module.exports = { getRecords, getRecordById, createRecord, updateRecord, deleteRecord };