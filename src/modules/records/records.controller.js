const recordsService = require('./records.service');
const { success } = require('../../utils/response');

const getRecords = async (req, res) => {
  const filters = {
    type:     req.query.type,
    category: req.query.category,
    from:     req.query.from,
    to:       req.query.to,
  };
  const records = await recordsService.getRecords(req.user, filters);
  return success(res, records);
};

const getRecordById = async (req, res) => {
  const record = await recordsService.getRecordById(req.params.id, req.user);
  return success(res, record);
};

const createRecord = async (req, res) => {
  const record = await recordsService.createRecord(req.body, req.user.id);
  return success(res, record, 'Record created successfully', 201);
};

const updateRecord = async (req, res) => {
  const record = await recordsService.updateRecord(req.params.id, req.body);
  return success(res, record, 'Record updated successfully');
};

const deleteRecord = async (req, res) => {
  await recordsService.deleteRecord(req.params.id);
  return success(res, null, 'Record deleted successfully');
};

module.exports = { getRecords, getRecordById, createRecord, updateRecord, deleteRecord };