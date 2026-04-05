const { error } = require('../utils/response');

const errorHandler = (err, reeq, res, next) => {
    console.error('[ERROR]', err.message, err.stack);

    if(err.status){
        return error(res,err.message, err.status);
    }

    return error(res, 'Internal server error', 500);
};

module.exports = errorHandler;