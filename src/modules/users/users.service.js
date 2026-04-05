const { supabaseAdmin } = require('../../config/supabase');

const getAllUsers = async () => {
  const { data, error } = await supabaseAdmin
    .from('users')
    .select('id, email, full_name, role, status, created_at')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};

const getUserById = async (id) => {
  const { data, error } = await supabaseAdmin
    .from('users')
    .select('id, email, full_name, role, status, created_at')
    .eq('id', id)
    .single();

  if (error || !data) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  return data;
};

const createUser = async ({ email, password, full_name, role }) => {
  const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (authError) {
    const err = new Error(authError.message);
    err.status = 400;
    throw err;
  }

  const { data, error } = await supabaseAdmin
    .from('users')
    .insert({ id: authData.user.id, email, full_name, role })
    .select('id, email, full_name, role, status, created_at')
    .single();

  if (error) {
    await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
    throw error;
  }

  return data;
};

const updateUser = async (id, updates) => {
  const { data, error } = await supabaseAdmin
    .from('users')
    .update(updates)
    .eq('id', id)
    .select('id, email, full_name, role, status')
    .single();

  if (error || !data) {
    const err = new Error('User not found or update failed');
    err.status = 404;
    throw err;
  }
  return data;
};

const updateUserStatus = async (id, status) => {
  return updateUser(id, { status });
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, updateUserStatus };