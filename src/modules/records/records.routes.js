const express = require('express');
const router = express.Router();
const authenticate = require('../../middleware/authenticate');
const authorize    = require('../../middleware/authorize');
const validate     = require('../../middleware/validate');
const { createRecordSchema, updateRecordSchema } = require('./records.validation');
const ctrl = require('./records.controller');

router.use(authenticate);

router.get('/',     authorize('records:read_own'), ctrl.getRecords);
router.get('/:id',  authorize('records:read_own'), ctrl.getRecordById);

router.post('/',     authorize('records:create'), validate(createRecordSchema), ctrl.createRecord);
router.patch('/:id', authorize('records:update'), validate(updateRecordSchema), ctrl.updateRecord);
router.delete('/:id',authorize('records:delete'),                               ctrl.deleteRecord);

module.exports = router;