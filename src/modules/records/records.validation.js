const Joi = require('joi');
const { RECORD_TYPES } = require('../../utils/constants');

const createRecordSchema = Joi.object({
  amount:      Joi.number().positive().precision(2).required(),
  type:        Joi.string().valid(...Object.values(RECORD_TYPES)).required(),
  category:    Joi.string().min(1).max(100).required(),
  record_date: Joi.date().iso().required(),
  notes:       Joi.string().max(500).allow('', null),
});

const updateRecordSchema = Joi.object({
  amount:      Joi.number().positive().precision(2),
  type:        Joi.string().valid(...Object.values(RECORD_TYPES)),
  category:    Joi.string().min(1).max(100),
  record_date: Joi.date().iso(),
  notes:       Joi.string().max(500).allow('', null),
}).min(1);

module.exports = { createRecordSchema, updateRecordSchema };