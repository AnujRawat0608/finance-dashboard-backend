const { error } = require('../utils/response');

const validate = (schema) => {
    return (req, res, next) => {
        const{ error: validationError } = schema.validate(req.bosy,{
            abortEarly: false,
            stripUnknown: true,
        });

        if (validationError){
            const errors = validationError.details.map((d) => d.message);
            return error(res, 'Validation failed', 422, errors);

        }
        next();
    };
};

module.exports = validate;
