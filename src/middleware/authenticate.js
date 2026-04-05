const { supabase, supabaseAdmin } = require('../config/supabase');
const{ error } = require('../utils/response');


const authenticate = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    console.log('full authHeader received:', authHeader);
console.log('authHeader length:', authHeader?.length);

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return error(res, 'No taken provided', 401);
    }
    const token = authHeader.split(/\s+/)[1];;
    console.log('token extracted:', token ? 'yes' : 'no');
console.log('token length:', token.length);
console.log('token segments:', token.split('.').length);

    const{data: {user }, error: authError} = await supabase.auth.getUser(token);
     console.log('supabase user:', user);
     console.log('supabase authError:', authError);


    if(authError || !user){
        return error(res, 'Invalid or expired token', 401);
    }

    const {data: dbUser, error: dbError } = await supabaseAdmin
    .from('users')
    .select('id, email, full_name, role, status')
    .eq('id', user.id)
    .single();

    if(dbError || !dbUser){
        return error(res, 'User not found', 401);
    }

    if(dbUser.status === 'inactive'){
        return error(res, 'Account is inactive', 403);
    }

    req.user = dbUser;
    next();
};

module.exports = authenticate;