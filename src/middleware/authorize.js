const { PERMISSIONS } = require('../utils/constants');
const { error } = require('../utils/response');

const authorize = (permission) => {
    return (req, res, next) => {
        const userRole = req.user?.role;
         console.log('user role:', userRole);
    console.log('permission needed:', permission);
    console.log('allowed roles:', PERMISSIONS[permission]);

        if(!userRole){
            return error(res, 'Unauthorized', 401);
        }

        const allowedRoles = PERMISSIONS[permission];

        if(!allowedRoles){
            return error(res, 'Unkonwn permission: ${permission}', 500);
        }
        if(!allowedRoles.includes(userRole)){
            return error(res, 'You dont have permission to perform this action', 403);

        }
        next();
    };
};

module.exports = authorize;