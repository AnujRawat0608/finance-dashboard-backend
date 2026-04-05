const { supabase, supabaseAdmin } = require('../../config/supabase');

const login = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    const err = new Error('Invalid email or password');
    err.status = 401;
    throw err;
  }

  const { data: dbUser, error: dbError } = await supabaseAdmin
    .from('users')
    .select('id, email, full_name, role, status')
    .eq('id', data.user.id)
    .single();

  if (dbError || !dbUser) {
    const err = new Error('User profile not found');
    err.status = 404;
    throw err;
  }

  if (dbUser.status === 'inactive') {
    const err = new Error('Account is inactive');
    err.status = 403;
    throw err;
  }

  return {
    token: data.session.access_token,
    user: dbUser,
  };
};

const logout = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) {
    const err = new Error('Logout failed');
    err.status = 500;
    throw err;
  }
};

module.exports = { login, logout };