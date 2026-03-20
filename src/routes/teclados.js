const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/tecladosMouseController');

router.get('/', ctrl.index);
router.get('/nuevo', ctrl.new);
router.post('/', ctrl.create);
router.get('/:id', ctrl.show);
router.get('/:id/editar', ctrl.edit);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.delete);

module.exports = router;
