const ROLES = {
    VIEWER: 'viewer',
    ANALYST: 'analyst',
    ADMIN: 'admin',
};

const RECORD_TYPES = {
    INCOME: 'income',
    EXPENSE: 'expense',
};

const USER_STATUS ={
    ACTIVE: 'active',
    INACTIVE: 'inactive',
};

const PERMISSIONS = {
    'records:read_own' : [ROLES.VIEWERS, ROLES.ANALYST, ROLES.ADMIN],
    'records:read_all' : [ROLES.ANALYST, ROLES.ADMIN],
    'records:create'   : [ROLES.ADMIN],
    'records:update'   : [ROLES.ADMIN],
    'records:delete'    :[ROLES.ADMIN],

    'dashboard:summary' : [ROLES.VIEWERS, ROLES.ANALYST, ROLES.ADMIN],
    'dashboard:advanced' : [ROLES.ANALYST, ROLES.ADMIN],

    'users:manage' : [ROLES.ADMIN],

};
module.exports = {ROLES, RECORD_TYPES, USER_STATUS, PERMISSIONS};