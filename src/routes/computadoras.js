const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/computadoraController');

router.get('/', ctrl.index);
router.get('/nueva', ctrl.nueva);
router.post('/', ctrl.crear);
router.get('/:id', ctrl.ver);
router.get('/:id/editar', ctrl.editar);
router.post('/:id', (req, res, next) => {
  if (req.body._method === 'PUT') return ctrl.actualizar(req, res, next);
  if (req.body._method === 'DELETE') return ctrl.eliminar(req, res, next);
  next();
});

module.exports = router;
