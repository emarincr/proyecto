const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/computadorasController');

router.get('/', ctrl.index);
router.get('/nueva', ctrl.new);
router.post('/', ctrl.create);
router.get('/:id', ctrl.show);
router.get('/:id/editar', ctrl.edit);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.delete);

module.exports = router;
